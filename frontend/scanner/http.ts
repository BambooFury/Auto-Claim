import { callable } from 'millennium';
import type { ScannerLogger } from './types';

const fetchUrlViaCurl = callable<[{ payload: string }], string>('fetch_url_via_curl_ipc');

export interface HttpResponse {
  ok:     boolean;
  status: number;
  body:   string;
}

export async function safeFetch(
  url: string,
  timeoutMs: number,
  log?: ScannerLogger,
): Promise<HttpResponse | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const body = await Promise.race([
      fetchUrlViaCurl({ payload: url }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('request timed out')), timeoutMs);
      }),
    ]);
    if (!body || body.length === 0) return null;
    return { ok: true, status: 200, body };
  } catch (error) {
    log?.warn(`[scanner] request failed or timed out after ${timeoutMs}ms: ${String(error)}`);
    return null;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export function safeParse<T>(raw: string, log?: ScannerLogger, ctx?: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch (e: any) {
    log?.warn(`[scanner] JSON parse failed${ctx ? ' ' + ctx : ''}: ${e?.message || e}`);
    return null;
  }
}
