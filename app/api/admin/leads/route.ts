import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { isSupabaseConfigured, supabaseRest } from '@/lib/supabase-rest';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'database_not_configured' }, { status: 503 });

  try {
    const response = await supabaseRest('portfolio_leads?select=id,name,email,phone,service,message,locale,status,notes,created_at&order=created_at.desc&limit=100');
    if (!response.ok) return NextResponse.json({ error: 'database_query_failed' }, { status: 503 });
    return NextResponse.json({ leads: await response.json() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'database_unavailable' }, { status: 503 });
  }
}
