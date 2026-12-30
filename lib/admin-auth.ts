import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'ahmed_portfolio_admin';
export const ADMIN_SESSION_SECONDS = 60 * 60 * 8;

type SessionPayload = { email: string; exp: number };

export function isAdminConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
    process.env.ADMIN_PASSWORD &&
    (process.env.ADMIN_SESSION_SECRET?.trim().length ?? 0) >= 32,
  );
}

function signature(payload: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('ADMIN_SESSION_SECRET must contain at least 32 characters.');
  return createHmac('sha256', secret).update(payload).digest('base64url');
}

function safeEqual(left: string, right: string) {
  const a = createHash('sha256').update(left).digest();
  const b = createHash('sha256').update(right).digest();
  return timingSafeEqual(a, b);
}

export function verifyAdminCredentials(email: string, password: string) {
  const expectedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? '';
  const expectedPassword = process.env.ADMIN_PASSWORD ?? '';
  return Boolean(
    isAdminConfigured() &&
    safeEqual(email.trim().toLowerCase(), expectedEmail) &&
    safeEqual(password, expectedPassword),
  );
}

export function createAdminSession(email: string) {
  const payload: SessionPayload = {
    email: email.trim().toLowerCase(),
    exp: Date.now() + ADMIN_SESSION_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${encoded}.${signature(encoded)}`;
}

export function verifyAdminSessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !isAdminConfigured()) return null;
  const [encoded, suppliedSignature, extra] = token.split('.');
  if (!encoded || !suppliedSignature || extra) return null;

  try {
    const expectedSignature = signature(encoded);
    if (!safeEqual(suppliedSignature, expectedSignature)) return null;
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (
      payload.email !== configuredEmail ||
      typeof payload.exp !== 'number' ||
      payload.exp <= Date.now()
    ) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const store = await cookies();
  return verifyAdminSessionToken(store.get(ADMIN_COOKIE)?.value);
}
