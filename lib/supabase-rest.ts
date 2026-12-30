const baseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

export function isSupabaseConfigured() {
  return Boolean(baseUrl && serviceKey);
}

export function supabaseRest(path: string, init: RequestInit = {}) {
  if (!baseUrl || !serviceKey) {
    throw new Error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
  }

  const headers = new Headers(init.headers);
  headers.set('apikey', serviceKey);
  headers.set('Authorization', `Bearer ${serviceKey}`);
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json');

  return fetch(`${baseUrl}/rest/v1/${path.replace(/^\/+/, '')}`, {
    ...init,
    headers,
    cache: 'no-store',
  });
}

export function parseContentRange(value: string | null) {
  if (!value) return 0;
  const total = value.split('/').at(-1);
  const parsed = Number(total);
  return Number.isFinite(parsed) ? parsed : 0;
}
