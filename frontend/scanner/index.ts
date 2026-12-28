import type { FreeGame, ScannerLogger } from './types';
import { searchSteamSpecials } from './search';
import { fetchGamerPowerHits } from './gamerpower';
import { verifyAndDecorate } from './appdetails';

export type { FreeGame } from './types';

export interface ScanProgress {
  stage: 'search' | 'giveaways' | 'verify';
  current: number;
  total: number;
}

export interface ScanResult {
  games:  FreeGame[];
  anyOk:  boolean;
}

export async function runScan(log?: ScannerLogger, onProgress?: (progress: ScanProgress) => void, signal?: AbortSignal): Promise<ScanResult> {
  const seen = new Set<number>();

  if (signal?.aborted) return { games: [], anyOk: false };
  onProgress?.({ stage: 'search', current: 0, total: 0 });

  const steamResult = await searchSteamSpecials(log, signal);
  if (signal?.aborted) return { games: [], anyOk: false };
  for (const h of steamResult.hits) seen.add(h.appid);

  onProgress?.({ stage: 'giveaways', current: 0, total: 0 });

  const gpHits = await fetchGamerPowerHits(seen, log, signal);
  if (signal?.aborted) return { games: [], anyOk: false };

  const allHits = steamResult.hits.concat(gpHits);
  const accepted: FreeGame[] = [];

  onProgress?.({ stage: 'verify', current: 0, total: allHits.length });

  let verified = 0;
  let gamerPowerVerified = false;
  for (const hit of allHits) {
    if (signal?.aborted) break;
    const game = await verifyAndDecorate(hit, log, signal);
    if (signal?.aborted) break;
    verified += 1;
    onProgress?.({ stage: 'verify', current: verified, total: allHits.length });
    if (game) {
      accepted.push(game);
      if (hit.fromGamerPower) gamerPowerVerified = true;
    }
  }

  return {
    games: accepted,
    anyOk: steamResult.anyOk || gamerPowerVerified,
  };
}
