import { NextResponse } from 'next/server';
import { isSupabaseConfigured, supabaseRest } from '@/lib/supabase-rest';

export const runtime = 'nodejs';

const limit = new Map<string, { count: number; resetAt: number }>();
const ALLOWED_EVENTS = new Set(['page_view', 'project_open', 'contact_click', 'chat_open']);

function isLimited(request: Request) {
  const key = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous';
  const now = Date.now();
  const current = limit.get(key);
  if (!current || current.resetAt <= now) {
    limit.set(key, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  current.count += 1;
  return current.count > 60;
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ ok: false, tracking: 'not_configured' }, { status: 503 });
  if (isLimited(request)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });

  try {
    const body = await request.json() as { sessionId?: unknown; eventType?: unknown; path?: unknown; locale?: unknown };
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId : '';
    const eventType = typeof body.eventType === 'string' ? body.eventType : '';
    const rawPath = typeof body.path === 'string' ? body.path : '/';
    const path = rawPath.startsWith('/') ? rawPath.slice(0, 240) : '/';
    const locale = body.locale === 'ar' ? 'ar' : 'en';

    if (!/^[0-9a-f-]{36}$/i.test(sessionId) || !ALLOWED_EVENTS.has(eventType)) {
      return NextResponse.json({ error: 'invalid_event' }, { status: 400 });
    }

    const response = await supabaseRest('portfolio_events', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        session_id: sessionId,
        event_type: eventType,
        path,
        locale,
      }),
    });
    if (!response.ok) return NextResponse.json({ error: 'event_store_failed' }, { status: 503 });
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
  }
}
