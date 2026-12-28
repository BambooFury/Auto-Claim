import { callable } from 'millennium';
import type { ScannerLogger } from './types';

const fetchUrlViaCurl = callable<[{ payload: string }], string>('fetch_url_via_curl_ipc');

export interface HttpResponse {
  ok:     boolean;
  status: number;
  body:   string;
}

export function decodeHttpResponse(raw: string): HttpResponse | null {
  try {
    const response = JSON.parse(raw) as HttpResponse;
    if (typeof response.status !== 'number' || typeof response.body !== 'string') return null;
    return { ok: response.ok === true, status: response.status, body: response.body };
  } catch {
    return null;
  }
}

export async function safeFetch(
  url: string,
  timeoutMs: number,
  log?: ScannerLogger,
  signal?: AbortSignal,
): Promise<HttpResponse | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    if (signal?.aborted) return null;
    const raw = await Promise.race([
      fetchUrlViaCurl({ payload: url }),
      ...(signal ? [new Promise<never>((_, reject) => {
        signal.addEventListener('abort', () => reject(new Error('request aborted')), { once: true });
      })] : []),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('request timed out')), timeoutMs);
      }),
    ]);
    return decodeHttpResponse(raw);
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
