import { NextResponse } from 'next/server';
import { site } from '@/lib/site';
import { isSupabaseConfigured, supabaseRest } from '@/lib/supabase-rest';

export const runtime = 'nodejs';

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try { return new URL(origin).host === host; } catch { return false; }
}

function isLimited(request: Request) {
  const key = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous';
  const now = Date.now();
  const current = rateLimit.get(key);
  if (!current || current.resetAt <= now) {
    rateLimit.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS;
}

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

async function sendNotification(lead: {
  name: string; email: string; phone: string; service: string; message: string; locale: string;
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM?.trim();
  if (!apiKey || !from) return;

  const lines = [
    'New portfolio inquiry',
    'Name: ' + lead.name,
    'Email: ' + lead.email,
    'Phone: ' + lead.phone,
    'Service: ' + lead.service,
    'Language: ' + lead.locale,
    '',
    lead.message,
  ];
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [process.env.RESEND_TO?.trim() || site.email],
        subject: 'New project inquiry from ' + (lead.name || 'portfolio visitor'),
        text: lines.join('\n'),
      }),
    });
    if (!response.ok) console.error('Resend inquiry notification returned status:', response.status);
  } catch (error) {
    console.error('Resend inquiry notification failed:', error instanceof Error ? error.message : 'unknown error');
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  if (isLimited(request)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'inquiry_storage_not_configured' }, { status: 503 });

  try {
    const body = await request.json() as Record<string, unknown>;
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });
    const name = clean(body.name, 120);
    const email = clean(body.email, 180);
    const phone = clean(body.phone, 50);
    const service = clean(body.service, 120);
    const message = clean(body.message, 2000);
    const locale = body.locale === 'ar' ? 'ar' : 'en';

    if ((!email && !phone) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      return NextResponse.json({ error: 'valid_contact_required' }, { status: 400 });
    }

    const lead = { name, email, phone, service, message, locale };
    const response = await supabaseRest('portfolio_leads', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({ ...lead, source: 'website_contact_form', status: 'new' }),
    });
    if (!response.ok) {
      console.error('Portfolio form lead storage failed:', response.status);
      return NextResponse.json({ error: 'inquiry_storage_failed' }, { status: 503 });
    }

    await sendNotification(lead);
    return NextResponse.json({ ok: true, message: locale === 'ar' ? 'تم حفظ طلبك.' : 'Your inquiry was saved.' });
  } catch {
    return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
  }
}
