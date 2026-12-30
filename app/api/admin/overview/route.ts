import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { isSupabaseConfigured, parseContentRange, supabaseRest } from '@/lib/supabase-rest';

export const runtime = 'nodejs';

async function countRows(path: string) {
  const response = await supabaseRest(path, {
    method: 'GET',
    headers: { Prefer: 'count=exact', Range: '0-0' },
  });
  if (!response.ok) throw new Error('database_query_failed_' + response.status);
  return parseContentRange(response.headers.get('content-range'));
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const agentConfigured = Boolean(process.env.OPENAI_API_KEY?.trim());
  const databaseConfigured = isSupabaseConfigured();
  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-6-luna';
  const webSearchEnabled = process.env.OPENAI_AGENT_WEB_SEARCH === 'true';

  if (!databaseConfigured) {
    return NextResponse.json({
      databaseConfigured: false,
      agentConfigured,
      model,
      webSearchEnabled,
      leadsTotal: 0,
      leadsNew: 0,
      pageViews7d: 0,
      recentLeads: [],
      eventsByDay: [],
    }, { headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const [leadsTotal, leadsNew, pageViews7d, recentResponse, eventResponse] = await Promise.all([
      countRows('portfolio_leads?select=id'),
      countRows('portfolio_leads?select=id&status=eq.new'),
      countRows('portfolio_events?select=id&event_type=eq.page_view&created_at=gte.' + encodeURIComponent(since)),
      supabaseRest('portfolio_leads?select=id,name,email,phone,service,status,created_at&order=created_at.desc&limit=6'),
      supabaseRest('portfolio_events?select=event_type,created_at&event_type=eq.page_view&created_at=gte.' + encodeURIComponent(since) + '&order=created_at.asc&limit=1000'),
    ]);

    if (!recentResponse.ok || !eventResponse.ok) throw new Error('database_query_failed');
    const recentLeads = await recentResponse.json();
    const events = await eventResponse.json() as Array<{ created_at: string }>;
    const daily = new Map<string, number>();
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - offset);
      daily.set(date.toISOString().slice(0, 10), 0);
    }
    for (const event of events) {
      const key = event.created_at.slice(0, 10);
      if (daily.has(key)) daily.set(key, (daily.get(key) ?? 0) + 1);
    }

    return NextResponse.json({
      databaseConfigured: true,
      agentConfigured,
      model,
      webSearchEnabled,
      leadsTotal,
      leadsNew,
      pageViews7d,
      recentLeads,
      eventsByDay: Array.from(daily.entries()).map(([day, count]) => ({ day, count })),
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Admin overview query failed:', error instanceof Error ? error.message : 'unknown error');
    return NextResponse.json({ error: 'database_setup_required' }, { status: 503 });
  }
}
