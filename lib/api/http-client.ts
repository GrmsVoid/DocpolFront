// Mutator del cliente generado (orval) y base para llamadas manuales.
// Centraliza baseURL, cookie de refresh (credentials:'include') y el Bearer del
// access token en memoria. Ver ADR-005.
import { getAccessToken } from '../auth/token-store';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export interface HttpConfig {
  url: string;
  method: string;
  params?: Record<string, unknown>;
  data?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export class HttpError extends Error {
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super(`HTTP ${status}`);
  }
}

export async function httpClient<T>(config: HttpConfig): Promise<T> {
  const query = config.params
    ? '?' +
      new URLSearchParams(
        Object.entries(config.params)
          .filter(([, v]) => v !== undefined && v !== null)
          .map(([k, v]) => [k, String(v)]),
      ).toString()
    : '';

  const token = getAccessToken();
  const isForm = typeof FormData !== 'undefined' && config.data instanceof FormData;

  const res = await fetch(`${API_URL}${config.url}${query}`, {
    method: config.method,
    credentials: 'include',
    headers: {
      ...(isForm ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...config.headers,
    },
    body:
      config.data == null ? undefined : isForm ? (config.data as FormData) : JSON.stringify(config.data),
    signal: config.signal,
  });

  const text = await res.text();
  const body = text ? safeJson(text) : undefined;
  if (!res.ok) throw new HttpError(res.status, body);
  return body as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export default httpClient;
