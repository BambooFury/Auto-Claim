import {
  DropdownItem,
  ToggleField,
} from 'millennium';
import React from 'react';
import {
  ALLOWED_INTERVALS,
  DEFAULT_SETTINGS,
  intervalLabel,
  PluginSettings,
  normalizeSettings,
} from './config';
import { loadSettingsIPC, saveSettingsIPC } from './ipc';
import { notifyScanIntervalChanged } from './scanControl';
import { getLocalizationVersion, setLocalizationEnabled, subscribeLocalization, t } from './i18n';

export function useLocalization(): number {
  return React.useSyncExternalStore(subscribeLocalization, getLocalizationVersion);
}

let settingsSaveQueue: Promise<void> = Promise.resolve();
let settingsSnapshot: PluginSettings | null = null;
let settingsLoad: Promise<void> | null = null;
const settingsListeners = new Set<() => void>();

function subscribeSettings(listener: () => void): () => void {
  settingsListeners.add(listener);
  return () => { settingsListeners.delete(listener); };
}

function publishSettings(settings: PluginSettings): void {
  settingsSnapshot = settings;
  for (const listener of Array.from(settingsListeners)) listener();
}

function loadSettingsOnce(): void {
  if (settingsLoad) return;
  settingsLoad = loadSettingsIPC()
    .then((raw) => normalizeSettings(JSON.parse(raw || '{}')))
    .catch(() => ({ ...DEFAULT_SETTINGS }))
    .then((settings) => {
      if (settingsSnapshot === null) {
        setLocalizationEnabled(settings.localized !== false);
        publishSettings(settings);
      }
    });
}

export function usePluginSettings(): [PluginSettings | null, (patch: Partial<PluginSettings>) => void] {
  const settings = React.useSyncExternalStore(subscribeSettings, () => settingsSnapshot);

  React.useEffect(() => {
    loadSettingsOnce();
  }, []);

  const update = React.useCallback((patch: Partial<PluginSettings>): void => {
    publishSettings(normalizeSettings({ ...(settingsSnapshot ?? DEFAULT_SETTINGS), ...patch }));
    settingsSaveQueue = settingsSaveQueue.then(async () => {
      const raw = await loadSettingsIPC();
      let current: Record<string, unknown> = {};
      try { current = JSON.parse(raw || '{}'); } catch {}
      const saved = normalizeSettings({ ...current, ...patch });
      const result = await saveSettingsIPC({ payload: JSON.stringify(saved) });
      if (!result) {
        publishSettings(normalizeSettings(JSON.parse(raw || '{}')));
        return;
      }
      publishSettings(saved);
      if (patch.pollIntervalMin !== undefined) notifyScanIntervalChanged(saved.pollIntervalMin);
    }).catch(async () => {
      try {
        publishSettings(normalizeSettings(JSON.parse(await loadSettingsIPC() || '{}')));
      } catch {}
    });
  }, []);

  return [settings, update];
}

export function SettingsRows({
  settings,
  update,
}: {
  settings: PluginSettings;
  update: (patch: Partial<PluginSettings>) => void;
}): React.JSX.Element {
  useLocalization();
  return (
    <>
      <ToggleField
        layout="below"
        label={t('Auto-add to library')}
        description={t('Claim free games automatically on scan. When off, you only get notifications.')}
        checked={settings.autoAdd}
        onChange={(checked) => update({ autoAdd: checked })}
      />

      <ToggleField
        layout="below"
        label={t('Notify on grab')}
        description={t('Show a toast when a game is added to your library.')}
        checked={settings.notifyOnGrab}
        onChange={(checked) => update({ notifyOnGrab: checked })}
      />

      <ToggleField
        layout="below"
        label={t('Hide owned games')}
        description={t("Don't show games you already own in the manager.")}
        checked={settings.hideOwned}
        onChange={(checked) => update({ hideOwned: checked })}
      />

      <ToggleField
        layout="below"
        label={t('Interface language')}
        description={t('The plugin uses your Steam language.')}
        checked={settings.localized !== false}
        onChange={(checked) => {
          setLocalizationEnabled(checked);
          update({ localized: checked });
        }}
      />

      <ToggleField
        layout="below"
        label={t('New games indicator')}
        description={t('Show a red dot on the gift button when new free games are found.')}
        checked={settings.showIndicator}
        onChange={(checked) => update({ showIndicator: checked })}
      />

      <DropdownItem
        label={t('Scan interval')}
        description={t('How often to check the Steam store for free games.')}
        rgOptions={ALLOWED_INTERVALS.map((min) => ({ data: min, label: intervalLabel(min) }))}
        selectedOption={settings.pollIntervalMin}
        onChange={(opt) => update({ pollIntervalMin: opt.data as number })}
      />
    </>
  );
}
