import { callable } from 'millennium';
import { isAlreadyInLibrary } from './ipc';

const logIPC = callable<[{ payload: string }], number>('log_plugin');
const log = (msg: string) => { logIPC({ payload: msg }).catch(() => {}); };

const TTL_MS = 5 * 60 * 1000;

function bounded<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

const cached = new Map<number, { owned: boolean; ts: number }>();
const inflight = new Map<string, Promise<Map<number, boolean | null> | null>>();
let cacheSteamId = '';

export function setOwnershipOwner(sid: string): void {
  if (sid && sid !== cacheSteamId) {
    cached.clear();
    cacheSteamId = sid;
  }
}

async function fetchOwnershipViaStore(appids: number[]): Promise<Map<number, boolean | null> | null> {
  const owned = new Set<number>();
  const resolved = new Set<number>();
  const result = new Map<number, boolean | null>();

  for (const id of appids) {
    if (isAlreadyInLibrary(id)) {
      owned.add(id);
      resolved.add(id);
    }
  }

  const needApi = appids.filter((id) => !owned.has(id));
  if (needApi.length === 0) {
    for (const id of appids) result.set(id, owned.has(id));
    return result;
  }

  try {
    const url = 'https://store.steampowered.com/api/appuserdetails/?appids=' + needApi.join(',') + '&cc=us&_=' + Date.now();
    const r = await bounded(
      fetch(url, { credentials: 'include', cache: 'no-store' }).then((x) => x.json()),
      12000,
      null,
    );
    if (r && typeof r === 'object') {
      for (const id of needApi) {
        const e = (r as any)[id];
        if (e && e.success && e.data && typeof e.data.is_owned === 'boolean') {
          if (e.data.is_owned || e.data.added_to_package) owned.add(id);
          resolved.add(id);
        }
      }
    }
  } catch {}

  const missing = needApi.filter((id) => !owned.has(id));
  if (missing.length > 0) {
    try {
      const r2 = await bounded(
        fetch('https://store.steampowered.com/dynamicstore/userdata/?_=' + Date.now(), { credentials: 'include', cache: 'no-store' })
          .then((x) => x.json()),
        12000,
        null,
      );
      if (r2 && Array.isArray((r2 as any).rgOwnedApps)) {
        const set = new Set<number>((r2 as any).rgOwnedApps as number[]);
        for (const id of missing) {
          if (set.has(id)) owned.add(id);
          resolved.add(id);
        }
      }
    } catch {}
  }

  for (const id of appids) result.set(id, resolved.has(id) ? owned.has(id) : null);
  return result;
}

export async function getOwnership(appids: number[]): Promise<Map<number, boolean | null> | null> {
  if (appids.length === 0) return new Map<number, boolean>();

  const now = Date.now();
  const result = new Map<number, boolean | null>();
  const missing: number[] = [];
  for (const id of appids) {
    const entry = cached.get(id);
    if (entry && now - entry.ts < TTL_MS) result.set(id, entry.owned);
    else missing.push(id);
  }

  if (missing.length > 0) {
    const requestIds = [...new Set(missing)].sort((a, b) => a - b);
    const requestKey = requestIds.join(',');
    let request = inflight.get(requestKey);
    if (!request) {
      request = fetchOwnershipViaStore(requestIds).finally(() => {
        if (inflight.get(requestKey) === request) inflight.delete(requestKey);
      });
      inflight.set(requestKey, request);
    }
    const fresh = await request;
    if (fresh === null) return null;
    for (const id of missing) {
      const owned = fresh.get(id) ?? null;
      if (owned !== null) cached.set(id, { owned, ts: now });
      result.set(id, owned);
    }
  }

  return result;
}

export async function isAppOwned(appid: number, fresh = false): Promise<boolean | null> {
  if (fresh) cached.delete(appid);
  const map = await getOwnership([appid]);
  if (map === null) return null;
  return map.get(appid) ?? null;
}

export function clearOwnershipCache(): void {
  cached.clear();
  cacheSteamId = '';
  inflight.clear();
}
