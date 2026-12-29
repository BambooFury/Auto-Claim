const SEEN_LS_KEY_PREFIX = 'fgg_seen_appids';

export type SeenOfferType = 'game' | 'weekend';

let _seenSet = new Set<string>();
let _ownerSid = '';

function buildSeenLsKey(sid: string): string {
  return sid ? `${SEEN_LS_KEY_PREFIX}_${sid}` : SEEN_LS_KEY_PREFIX;
}

function loadSeenSet(sid: string): Set<string> {
  const out = new Set<string>();
  try {
    const raw = localStorage.getItem(buildSeenLsKey(sid));
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        for (const value of arr) {
          if (typeof value === 'number') out.add(`game:${value}`);
          else if (typeof value === 'string') out.add(value);
        }
      }
    }
  } catch {}
  return out;
}

function saveSeenSet(): void {
  try {
    localStorage.setItem(buildSeenLsKey(_ownerSid), JSON.stringify(Array.from(_seenSet)));
  } catch {}
}

export function setSeenOwner(sid: string): void {
  if (sid && sid === _ownerSid) return;
  _ownerSid = sid || '';
  _seenSet = loadSeenSet(_ownerSid);
}

export function isSeenOwnerReady(): boolean {
  return _ownerSid !== '';
}

function seenKey(appid: number, type: SeenOfferType): string {
  return `${type}:${appid}`;
}

export function isSeen(appid: number, type: SeenOfferType = 'game'): boolean {
  return _seenSet.has(seenKey(appid, type));
}

export function markSeen(appid: number, type: SeenOfferType = 'game'): void {
  const key = seenKey(appid, type);
  if (!_seenSet.has(key)) {
    _seenSet.add(key);
    saveSeenSet();
  }
}

export function markAllSeen(appids: Array<number | { appid: number; type?: SeenOfferType }>): void {
  let changed = false;
  for (const entry of appids) {
    const id = typeof entry === 'number' ? entry : entry.appid;
    const type = typeof entry === 'number' ? 'game' : entry.type ?? 'game';
    const key = seenKey(id, type);
    if (typeof id === 'number' && !_seenSet.has(key)) {
      _seenSet.add(key);
      changed = true;
    }
  }
  if (changed) saveSeenSet();
}

export function resetSeenSet(): void {
  _seenSet = loadSeenSet(_ownerSid);
}
