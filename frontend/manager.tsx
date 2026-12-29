import {
  ButtonItem,
  DialogButton,
  DialogButtonPrimary,
  DialogFooter,
  DialogHeader,
  IconsModule,
  Navigation,
  ProgressBar,
  Spinner,
  routerHook,
} from 'millennium';
import React, { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { mergeGameLists } from './gameLists';
import { MdCheck, MdCheckCircle, MdOpenInNew, MdRadar, MdRefresh, MdSettings, MdSportsEsports, MdStorefront } from './icons';
import {
  DEFAULT_SETTINGS,
  type FilterMode,
  FreeGame,
  formatRemaining,
  isClaimableGame,
  normalizeSettings,
} from './config';
import {
  checkLibraryOwnership,
  isAlreadyInLibrary,
  loadFreeGamesCacheIPC,
  loadFreeWeekendCacheIPC,
  loadOwnedFromGrabbed,
  loadSettingsIPC,
} from './ipc';
import { getNextScanTime, getScanProgress, isScanBusy, requestManualScan, resetNewGamesCount, subscribeScanData, subscribeScanProgress, subscribeScanState, type ScanProgressState } from './scanControl';
import { subscribeClaimState, getClaimSnapshot } from './claimState';
import { SettingsRows, useLocalization, usePluginSettings } from './settingsRows';
import { SteamDialog } from './steamDialog';
import { logIPC } from './ipc';
import { markAllSeen } from './seenSet';
import { currentLocale, t } from './i18n';

const log = (msg: string) => { logIPC({ payload: msg }).catch(() => {}); };

const DESKTOP_UI_MODE = 7;
const STORE_PAGE = (appid: number) => `https://store.steampowered.com/app/${appid}/`;

let managerOpen = false;
const managerListeners = new Set<() => void>();

function setOpen(next: boolean): void {
  managerOpen = next;
  for (const fn of Array.from(managerListeners)) fn();
}

function subscribeManager(fn: () => void): () => void {
  managerListeners.add(fn);
  return () => { managerListeners.delete(fn); };
}

const FILTER_SHORT: Record<FilterMode, string> = {
  games: 'Games',
  all: 'All',
  weekend: 'Weekend',
};

const PILL_STYLES = `
.autoclaim-pill {
  width: max-content !important;
  min-width: max-content !important;
  min-height: 40px !important;
  height: 40px !important;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  appearance: none !important;
  -webkit-appearance: none !important;
  background: transparent !important;
  background-image: none !important;
  border: none !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  color: var(--secondary-text-color, rgba(255, 255, 255, 0.5));
  padding: 10px 16px !important;
  font-size: 15px !important;
  font-weight: 400;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease;
}
.autoclaim-pill:hover,
.autoclaim-pill:active,
.autoclaim-pill.is-active {
  background-image: none !important;
  border: none !important;
  box-shadow: none !important;
}
.autoclaim-pill:hover {
  background: rgba(255, 255, 255, 0.06) !important;
  color: var(--main-text-color, #ffffff);
}
.autoclaim-pill:active,
.autoclaim-pill.is-active {
  background: rgba(255, 255, 255, 0.12) !important;
}
.autoclaim-pill.is-active,
.autoclaim-pill.is-active:hover {
  color: var(--main-text-color, #ffffff);
  font-weight: 700;
}
`;

function PillButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }): React.JSX.Element {
  return (
    <DialogButton
      className={`autoclaim-pill${active ? ' is-active' : ''}`}
      onClick={onClick}
    >
      {children}
    </DialogButton>
  );
}

function LoadingIndicator(): React.JSX.Element {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minHeight: '48px' }}>
      <Spinner style={{ width: '24px', height: '24px', flex: '0 0 24px' }} />
    </div>
  );
}

function OwnedBadge(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        height: '30px',
        padding: '0 12px 0 0',
        borderRadius: '4px',
        background: 'rgba(85, 204, 85, 0.12)',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <div style={{ width: '3px', height: '100%', background: '#55cc55', flexShrink: 0 }} />
      <MdCheck size={12} color="#55cc55" />
      <span
        style={{
          fontSize: '11.5px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.8px',
          color: 'rgba(85, 204, 85, 0.9)',
          whiteSpace: 'nowrap',
        }}
      >
        {t('Owned')}
      </span>
    </div>
  );
}

function GameImage({ game }: { game: FreeGame }): React.JSX.Element {
  const cdn = `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appid}`;
  const candidates = [
    game.header,
    game.capsule,
    `${cdn}/header.jpg`,
    `${cdn}/library_hero.jpg`,
    `${cdn}/library_600x900.jpg`,
    `${cdn}/capsule_231x87.jpg`,
    `${cdn}/capsule_184x69.jpg`,
  ].filter((src, index, all) => src && all.indexOf(src) === index);

  const [failed, setFailed] = useState(0);
  const src = candidates[failed];

  if (!src) {
    return <div style={{ width: '120px', height: '45px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', flexShrink: 0 }} />;
  }

  return (
    <img
      src={src}
      onError={() => setFailed((f) => f + 1)}
      style={{ width: '120px', height: '45px', borderRadius: '4px', objectFit: 'cover', flexShrink: 0, background: 'rgba(255,255,255,0.06)' }}
    />
  );
}

function gameStatus(game: FreeGame, owned: boolean): { text: string; urgent: boolean } {
  if (owned) return { text: t('In your library'), urgent: false };
  if (game.until) {
    const msLeft = game.until * 1000 - Date.now();
    if (msLeft <= 0) return { text: t('Offer has ended'), urgent: false };
    return { text: t('{time} left', { time: formatRemaining(game.until) }), urgent: msLeft < 24 * 60 * 60 * 1000 };
  }
  return { text: t('100% off — not in your library yet'), urgent: false };
}

function GameRow({ game, owned, claimStatus }: { game: FreeGame; owned: boolean; claimStatus: 'idle' | 'claiming' | 'claimed' | 'failed' }): React.JSX.Element {
  const status = gameStatus(game, owned);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '10px 12px',
        background: 'rgba(255, 255, 255, 0.04)',
        borderRadius: '8px',
      }}
    >
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <GameImage game={game} />
        {claimStatus === 'claiming' && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: '4px',
              background: 'rgba(0, 0, 0, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <Spinner style={{ width: '20px', height: '20px' }} />
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--main-text-color, #ffffff)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {game.name}
        </div>
        <div style={{ fontSize: '12.5px', color: status.urgent ? '#e05252' : 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
          {status.text}
        </div>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        {owned ? (
          <>
            <OwnedBadge />
            <DialogButton
              style={{ padding: '9px', minWidth: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}
              onClick={() => Navigation.Navigate(`/library/app/${game.appid}`)}
            >
              <MdOpenInNew size={14} />
            </DialogButton>
          </>
        ) : claimStatus === 'claiming' ? (
          <DialogButton disabled style={{ padding: '10px 22px', whiteSpace: 'nowrap', opacity: 0.6, borderRadius: '6px' }}>
            {t('Claiming…')}
          </DialogButton>
        ) : game.type === 'weekend' ? (
          <DialogButton
            style={{ padding: '10px 22px', whiteSpace: 'nowrap', borderRadius: '6px' }}
            onClick={() => (window as any).SteamClient?.Apps?.ShowStore?.(game.appid, 0)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
              <MdSportsEsports size={14} />
              {t('Play')}
            </span>
          </DialogButton>
        ) : (
          <DialogButton
            style={{ padding: '10px 22px', whiteSpace: 'nowrap', borderRadius: '6px' }}
            onClick={() => window.open(STORE_PAGE(game.appid))}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
              <MdStorefront size={14} />
              {t('View in Store')}
            </span>
          </DialogButton>
        )}
      </div>
    </div>
  );
}

const countdownFormatters = new Map<string, Intl.NumberFormat>();

function formatCountdownUnit(value: number, unit: 'hour' | 'minute' | 'second'): string {
  const locale = currentLocale();
  const key = `${locale}:${unit}`;
  let formatter = countdownFormatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'short' });
    countdownFormatters.set(key, formatter);
  }
  return formatter.format(value);
}

function formatScanCountdown(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  const units: Array<[number, 'hour' | 'minute' | 'second']> = [
    [Math.floor(seconds / 3600), 'hour'],
    [Math.floor((seconds % 3600) / 60), 'minute'],
    [seconds % 60, 'second'],
  ];
  return units
    .filter(([value, unit]) => value > 0 || unit === 'second')
    .map(([value, unit]) => formatCountdownUnit(value, unit))
    .join(' ');
}

function EmptyState(): React.JSX.Element {
  const nextScan = useSyncExternalStore(subscribeScanState, getNextScanTime);
  const scanBusy = useSyncExternalStore(subscribeScanState, isScanBusy);
  const progress = useSyncExternalStore(subscribeScanProgress, getScanProgress);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (nextScan === null) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [nextScan]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        textAlign: 'center',
        gap: '18px',
      }}
    >
      <MdCheckCircle size={38} color="var(--color-online, #5dc26a)" />
      <div
        style={{
          fontSize: '17px',
          fontWeight: 700,
          letterSpacing: '0.3px',
          color: 'var(--main-text-color, #ffffff)',
        }}
      >
        {t("You're all caught up")}
      </div>
      {scanBusy || nextScan === null ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', marginTop: '-10px', color: 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
          <Spinner style={{ width: '14px', height: '14px', flex: '0 0 14px' }} />
          <span>{scanOperationText(progress)}</span>
        </div>
      ) : (
        <div style={{ fontSize: '13px', marginTop: '-10px', color: 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
          {t('Next scan in {time}', { time: formatScanCountdown(nextScan - now) })}
        </div>
      )}
    </div>
  );
}

function scanOperationText(progress: ScanProgressState | null): string {
  if (progress && progress.stage === 'verify' && progress.total > 0) {
    return t('Verifying games…');
  }
  if (progress && progress.stage === 'giveaways') {
    return t('Checking giveaways…');
  }
  return t('Scanning the store…');
}

function GamesTab({ filterMode }: { filterMode: FilterMode }): React.JSX.Element {
  useLocalization();
  const [games, setGames] = useState<FreeGame[]>([]);
  const [ownedSet, setOwnedSet] = useState<Set<number>>(new Set());
  const [hideOwned, setHideOwned] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [scanBusy, setScanBusy] = useState(isScanBusy());
  const [scanState, setScanState] = useState<'' | 'ok' | 'fail'>('');
  const [progress, setProgress] = useState<ScanProgressState | null>(getScanProgress());

  const refresh = useCallback(async () => {
    setLoadError(false);
    try {
      const [gamesRaw, weekendRaw, grabbedOwned, settingsRaw] = await Promise.all([
        loadFreeGamesCacheIPC(),
        loadFreeWeekendCacheIPC(),
        loadOwnedFromGrabbed(),
        loadSettingsIPC().catch(() => '{}'),
      ]);
      setHideOwned(normalizeSettings(JSON.parse(settingsRaw || '{}')).hideOwned);
      const parsed: FreeGame[] = JSON.parse(gamesRaw || '[]');
      const weekend: FreeGame[] = JSON.parse(weekendRaw || '[]');
      const merged = mergeGameLists(parsed, weekend);

      setGames(merged);
      setLoaded(true);

      const owned = new Set(grabbedOwned);
      const apiOwned = await checkLibraryOwnership(merged.map((g) => g.appid));
      for (const g of merged) {
        const apiSays = apiOwned === null ? false : apiOwned.has(g.appid);
        if (apiSays || isAlreadyInLibrary(g.appid)) owned.add(g.appid);
      }
      setOwnedSet(owned);
    } catch {
      setLoadError(true);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  useEffect(() => subscribeScanState(() => setScanBusy(isScanBusy())), []);

  useEffect(() => subscribeScanProgress(() => setProgress(getScanProgress())), []);

  useEffect(() => {
    const timer = setInterval(() => forceUpdate((n) => n + 1), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => subscribeScanData(() => { void refresh(); }), [refresh]);

  const visible = useMemo(() => {
    let list = games;
    if (filterMode === 'weekend') list = list.filter((g) => g.type === 'weekend');
    else if (filterMode !== 'all') list = list.filter(isClaimableGame);
    if (hideOwned) {
      list = list.filter((g) => !ownedSet.has(g.appid));
    }
    return list;
  }, [games, filterMode, hideOwned, ownedSet]);

  useEffect(() => {
    markAllSeen(visible.map((game) => ({ appid: game.appid, type: game.type === 'weekend' ? 'weekend' : 'game' })));
  }, [visible]);

  const [, forceUpdate] = useState(0);

  useEffect(() => subscribeClaimState(() => {
    const snap = getClaimSnapshot();
    if (snap.claiming.size === 0 && snap.claimed.size === 0 && snap.failed.size === 0) {
      void refresh();
    }
    if (snap.claimed.size > 0) {
      setOwnedSet((prev) => {
        const next = new Set(prev);
        for (const id of snap.claimed) next.add(id);
        return next;
      });
    }
    forceUpdate((n) => n + 1);
  }), []);

  const claimSnap = getClaimSnapshot();

  function claimStatusFor(appid: number): 'idle' | 'claiming' | 'claimed' | 'failed' {
    if (claimSnap.claiming.has(appid)) return 'claiming';
    if (claimSnap.claimed.has(appid)) return 'claimed';
    if (claimSnap.failed.has(appid)) return 'failed';
    return 'idle';
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, padding: '10px 24px 14px' }}>
      {!loaded ? (
        <LoadingIndicator />
      ) : loadError ? (
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', color: 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
          <span>{t('Could not load games.')}</span>
          <DialogButton onClick={() => { void refresh(); }}>{t('Retry')}</DialogButton>
        </div>
      ) : visible.length === 0 ? (
        <EmptyState />
      ) : (
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '4px' }}>
          {visible.map((g) => (
            <GameRow
              key={`${g.type ?? 'game'}-${g.appid}`}
              game={g}
              owned={ownedSet.has(g.appid)}
              claimStatus={claimStatusFor(g.appid)}
            />
          ))}
        </div>
      )}

      <DialogFooter style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginTop: '14px', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <span style={{ fontSize: '13px', color: 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
          {t('{count} Free Games', { count: visible.length })}
        </span>
        <DialogButtonPrimary
          disabled={scanBusy}
          style={{ borderRadius: '8px', padding: '10px 22px', width: 'auto', flex: 'none' }}
          onClick={async () => {
            const ok = await requestManualScan();
            setScanState(ok ? 'ok' : 'fail');
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <IconsModule.Search />
            {scanBusy ? t('Scanning…') : t('Scan Now')}
          </span>
        </DialogButtonPrimary>
      </DialogFooter>

      {scanBusy && (
        <div style={{ marginTop: '14px' }}>
          <ProgressBar
            indeterminate={!(progress && progress.stage === 'verify' && progress.total > 0)}
            nProgress={progress && progress.stage === 'verify' && progress.total > 0 ? (progress.current / progress.total) * 100 : undefined}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', paddingTop: '8px' }}>
            <Spinner style={{ width: '13px', height: '13px' }} />
            <span style={{ fontSize: '12.5px', color: 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
              {scanOperationText(progress)}
            </span>
          </div>
        </div>
      )}
      {scanState === 'ok' && !scanBusy && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '8px' }}>
          <MdCheck size={16} color="var(--color-online, #5dc26a)" />
          <span style={{ fontSize: '12.5px', color: 'var(--main-text-color, #ffffff)' }}>{t('Scan complete')}</span>
        </div>
      )}
      {scanState === 'fail' && !scanBusy && (
        <div style={{ fontSize: '12.5px', color: '#e05252', paddingTop: '8px' }}>
          {t('Scan failed — showing cached results')}
        </div>
      )}
    </div>
  );
}

export function ManagerSettingsTab(): React.JSX.Element {
  const [settings, update] = usePluginSettings();

  if (!settings) return <LoadingIndicator />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '12px 8px', flex: 1, minHeight: 0, overflowY: 'auto', width: '100%', boxSizing: 'border-box' }}>
      <SettingsRows settings={settings} update={update} />
      <ButtonItem
        layout="below"
        onClick={() => {
          update({ ...DEFAULT_SETTINGS });
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
          <MdRefresh size={16} />
          {t('Reset to defaults')}
        </span>
      </ButtonItem>
    </div>
  );
}

function ManagerWindow(): React.JSX.Element | null {
  useLocalization();
  const open = useSyncExternalStore(subscribeManager, () => managerOpen);
  const [settings, update] = usePluginSettings();
  const [activeTab, setActiveTab] = useState<'games' | 'settings'>('games');

  const filterMode: FilterMode = settings?.filterMode ?? 'games';

  if (!open) return null;

  return (
    <SteamDialog
      strTitle={t('Auto Claim')}
      onDismiss={() => setOpen(false)}
      popupWidth={860}
      popupHeight={560}
      minWidth={640}
      minHeight={420}
      resizable
      saveDimensionsKey="autoClaimManagerV2"
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
        <style>{PILL_STYLES}</style>
        <DialogHeader
          style={{
            display: 'flex', alignItems: 'center', padding: '10px 24px 0',
            position: 'relative', zIndex: 10, WebkitAppRegion: 'no-drag',
          } as React.CSSProperties}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
            <span style={{ fontSize: '26px', fontWeight: 700, color: 'var(--main-text-color, #ffffff)', lineHeight: 1.15 }}>
              {t('Auto Claim')}
            </span>
            <span style={{ fontSize: '14px', color: 'var(--secondary-text-color, rgba(255,255,255,0.5))' }}>
              {activeTab === 'games' ? t('Free Games') : t('Settings')}
            </span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <PillButton active={activeTab === 'games'} onClick={() => setActiveTab('games')}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <MdSportsEsports size={16} />
                {t('Free Games')}
              </span>
            </PillButton>
            <PillButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <MdSettings size={15} />
                {t('Settings')}
              </span>
            </PillButton>
          </div>
        </DialogHeader>

        <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '10px', padding: '12px 24px 0', WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          {(['games', 'weekend', 'all'] as FilterMode[]).map((mode) => (
            <PillButton key={mode} active={filterMode === mode} onClick={() => {
              setActiveTab('games');
              update({ filterMode: mode });
            }}>
              {t(FILTER_SHORT[mode])}
            </PillButton>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', margin: '12px 24px 0' }} />

        {activeTab === 'games' ? <GamesTab filterMode={filterMode} /> : <ManagerSettingsTab />}
      </div>
    </SteamDialog>
  );
}

let managerRegistered = false;

export function registerManager(): void {
  if (managerRegistered) return;
  managerRegistered = true;
  try {
    routerHook.addGlobalComponent('AutoClaimManager', () => <ManagerWindow />, DESKTOP_UI_MODE);
  } catch (e) {
    log(`manager: registration failed: ${String(e)}`);
  }
}

export function openManager(): void {
  registerManager();
  resetNewGamesCount();
  setOpen(false);
  setTimeout(() => setOpen(true), 1);
}
