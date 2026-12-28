import { definePlugin, sleep, toaster } from 'millennium';
import type { BrowserView, BrowserViewPopup } from 'millennium';
import React, { useEffect } from 'react';
import { runScan } from './scanner';
import { scanFreeWeekend, WeekendGame } from './scanner/freeweekend';
import { notifyScanDataChanged, registerScanTrigger, setIndicatorEnabled, setNewGamesCount, setScanBusyState, setScanProgress, setNextScanTime, subscribeScanIntervalChanges } from './scanControl';
import { resetClaimState, setClaiming, setClaimed, setClaimFailed } from './claimState';
import { ManagerSettingsTab, registerManager } from './manager';
import { setupToolbar } from './toolbar';
import { clearOwnershipCache, setOwnershipOwner } from './ownership';
import { isSeen, isSeenOwnerReady, markSeen, resetSeenSet, setSeenOwner } from './seenSet';
import {
  FreeGame,
  GrabbedEntry,
  PluginSettings,
  DEFAULT_SETTINGS,
  MIN_POLL_INTERVAL_MIN,
  formatUntil,
  headerImageUrl,
  isClaimableGame,
  normalizeSettings,
} from './config';
import { setLocalizationEnabled, t } from './i18n';
import {
  isAlreadyInLibrary,
  isAppOwned,
  checkLibraryOwnership,
  loadFreeGamesCacheIPC,
  loadFreeWeekendCacheIPC,
  loadGrabbedIPC,
  loadLastDailyScanIPC,
  loadSettingsIPC,
  logIPC,
  releaseClaimLockIPC,
  saveFreeGamesCacheIPC,
  saveFreeWeekendCacheIPC,
  saveGrabbedIPC,
  saveLastDailyScanIPC,
  setCurrentSteamIdIPC,
  tryAcquireClaimLockIPC,
} from './ipc';

const loadGrabbed = loadGrabbedIPC;
const saveGrabbed = saveGrabbedIPC;
const loadSettings = loadSettingsIPC;
const log = (msg: string) => { logIPC({ payload: msg }).catch(() => {}); };

const DEBUG_LOG = false;
const dlog = (msg: string) => { if (DEBUG_LOG) log(msg); };

const _globalGrabbedAppids = new Set<number>();
const _notifiedAvailableAppids = new Set<number>();
const _notifiedClaimedAppids = new Set<number>();

async function _reloadGlobalGrabbed(): Promise<void> {
  try {
    const raw = await loadGrabbed();
    const list: GrabbedEntry[] = JSON.parse(raw || '[]');
    for (const e of list) {
      if (e && typeof e.appid === 'number') _globalGrabbedAppids.add(e.appid);
    }
  } catch {}
}

async function _updateNewGamesIndicator(): Promise<void> {
  if (!isSeenOwnerReady()) return;
  try {
    const [freeRaw, weekendRaw] = await Promise.all([
      withTimeout(loadFreeGamesCacheIPC(), 3000, '[]'),
      withTimeout(loadFreeWeekendCacheIPC(), 3000, '[]'),
    ]);
    const free: FreeGame[] = JSON.parse(freeRaw || '[]');
    const weekend: FreeGame[] = JSON.parse(weekendRaw || '[]');
    const weekendIds = new Set(weekend.map((g) => g.appid));
    const merged = free
      .map((g) => (weekendIds.has(g.appid) ? { ...g, type: 'weekend' as const } : g))
      .concat(weekend.filter((g) => !free.some((p) => p.appid === g.appid)));
    let count = 0;
    for (const g of merged) {
      if (g.type && g.type !== 'game' && g.type !== 'weekend') continue;
      if (isAlreadyInLibrary(g.appid)) continue;
      if (_globalGrabbedAppids.has(g.appid)) continue;
      if (isSeen(g.appid, g.type === 'weekend' ? 'weekend' : 'game')) continue;
      count++;
    }
    setNewGamesCount(count);
  } catch {}
}

const _autoclaimIntervals: Array<ReturnType<typeof setInterval>> = [];
let _autoclaimNextScanTimer: ReturnType<typeof setTimeout> | null = null;
let _autoclaimPollingStarted = false;
let _unsubscribeScanInterval: (() => void) | null = null;

function _trackInterval(fn: () => void, ms: number): ReturnType<typeof setInterval> {
  const id = setInterval(fn, ms);
  _autoclaimIntervals.push(id);
  return id;
}

function _clearAutoclaimTimers(): void {
  _unsubscribeScanInterval?.();
  _unsubscribeScanInterval = null;
  setNextScanTime(null);
  while (_autoclaimIntervals.length) {
    const id = _autoclaimIntervals.pop();
    if (id !== undefined) clearInterval(id);
  }
  if (_autoclaimNextScanTimer) {
    clearTimeout(_autoclaimNextScanTimer);
    _autoclaimNextScanTimer = null;
  }
}

function withTimeout<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((res) => setTimeout(() => res(fallback), ms)),
  ]);
}

const DAILY_MODE_MIN = 1440;
const DAILY_INTERVAL_MS = 24 * 60 * 60 * 1000;

function loadLastScanTs(data: any): number {
  if (data && typeof data.ts === 'number' && data.ts > 0) return data.ts;
  if (data && typeof data.date === 'string') {
    const t = Date.parse(`${data.date}T00:00:00`);
    if (!Number.isNaN(t)) return t;
  }
  return 0;
}

function showFreeGameNotification(game: FreeGame, onClick: () => void, claimed = false): void {
  if (claimed) {
    if (_notifiedClaimedAppids.has(game.appid)) return;
    _notifiedClaimedAppids.add(game.appid);
  } else {
    if (_globalGrabbedAppids.has(game.appid)) return;
    if (isSeen(game.appid)) return;
    if (isAlreadyInLibrary(game.appid)) return;
    markSeen(game.appid);
  }
  toaster.toast({
    title: claimed ? t('Free Game Claimed!') : t('Free Game Available!'),
    body: claimed
      ? t('{name} was added to your library.', { name: game.name })
      : t('{name} is 100% off — grab it now!', { name: game.name }),
    logo: React.createElement('img', {
      src: headerImageUrl(game),
      style: { width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' },
    }),
    onClick,
    duration: 12000,
    sound: 1,
    playSound: true,
    showToast: true,
  });
}

async function addViaHiddenPopup(appid: number): Promise<boolean> {
  const bv: BrowserView = window.SteamClient.BrowserView;
  const storeUrl = `https://store.steampowered.com/app/${appid}/?cc=us&l=english`;
  const popupResult: ReturnType<BrowserView['CreatePopup']> = bv.CreatePopup({
    bOnlyAllowTrustedPopups: false,
  });

  const strCreateURL = popupResult.strCreateURL;
  const popup: BrowserViewPopup = popupResult.browserView;

  let popupWindow: Window | null = null;
  try {
    popupWindow = window.open(
      strCreateURL,
      `fgg-claim-${appid}`,
      'width=1,height=1,left=-32000,top=-32000,toolbar=0,menubar=0,location=0,status=0,scrollbars=0,resizable=0',
    );
  } catch {}

  popup.SetBounds(-32000, -32000, 400, 300);
  popup.SetFocus(false);

  let claimTriggered = false;
  let succeeded = false;
  let claimTimer: ReturnType<typeof setTimeout> | undefined;
  let loadTimer: ReturnType<typeof setTimeout> | undefined;
  let onFinishedRequest: ((currentURL: string) => void) | undefined;

  try {
  const triggerClaim = () => {
    claimTimer = undefined;
    if (claimTriggered) return;
    claimTriggered = true;
    const js = String.raw`(function() {
  try {
    var sub = null;
    var freeForm = null;
    var forms = document.querySelectorAll('form');
    for (var f = 0; f < forms.length; f++) {
      var act = forms[f].getAttribute('action') || '';
      if (act.indexOf('freelicense/addfreelicense') !== -1) {
        var inp = forms[f].querySelector('input[name="subid"]');
        if (inp && inp.value) { freeForm = forms[f]; sub = parseInt(inp.value, 10); break; }
      }
    }
    var html = document.documentElement.outerHTML || '';
    if (!sub) {
      var pats = [
        /data-ds-add-free-sub="(\d+)"/,
        /data-add-free-sub="(\d+)"/,
        /javascript:AddFreeLicense\(\s*(\d+)\s*\)/,
        /\bAddFreeLicense\(\s*(\d+)\s*\)/,
      ];
      for (var i = 0; i < pats.length && !sub; i++) {
        var m = html.match(pats[i]);
        if (m) sub = parseInt(m[1], 10);
      }
    }
    if (!sub) { document.title = 'fgg:no_subid'; return; }
    if (freeForm && typeof addToCart !== 'function' && typeof AddFreeLicense !== 'function') {
      freeForm.submit();
      document.title = 'fgg:form_submitted:' + sub;
      return;
    }
    if (typeof AddFreeLicense === 'function') {
      AddFreeLicense(sub);
      document.title = 'fgg:addfreelicense_called:' + sub;
    } else if (typeof addToCart === 'function') {
      addToCart(sub);
      document.title = 'fgg:addtocart_called:' + sub;
    } else if (window.ShoppingCart && window.ShoppingCart.AddSubsToCart) {
      window.ShoppingCart.AddSubsToCart([sub]);
      document.title = 'fgg:shoppingcart_called:' + sub;
    } else {
      document.title = 'fgg:no_claim_global';
    }
  } catch (e) {
    document.title = 'fgg:exception:' + (e && e.message ? e.message : String(e));
  }
})(); void 0;`;
    popup.LoadURL(`javascript:${js}`);
  };

  onFinishedRequest = (currentURL: string) => {
    if (currentURL && currentURL.indexOf(`/app/${appid}`) !== -1) {
      if (claimTimer === undefined) claimTimer = setTimeout(triggerClaim, 800);
    }
  };
    popup.on('finished-request', onFinishedRequest);

  loadTimer = setTimeout(() => {
    loadTimer = undefined;
    popup.LoadURL(storeUrl);
  }, 500);

  const TIMEOUT_MS = 10_000;
  const CONFIRMATION_GRACE_MS = 10_000;
  let nextOwnershipCheckAt = 0;
  const waitForOwnership = async (deadline: number): Promise<boolean> => {
    while (Date.now() < deadline) {
      if (isAlreadyInLibrary(appid)) return true;
      const remaining = deadline - Date.now();
      if (Date.now() >= nextOwnershipCheckAt) {
        nextOwnershipCheckAt = Date.now() + 5000;
        const owned = await Promise.race([
          ownershipConfirmed(appid),
          sleep(remaining).then(() => false),
        ]);
        if (owned) return true;
      } else {
        await sleep(Math.min(500, remaining, nextOwnershipCheckAt - Date.now()));
      }
    }
    return false;
  };

  succeeded = await waitForOwnership(Date.now() + TIMEOUT_MS);
  if (!succeeded && claimTriggered) {
    succeeded = await waitForOwnership(Date.now() + CONFIRMATION_GRACE_MS);
    if (!succeeded) {
      dlog(`[${appid}] hidden-popup: claim triggered but ownership not confirmed — will retry next scan`);
    }
  } else if (!succeeded) {
    dlog(`[${appid}] hidden-popup: timed out after ${TIMEOUT_MS / 1000}s`);
  }

  return succeeded;
  } finally {
    if (loadTimer !== undefined) clearTimeout(loadTimer);
    if (claimTimer !== undefined) clearTimeout(claimTimer);
    if (onFinishedRequest) {
      try { popup.off('finished-request', onFinishedRequest); } catch {}
    }
    try {
      if (popupWindow && !popupWindow.closed) popupWindow.close();
    } catch {}
    try { bv.Destroy(popup); } catch {}
  }
}

async function ownershipConfirmed(appid: number): Promise<boolean> {
  const owned = await isAppOwned(appid, true);
  if (owned !== null) return owned;
  return isAlreadyInLibrary(appid);
}

async function addGameToLibrary(appid: number): Promise<boolean> {
  const alreadyOwned = await isAppOwned(appid);
  if (alreadyOwned === null) return false;
  if (alreadyOwned === true || isAlreadyInLibrary(appid)) return true;

  const acquired = await tryAcquireClaimLockIPC({ payload: String(appid) }).catch(() => 0);
  if (!acquired) {
    dlog(`[${appid}] claim lock busy — another process is claiming, skipping`);
    return false;
  }

  try {
    if (await addViaHiddenPopup(appid)) return true;
    dlog(`[${appid}] hidden popup claim failed — leaving game unclaimed (will retry next scan)`);
    return false;
  } finally {
    await releaseClaimLockIPC({ payload: String(appid) }).catch(() => {});
  }
}

let steamReadyPromise: Promise<void> | undefined;

function waitForSteamReady(): Promise<void> {
  if (!steamReadyPromise) {
    steamReadyPromise = (async () => {
      await Promise.race([
        new Promise<void>((resolve) => {
          const check = () => {
            if ((window as any).appStore) resolve();
            else setTimeout(check, 1000);
          };
          check();
        }),
        new Promise<void>((resolve) => setTimeout(resolve, 30000)),
      ]);
      await sleep(3000);
    })();
  }
  return steamReadyPromise;
}

const SCAN_NAME_BLOCKLIST: RegExp[] = [
  /\bskin pack\b/,
  /\bdlc\b/,
  /\bsoundtrack\b/,
  /\bost\b/,
  /\bweapon skin\b/,
  /\bcharacter skin\b/,
];

async function startPolling(): Promise<void> {
  if (_autoclaimPollingStarted) {
    dlog('startPolling re-entered — clearing previous timers');
    _clearAutoclaimTimers();
  }
  _autoclaimPollingStarted = true;

  await waitForSteamReady();

  await _reloadGlobalGrabbed();
  void _updateNewGamesIndicator();

  let settings: PluginSettings = DEFAULT_SETTINGS;
  let schedulerReady = false;
  const isDailyModeNow = () => settings.pollIntervalMin >= DAILY_MODE_MIN;
  let lastDailyScanTs = 0;
  let grabbedSet = new Set<number>();
  let notifiedSet = new Set<number>();
  const skipLogged = new Set<number>();
  const failLogged = new Set<number>();
  let knownSid = '';
  let accountGeneration = 0;
  let grabbedWriteQueue = Promise.resolve();
  let lastScanSummary = '';
  let lastWeekendSummary = '';

  async function reloadState(): Promise<void> {
    const [sRaw, gRaw] = await Promise.all([
      withTimeout(loadSettings(), 3000, '{}'),
      withTimeout(loadGrabbed(), 3000, '[]'),
    ]);
    try { applySettings(normalizeSettings(JSON.parse(sRaw || '{}'))); } catch {}
    try {
      const list: GrabbedEntry[] = JSON.parse(gRaw || '[]');
      grabbedSet = new Set(list.filter((e) => e.added !== false).map((e) => e.appid));
      notifiedSet = new Set(list.map((e) => e.appid));
    } catch {}
  }

  function recordGrabbed(game: FreeGame, added: boolean, generation = accountGeneration): Promise<void> {
    const operation = grabbedWriteQueue.then(() => writeGrabbed(game, added, generation));
    grabbedWriteQueue = operation.catch(() => {});
    return operation;
  }

  async function writeGrabbed(game: FreeGame, added: boolean, generation: number): Promise<void> {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        if (generation !== accountGeneration) return;
        const sidAtStart = knownSid;
        const raw = await withTimeout(loadGrabbed(), 3000, '');
        if (!raw) throw new Error('load_grabbed_ipc timed out or returned no data');
        const arr: GrabbedEntry[] = JSON.parse(raw);
        if (!Array.isArray(arr)) throw new Error('load_grabbed_ipc returned invalid data');
        if (generation !== accountGeneration) return;
        const idx = arr.findIndex((e) => e.appid === game.appid);
        const entry: GrabbedEntry = {
          appid: game.appid,
          name: game.name,
          grabbed_at: Math.floor(Date.now() / 1000),
          added,
        };
        if (idx >= 0) arr[idx] = entry;
        else arr.unshift(entry);

        if (generation !== accountGeneration || knownSid !== sidAtStart) return;
        const saved = await withTimeout(saveGrabbed({ payload: JSON.stringify(arr) }), 3000, 0);
        if (!saved) throw new Error('save_grabbed_ipc returned 0');
        if (added) grabbedSet.add(game.appid);
        notifiedSet.add(game.appid);
        if (added) _globalGrabbedAppids.add(game.appid);
        return;
      } catch {
        await sleep(2000);
      }
    }
    if (added) grabbedSet.add(game.appid);
    notifiedSet.add(game.appid);
  }

  function shouldSkipByName(name: string): boolean {
    return SCAN_NAME_BLOCKLIST.some((re) => re.test(name.toLowerCase()));
  }

  async function processGame(game: FreeGame, apiOwned: Set<number> | null, generation: number): Promise<void> {
    let claimStarted = false;
    const ownedNow = (): boolean =>
      (apiOwned !== null ? apiOwned.has(game.appid) : false) || isAlreadyInLibrary(game.appid);

    const confirmOwned = async (): Promise<boolean> => {
      if (isAlreadyInLibrary(game.appid)) return true;
      if (apiOwned === null || !apiOwned.has(game.appid)) return false;
      await sleep(2000);
      const again = await isAppOwned(game.appid, true);
      return again === true;
    };

    try {
      if (generation !== accountGeneration) return;
      if (grabbedSet.has(game.appid)) {
        if (!skipLogged.has(game.appid)) {
          skipLogged.add(game.appid);
          dlog(`${game.name} — already grabbed, skipping`);
        }
        return;
      }

      if (notifiedSet.has(game.appid) && (await confirmOwned())) {
        if (generation !== accountGeneration) return;
        if (!skipLogged.has(game.appid)) {
          skipLogged.add(game.appid);
          dlog(`${game.name} — already notified & in library, upgrading to grabbed`);
        }
        grabbedSet.add(game.appid);
        await recordGrabbed(game, true, generation);
        return;
      }

      if (ownedNow()) {
        const confirmed = await confirmOwned();
        if (generation !== accountGeneration) return;
        if (!skipLogged.has(game.appid)) {
          skipLogged.add(game.appid);
          dlog(`${game.name} — already in library, skipping (${confirmed ? 'confirmed' : 'unconfirmed'})`);
        }
        grabbedSet.add(game.appid);
        await recordGrabbed(game, confirmed, generation);
        return;
      }

      if (!isClaimableGame(game)) {
        if (!skipLogged.has(game.appid)) {
          skipLogged.add(game.appid);
          dlog(`${game.name} — skipping (type=${game.type}, not a game)`);
        }
        return;
      }

      if (shouldSkipByName(game.name)) {
        if (!skipLogged.has(game.appid)) {
          skipLogged.add(game.appid);
          dlog(`${game.name} — skipping (DLC/pack detected by name)`);
        }
        grabbedSet.add(game.appid);
        return;
      }

      dlog(`Free game detected: ${game.name} (${game.appid})`);

      let liveSettings: PluginSettings = settings;
      try {
        const raw = await withTimeout(loadSettings(), 1000, '');
        if (raw) liveSettings = normalizeSettings(JSON.parse(raw));
      } catch {}
      if (generation !== accountGeneration) return;

      const notifyOnly = !liveSettings.autoAdd;

      if (notifyOnly) {
        if (notifiedSet.has(game.appid)) {
          if (!skipLogged.has(game.appid)) {
            skipLogged.add(game.appid);
            dlog(`${game.name} — already notified, skipping (manual-claim mode)`);
          }
          return;
        }

        log(`${game.name} — showing notification`);
        showFreeGameNotification(game, async () => {
          setClaiming(game.appid);
          try {
            const added = await addGameToLibrary(game.appid);
            if (generation !== accountGeneration) return;
            if (added) setClaimed(game.appid); else setClaimFailed(game.appid);
            await recordGrabbed(game, added && isAlreadyInLibrary(game.appid), generation);
            dlog(`${game.name} — grabbed via click (${added ? 'added' : 'failed'})`);
          } catch (e) {
            if (generation === accountGeneration) setClaimFailed(game.appid);
            log(`manual claim error for ${game.name}: ${String(e)}`);
          }
        });
        await recordGrabbed(game, false, generation);
        return;
      }

      setClaiming(game.appid);
      claimStarted = true;
      const added = await addGameToLibrary(game.appid);
      if (generation !== accountGeneration) return;
      if (added) {
        setClaimed(game.appid);
        await recordGrabbed(game, true, generation);
        if (liveSettings.notifyOnGrab) {
          showFreeGameNotification(game, () => {
            (window as any).SteamClient?.Apps?.ShowStore?.(game.appid, 0);
          }, true);
        }
        failLogged.delete(game.appid);
        log(`${game.name} — successfully added to library`);
      } else {
        setClaimFailed(game.appid);
        await recordGrabbed(game, false, generation);
        if (!failLogged.has(game.appid)) {
          failLogged.add(game.appid);
          dlog(`${game.name} — claim not confirmed yet, will keep retrying in background`);
        } else {
          dlog(`${game.name} — failed to add, will retry next scan`);
        }
      }
    } catch (e) {
      if (claimStarted && generation === accountGeneration) setClaimFailed(game.appid);
      log(`processGame error for ${game.name}: ${String(e)}`);
    }
  }

  function showWeekendNotification(game: WeekendGame): void {
    toaster.toast({
      title: t('Free Weekend!'),
      body: t('{name} is free to play until {until}.', { name: game.name, until: formatUntil(game.until) }),
      logo: React.createElement('img', {
        src: `https://cdn.akamai.steamstatic.com/steam/apps/${game.appid}/header.jpg`,
        style: { width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' },
      }),
      onClick: () => { (window as any).SteamClient?.Apps?.ShowStore?.(game.appid, 0); },
      duration: 12000,
      sound: 1,
      playSound: true,
      showToast: true,
    });
  }

  async function runWeekendScan(): Promise<void> {
    try {
      const result = await scanFreeWeekend({ info: (m) => log(m), warn: (m) => log(m) });
      if (!result) {
        dlog('Weekend scan failed — keeping previous list');
        return;
      }

      let prev: WeekendGame[] = [];
      try {
        prev = JSON.parse(await withTimeout(loadFreeWeekendCacheIPC(), 3000, '[]') || '[]');
      } catch {}

      const nowSec = Date.now() / 1000;
      const merged = [...result];
      for (const p of prev) {
        if (p.until > nowSec && !merged.some((g) => g.appid === p.appid)) merged.push(p);
      }

      try {
        const saved = await withTimeout(saveFreeWeekendCacheIPC({ payload: JSON.stringify(merged) }), 3000, 0);
        if (saved) notifyScanDataChanged();
        else log('Free Weekend cache save failed');
      } catch {}
      void _updateNewGamesIndicator();
      const weekendSummary = `Weekend scan complete — ${merged.length} game(s) playable for free`;
      if (weekendSummary !== lastWeekendSummary) {
        lastWeekendSummary = weekendSummary;
        dlog(weekendSummary);
      }

      let notify = true;
      try {
        const sraw = await withTimeout(loadSettings(), 2000, '');
        if (sraw) notify = normalizeSettings(JSON.parse(sraw)).notifyOnGrab;
      } catch {}
      if (!notify) return;

      for (const g of result) {
        if (isAlreadyInLibrary(g.appid)) continue;
        if (isSeen(g.appid, 'weekend')) continue;
        if (notifiedSet.has(g.appid) || grabbedSet.has(g.appid)) continue;
        markSeen(g.appid, 'weekend');
        dlog(`Free weekend detected: ${g.name} (${g.appid})`);
        showWeekendNotification(g);
        await sleep(1500);
      }
    } catch (e) {
      log(`runWeekendScan error: ${String(e)}`);
    }
  }

  async function runOneScan(generation: number): Promise<boolean> {
    await reloadState();
    if (generation !== accountGeneration) return false;
    dlog('Scanning Steam Store for 100% discounts...');

    try {
      const scannerLog = {
        info: (m: string) => dlog(m),
        warn: (m: string) => dlog(m),
      };
      const scanController = new AbortController();
      let scanTimedOut = false;
      const scanTimer = setTimeout(() => {
        scanTimedOut = true;
        scanController.abort();
      }, 120000);
      let result: { games: FreeGame[]; anyOk: boolean };
      try {
        result = await runScan(
          scannerLog,
          (progress) => {
            if (generation === accountGeneration && !scanController.signal.aborted) setScanProgress(progress);
          },
          scanController.signal,
        );
      } finally {
        clearTimeout(scanTimer);
      }
      if (scanTimedOut) result = { games: [], anyOk: false };
      if (generation !== accountGeneration) return false;

      if (!result.anyOk) {
        dlog('Scan sources unavailable — retaining cache without processing cached games');
        return false;
      }

      const games: FreeGame[] = result.games;
      const summary = `Scan complete — ${games.length} free game(s) found`;
      if (summary !== lastScanSummary) {
        lastScanSummary = summary;
        log(summary);
      } else {
        dlog(summary);
      }

      try {
        const saved = await withTimeout(
          saveFreeGamesCacheIPC({ payload: JSON.stringify(games) }),
          3000,
          0,
        );
        if (saved) notifyScanDataChanged();
        else log('Free games cache save failed');
      } catch {}

      const apiOwned = await withTimeout(
        checkLibraryOwnership(games.map((g) => g.appid)),
        15000,
        null,
      );
      if (generation !== accountGeneration) return false;
      for (const game of games) {
        if (generation !== accountGeneration) return false;
        await processGame(game, apiOwned, generation);
        await sleep(1500);
      }
      void _updateNewGamesIndicator();
      return true;
    } catch (e) {
      log(`Scan error: ${String(e)}`);
      return false;
    }
  }

  let scanInProgress = false;
  let scanQueued = false;

  const recordDailyScanIfActive = (ok: boolean): void => {
    if (!isDailyModeNow() || !ok) return;
    const ts = Date.now();
    withTimeout(saveLastDailyScanIPC({ payload: JSON.stringify({ ts }) }), 3000, 0)
      .then((saved) => {
        if (!saved) {
          log('Daily scan timestamp save failed');
          return;
        }
        lastDailyScanTs = ts;
        dlog('Once-a-day mode — scan complete, next scan in 24h');
      })
      .catch(() => {});
  };

  const shouldSkipDailyScan = (reason: string): boolean => {
    if (!isDailyModeNow()) return false;
    if (reason === 'manual button' || reason === 'queued' || reason === 'account-change' || reason === 'post-login') return false;
    if (lastDailyScanTs > 0 && Date.now() - lastDailyScanTs < DAILY_INTERVAL_MS) {
      const elapsedH = Math.floor((Date.now() - lastDailyScanTs) / 3600000);
      dlog(`Once-a-day mode — ${reason}: last scan ${elapsedH}h ago, skipping`);
      return true;
    }
    return false;
  };

  const triggerScan = async (reason: string): Promise<boolean> => {
    if (shouldSkipDailyScan(reason)) return true;
    if (scanInProgress) {
      scanQueued = true;
      dlog(`Scan queued (${reason}) — another scan is in progress`);
      return false;
    }
    scanInProgress = true;
    setScanBusyState(true);
    scanQueued = false;
    let result = false;
    try {
      dlog(`Scan triggered: ${reason}`);
      result = await runOneScan(accountGeneration);
      recordDailyScanIfActive(result);
    } finally {
      scanInProgress = false;
      setScanBusyState(false);
      setScanProgress(null);
    }
    if (scanQueued) {
      scanQueued = false;
      return triggerScan('queued');
    }
    return result;
  };

  registerScanTrigger(async () => {
    const scanned = await triggerScan('manual button');
    await runWeekendScan();
    return scanned;
  });

  const STEAM_ID_BASE = '76561197960265728';
  try {
    (window as any).SteamClient?.User?.RegisterForCurrentUserChanges?.((user: any) => {
      const sid = String(user?.strSteamID || '');
      if (!sid || sid === knownSid) return;
      if (sid === STEAM_ID_BASE) {
        dlog('ignoring phantom user change (accountID=0, Steam not logged in yet)');
        return;
      }
      const isFirstRealLogin = knownSid === '';
      knownSid = sid;
      accountGeneration++;
      log(`Steam account: ${sid}`);
      setSeenOwner(sid);
      setOwnershipOwner(sid);
      void setCurrentSteamIdIPC({ payload: sid })
        .catch((e) => log(`set_current_steamid_ipc failed: ${String(e)}`))
        .then(() => {
          resetClaimState();
          skipLogged.clear();
          failLogged.clear();
          grabbedSet = new Set<number>();
          notifiedSet = new Set<number>();
          _notifiedAvailableAppids.clear();
          _notifiedClaimedAppids.clear();
          _globalGrabbedAppids.clear();
          resetSeenSet();
          clearOwnershipCache();
          void _reloadGlobalGrabbed().then(() => _updateNewGamesIndicator());
          if (scanInProgress) {
            dlog('queueing re-scan for new account (scan in progress)');
            scanQueued = true;
          } else {
            const reason = isFirstRealLogin ? 'post-login' : 'account-change';
            dlog(`triggering ${reason} scan for ${sid}`);
            const switchDelay = isFirstRealLogin ? 8000 : 5000;
            setTimeout(() => { void triggerScan(reason); }, switchDelay);
          }
        });
    });
  } catch (e) {
    log(`RegisterForCurrentUserChanges unavailable: ${String(e)}`);
  }

  try {
    const sRaw = await withTimeout(loadSettings(), 3000, '{}');
    settings = normalizeSettings(JSON.parse(sRaw || '{}'));
    setIndicatorEnabled(settings.showIndicator);
    setLocalizationEnabled(settings.localized !== false);
  } catch {}
  try {
    const raw = await withTimeout(loadLastDailyScanIPC(), 3000, '{}');
    lastDailyScanTs = loadLastScanTs(JSON.parse(raw || '{}'));
  } catch {}

  await triggerScan('initial');
  const WEEKEND_SCAN_INTERVAL_MS = 6 * 60 * 60 * 1000;
  let lastWeekendScanMs = Date.now();
  void runWeekendScan();
  _trackInterval(() => {
    if (Date.now() - lastWeekendScanMs >= WEEKEND_SCAN_INTERVAL_MS) {
      lastWeekendScanMs = Date.now();
      void runWeekendScan();
    }
  }, 10 * 60 * 1000);

  _trackInterval(async () => {
    try {
      const sRaw = await withTimeout(loadSettings(), 3000, '{}');
      applySettings(normalizeSettings(JSON.parse(sRaw || '{}')));
    } catch {}
  }, 30000);

  let scheduleVersion = 0;
  const scheduleNext = (retryDelay?: number, resetDaily = false) => {
    const version = ++scheduleVersion;
    if (_autoclaimNextScanTimer) clearTimeout(_autoclaimNextScanTimer);

    if (!retryDelay && settings.pollIntervalMin >= DAILY_MODE_MIN) {
      const now = Date.now();
      const base = !resetDaily && lastDailyScanTs > 0 ? lastDailyScanTs : now;
      const interval = Math.max(60 * 1000, base + DAILY_INTERVAL_MS - now);
      dlog(`Next daily scan in ${Math.round(interval / 60000)} min`);
      setNextScanTime(Date.now() + interval);
      _autoclaimNextScanTimer = setTimeout(async () => {
        setNextScanTime(null);
        _autoclaimNextScanTimer = null;
        const ok = await triggerScan('daily scheduled');
        if (version !== scheduleVersion) return;
        if (!ok) scheduleNext(5 * 60 * 1000);
        else scheduleNext();
      }, interval);
      return;
    }

    const interval = retryDelay ?? (settings.pollIntervalMin || MIN_POLL_INTERVAL_MIN) * 60 * 1000;
    if (retryDelay) {
      log(`Scan failed — retrying in ${Math.round(interval / 1000)}s`);
    } else {
      dlog(`Next scan in ${settings.pollIntervalMin} min`);
    }
    setNextScanTime(Date.now() + interval);
    _autoclaimNextScanTimer = setTimeout(async () => {
      setNextScanTime(null);
      _autoclaimNextScanTimer = null;
      const ok = await triggerScan(retryDelay ? 'retry after failure' : 'scheduled');
      if (version !== scheduleVersion) return;
      if (!ok) {
        const next = Math.min((retryDelay ?? 60000) * 2.5, (settings.pollIntervalMin || MIN_POLL_INTERVAL_MIN) * 60 * 1000);
        scheduleNext(next);
      } else {
        scheduleNext();
      }
    }, interval);
  };
  function applySettings(next: PluginSettings): void {
    const intervalChanged = settings.pollIntervalMin !== next.pollIntervalMin;
    settings = next;
    setIndicatorEnabled(settings.showIndicator);
    setLocalizationEnabled(settings.localized !== false);
    if (intervalChanged && schedulerReady) scheduleNext(undefined, true);
  }

  schedulerReady = true;
  _unsubscribeScanInterval = subscribeScanIntervalChanges((minutes) => {
    applySettings({ ...settings, pollIntervalMin: minutes });
  });
  scheduleNext();

  window.addEventListener('beforeunload', _clearAutoclaimTimers, { once: true });
}

export default definePlugin(() => {
  void (async () => {
    try {
      await (window as any).App?.WaitForServicesInitialized?.();
    } catch {}
    await waitForSteamReady();
    void startPolling();
    registerManager();
    setupToolbar();
  })();
  return {
    title: 'Auto Claim',
    icon: <></>,
    content: <ManagerSettingsTab />,
  };
});
