import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { isSupabaseConfigured, supabaseRest } from '@/lib/supabase-rest';

export const runtime = 'nodejs';

const allowedStatuses = new Set(['new', 'contacted', 'qualified', 'closed', 'archived']);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'database_not_configured' }, { status: 503 });

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'invalid_id' }, { status: 400 });

  try {
    const body = await request.json() as { status?: unknown; notes?: unknown };
    const update: { status?: string; notes?: string; updated_at: string } = { updated_at: new Date().toISOString() };
    if (typeof body.status === 'string') {
      if (!allowedStatuses.has(body.status)) return NextResponse.json({ error: 'invalid_status' }, { status: 400 });
      update.status = body.status;
    }
    if (typeof body.notes === 'string') update.notes = body.notes.trim().slice(0, 2000);
    if (Object.keys(update).length === 1) return NextResponse.json({ error: 'empty_update' }, { status: 400 });

    const query = new URLSearchParams({ id: 'eq.' + id });
    const response = await supabaseRest('portfolio_leads?' + query.toString(), {
      method: 'PATCH',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify(update),
    });
    if (!response.ok) return NextResponse.json({ error: 'update_failed' }, { status: 503 });
    return NextResponse.json({ lead: (await response.json())[0] ?? null });
  } catch {
    return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
  }
}
