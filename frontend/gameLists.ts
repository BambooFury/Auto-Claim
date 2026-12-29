import type { FreeGame } from './config';

export function mergeGameLists(games: FreeGame[], weekend: FreeGame[]): FreeGame[] {
  const byId = new Map<number, FreeGame>();
  for (const game of games) byId.set(game.appid, game);
  for (const game of weekend) {
    const existing = byId.get(game.appid);
    byId.set(game.appid, existing
      ? { ...existing, type: 'weekend', until: game.until ?? existing.until }
      : game);
  }
  return Array.from(byId.values());
}
