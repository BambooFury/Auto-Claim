import type { ScanHit, ScannerLogger } from './types';
import { safeFetch, safeParse } from './http';

const GAMERPOWER_API_URL = 'https://www.gamerpower.com/api/giveaways?platform=steam&type=game';

interface GamerPowerEntry {
  title?: string;
}

interface StoreSearchItem {
  id?:   number;
  name?: string;
}

interface StoreSearchResponse {
  items?: StoreSearchItem[];
}

const GAMERPOWER_LIMIT = 20;

function cleanTitle(raw: string): string {
  return raw
    .replace(/ \(Steam\) [\w\s]+ Giveaway$/, '')
    .replace(/ \(Steam\) Giveaway$/, '')
    .replace(/ \(Steam\)$/, '')
    .replace(/ Giveaway$/, '');
}

async function resolveTitle(
  clean: string,
  seen: Set<number>,
  log?: ScannerLogger,
  signal?: AbortSignal,
): Promise<ScanHit | null> {
  const fullUrl =
    'https://store.steampowered.com/api/storesearch/?term=' +
    encodeURIComponent(clean) + '&l=english&cc=us';

  const response = await safeFetch(fullUrl, 10000, log, signal);
  if (!response?.ok) return null;
  const body = response.body;
  if (!body) return null;

  const data = safeParse<StoreSearchResponse>(body, log, '(storesearch)');
  if (!data || !Array.isArray(data.items) || !data.items[0]) return null;

  const item = data.items[0];
  const id   = typeof item.id === 'number' ? item.id : NaN;
  if (!id || id <= 0 || seen.has(id)) return null;

  return {
    appid: id,
    name:  typeof item.name === 'string' ? item.name : clean,
    fromGamerPower: true,
  };
}

export async function fetchGamerPowerHits(
  seen: Set<number>,
  log?: ScannerLogger,
  signal?: AbortSignal,
): Promise<ScanHit[]> {
  const response = await safeFetch(GAMERPOWER_API_URL, 30000, log, signal);
  if (!response?.ok) return [];
  const body = response.body;
  if (!body || body.trim() === '') {
    return [];
  }
  log?.info(`[scanner] gamerpower curl ok (${body.length} bytes)`);

  const data = safeParse<GamerPowerEntry[]>(body, log, '(gamerpower)');
  if (!Array.isArray(data)) {
    log?.info(`[scanner] gamerpower ignored non-array response`);
    return [];
  }
  log?.info(`[scanner] gamerpower returned ${data.length} entries`);

  const out: ScanHit[] = [];
  const limit = Math.min(data.length, GAMERPOWER_LIMIT);

  for (let i = 0; i < limit; i++) {
    if (signal?.aborted) break;
    const raw = typeof data[i].title === 'string' ? data[i].title! : '';
    const clean = cleanTitle(raw);
    if (!clean) continue;

    const hit = await resolveTitle(clean, seen, log, signal);
    if (hit) {
      seen.add(hit.appid);
      out.push(hit);
      log?.info(`GamerPower found: ${hit.appid} - ${hit.name}`);
    }
  }

  return out;
}
