'use client';

import { FormEvent, useEffect, useState } from 'react';
import {
  Activity, ArrowUpRight, Bot, BriefcaseBusiness, ExternalLink,
  LayoutDashboard, LogOut, MessageSquare, RefreshCw, Settings,
} from 'lucide-react';
import type { Project } from '@/data/projects';

type View = 'overview' | 'leads' | 'projects' | 'agent' | 'settings';
type Lead = {
  id: string; name: string; email: string; phone: string; service: string;
  message: string; status: string; notes: string; locale: string; created_at: string;
};
type Summary = {
  databaseConfigured: boolean; agentConfigured: boolean; model: string; webSearchEnabled: boolean;
  leadsTotal: number; leadsNew: number; pageViews7d: number;
  recentLeads: Lead[]; eventsByDay: Array<{ day: string; count: number }>;
};

const nav: Array<{ id: View; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'leads', label: 'Inquiries', icon: MessageSquare },
  { id: 'projects', label: 'Projects', icon: BriefcaseBusiness },
  { id: 'agent', label: 'AI agent', icon: Bot },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const statusOptions = ['new', 'contacted', 'qualified', 'closed', 'archived'];

function dateLabel(value: string) {
  try { return new Date(value).toLocaleString(); } catch { return value; }
}

export function PortfolioAdmin({ projects }: { projects: Project[] }) {
  const [auth, setAuth] = useState<'checking' | 'signed-out' | 'signed-in'>('checking');
  const [view, setView] = useState<View>('overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);

  const loadSummary = async () => {
    const response = await fetch('/api/admin/overview', { cache: 'no-store' });
    if (response.status === 401) {
      setAuth('signed-out');
      return;
    }
    const data = await response.json();
    if (response.ok) setSummary(data as Summary);
    else setMessage('The dashboard database is not ready. Review the setup guide.');
  };

  const loadLeads = async () => {
    const response = await fetch('/api/admin/leads', { cache: 'no-store' });
    if (response.status === 401) {
      setAuth('signed-out');
      return;
    }
    const data = await response.json();
    if (response.ok) setLeads(Array.isArray(data.leads) ? data.leads : []);
    else setMessage('Inquiry storage is not connected yet. Apply the Supabase schema and environment variables.');
  };

  const refresh = async () => {
    setBusy(true);
    setMessage('');
    try {
      await loadSummary();
      if (view === 'leads') await loadLeads();
    } catch {
      setMessage('Could not refresh the dashboard. Check the connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then((response) => response.json())
      .then(async (data) => {
        if (!active) return;
        if (!data.authenticated) {
          setAuth('signed-out');
          return;
        }
        setAuth('signed-in');
        try {
          const result = await fetch('/api/admin/overview', { cache: 'no-store' });
          if (!active) return;
          if (result.status === 401) { setAuth('signed-out'); return; }
          const payload = await result.json();
          if (result.ok) setSummary(payload as Summary);
          else setMessage('The database is not ready. Follow the Agent & Admin setup guide.');
        } catch {
          if (active) setMessage('Could not connect to the dashboard API.');
        }
      })
      .catch(() => { if (active) setAuth('signed-out'); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (auth === 'signed-in' && view === 'leads') void loadLeads();
  }, [auth, view]);

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setLoginError('');
    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setLoginError(data.error === 'admin_not_configured'
          ? 'Admin login is not configured on the hosting project yet.'
          : data.error === 'too_many_attempts'
            ? 'Too many attempts. Please wait before trying again.'
            : 'Email or password is incorrect.');
        return;
      }
      setPassword('');
      setAuth('signed-in');
      setView('overview');
      await loadSummary();
    } catch {
      setLoginError('Unable to contact the admin service. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' }).catch(() => undefined);
    setAuth('signed-out');
    setSummary(null);
    setLeads([]);
  };

  const updateLead = async (id: string, status: string) => {
    try {
      const response = await fetch('/api/admin/leads/' + id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Update failed');
      await loadLeads();
      await loadSummary();
      setMessage('Inquiry status updated.');
    } catch {
      setMessage('Could not update this inquiry.');
    }
  };

  if (auth === 'checking') {
    return <main className="grid min-h-screen place-items-center bg-[#0b0f0d] text-sm text-white/55">Checking admin session…</main>;
  }

  if (auth === 'signed-out') {
    return (
      <main className="grid min-h-screen place-items-center bg-[#0b0f0d] px-5 py-10 text-[#f2f7f4]">
        <form onSubmit={signIn} className="w-full max-w-[410px] rounded-2xl border border-white/10 bg-[#111714] p-7 shadow-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#35c97a] shadow-[0_0_16px_#35c97a]" />
            <span className="text-xs font-semibold uppercase tracking-[.18em] text-white/55">Ahmed Mohy · Control Center</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Admin sign in</h1>
          <p className="mt-2 text-sm leading-6 text-white/50">Private portfolio inquiries, analytics and agent status.</p>
          <label className="mt-6 block text-xs text-white/65" htmlFor="admin-email">Admin email</label>
          <input id="admin-email" type="email" required autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-[#161e1a] px-3 text-sm text-white outline-none focus:border-[#35c97a]" />
          <label className="mt-4 block text-xs text-white/65" htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-[#161e1a] px-3 text-sm text-white outline-none focus:border-[#35c97a]" />
          {loginError && <p role="alert" className="mt-3 text-xs leading-5 text-[#e58b7d]">{loginError}</p>}
          <button disabled={busy} type="submit" className="mt-5 min-h-11 w-full rounded-lg bg-[#35c97a] px-4 text-sm font-bold text-[#06120b] transition hover:brightness-110 disabled:opacity-60">{busy ? 'Signing in…' : 'Unlock dashboard'}</button>
          <a href="/" className="mt-5 inline-flex items-center gap-2 text-xs text-white/50 hover:text-white"><ArrowUpRight size={13} /> Back to the public portfolio</a>
        </form>
      </main>
    );
  }

  const maxViews = Math.max(1, ...(summary?.eventsByDay ?? []).map((item) => item.count));
  const currentView = nav.find((item) => item.id === view)?.label ?? 'Overview';

  return (
    <main className="min-h-screen bg-[#0b0f0d] text-[#f2f7f4] md:grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-white/10 bg-[#0e1411] p-4 md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r md:p-5">
        <a href="/" className="flex items-center gap-3 px-2 py-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-[#161e1a] text-sm font-black">AM<span className="text-[#35c97a]">.</span></span>
          <span><b className="block text-sm">Ahmed Mohy</b><small className="text-[10px] text-white/40">CONTROL CENTER</small></span>
        </a>
        <nav className="mt-7 grid grid-cols-2 gap-1 md:grid-cols-1" aria-label="Admin navigation">
          {nav.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} type="button" onClick={() => setView(item.id)} className={'flex min-h-10 items-center gap-3 rounded-lg px-3 text-left text-xs transition ' + (view === item.id ? 'bg-[#1b2820] text-white' : 'text-white/50 hover:bg-white/5 hover:text-white/85')}>
              <Icon size={15} className={view === item.id ? 'text-[#35c97a]' : 'text-white/40'} />{item.label}
            </button>;
          })}
        </nav>
        <div className="mt-8 hidden rounded-xl border border-white/10 bg-[#111714] p-3 md:block">
          <p className="text-[9px] font-semibold uppercase tracking-[.16em] text-white/35">System status</p>
          <div className="mt-3 flex items-center justify-between text-[11px]"><span className="text-white/55">AI assistant</span><span className={summary?.agentConfigured ? 'text-[#35c97a]' : 'text-[#e0a33e]'}>{summary?.agentConfigured ? 'Connected' : 'Setup required'}</span></div>
          <div className="mt-2 flex items-center justify-between text-[11px]"><span className="text-white/55">Lead database</span><span className={summary?.databaseConfigured ? 'text-[#35c97a]' : 'text-[#e0a33e]'}>{summary?.databaseConfigured ? 'Connected' : 'Setup required'}</span></div>
        </div>
        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 md:mt-auto">
          <span className="text-[10px] text-white/35">PRIVATE · NOINDEX</span>
          <button type="button" onClick={signOut} className="inline-flex items-center gap-2 text-[11px] text-white/45 hover:text-white"><LogOut size={13} /> Sign out</button>
        </div>
      </aside>

      <section className="min-w-0 px-4 py-5 sm:px-7 md:px-9 md:py-8">
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-[9px] font-semibold uppercase tracking-[.19em] text-[#35c97a]">Portfolio operations</p><h1 className="mt-1 text-2xl font-bold tracking-tight">{currentView}</h1></div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noopener noreferrer" className="hidden min-h-9 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs text-white/60 hover:text-white sm:inline-flex">View site <ExternalLink size={13} /></a>
            <button type="button" onClick={() => void refresh()} disabled={busy} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs text-white/65 hover:bg-white/5 disabled:opacity-50"><RefreshCw size={13} className={busy ? 'animate-spin' : ''} /> Refresh</button>
          </div>
        </header>

        {message && <div role="status" className="mb-5 rounded-xl border border-[#e0a33e]/25 bg-[#e0a33e]/10 px-4 py-3 text-xs text-[#f3cf91]">{message}</div>}

        {view === 'overview' && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['Page views · 7 days', summary?.pageViews7d ?? 0, 'Consent-based first-party events'],
                ['Total inquiries', summary?.leadsTotal ?? 0, 'Saved project requests'],
                ['New inquiries', summary?.leadsNew ?? 0, 'Awaiting first contact'],
                ['Tracked projects', projects.length, 'Source-controlled case studies'],
              ].map(([label, value, note]) => <div key={String(label)} className="rounded-xl border border-white/10 bg-[#111714] p-4">
                <p className="text-[10px] font-medium uppercase tracking-[.12em] text-white/45">{label}</p><p className="mt-3 text-3xl font-bold tabular-nums">{value}</p><p className="mt-1 text-[10px] text-white/30">{note}</p>
              </div>)}
            </div>

            {!summary?.databaseConfigured && <div className="rounded-xl border border-[#e0a33e]/25 bg-[#e0a33e]/[.06] p-5">
              <p className="text-sm font-semibold text-[#f0c778]">Connect the inquiry and analytics database</p>
              <p className="mt-2 max-w-3xl text-xs leading-6 text-white/55">The dashboard is running, but live inquiry and page-view data are not available until you create the Supabase tables and add the server-only environment variables. No sample metrics are shown as real data.</p>
              <a href="https://github.com/AhmedMohy99/ahmed-mohy-portfolio/blob/main/docs/agent-and-admin-setup.md" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#35c97a]">Open setup guide <ArrowUpRight size={13} /></a>
            </div>}

            <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
              <div className="rounded-xl border border-white/10 bg-[#111714] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3"><div><h2 className="text-sm font-semibold">Visitor activity</h2><p className="mt-1 text-[10px] text-white/35">Page views from visitors who accepted analytics</p></div><Activity size={16} className="text-[#35c97a]" /></div>
                {summary?.databaseConfigured ? <div className="mt-7 flex h-40 items-end gap-2">
                  {(summary.eventsByDay ?? []).map((item) => <div key={item.day} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[9px] tabular-nums text-white/45">{item.count}</span>
                    <div className="w-full rounded-t-md bg-[#35c97a]/80" style={{ height: Math.max(3, (item.count / maxViews) * 100) + '%' }} />
                    <span className="text-[9px] text-white/35">{item.day.slice(5)}</span>
                  </div>)}
                </div> : <div className="grid h-40 place-items-center text-xs text-white/30">Waiting for analytics setup and visitor consent.</div>}
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111714] p-4 sm:p-5">
                <h2 className="text-sm font-semibold">Agent readiness</h2>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-3"><span className="text-xs text-white/55">OpenAI connection</span><span className={summary?.agentConfigured ? 'text-xs text-[#35c97a]' : 'text-xs text-[#e0a33e]'}>{summary?.agentConfigured ? 'Configured' : 'Not configured'}</span></div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-3"><span className="text-xs text-white/55">Lead capture</span><span className={summary?.databaseConfigured ? 'text-xs text-[#35c97a]' : 'text-xs text-[#e0a33e]'}>{summary?.databaseConfigured ? 'Database ready' : 'Database required'}</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-xs text-white/55">Model</span><span className="max-w-[150px] truncate font-mono text-[10px] text-white/45">{summary?.model ?? '—'}</span></div>
                  <button type="button" onClick={() => setView('agent')} className="mt-2 text-xs font-semibold text-[#35c97a]">View agent setup <ArrowUpRight size={13} className="inline" /></button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#111714] p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-semibold">Latest inquiries</h2><button type="button" onClick={() => setView('leads')} className="text-xs text-[#35c97a]">All inquiries <ArrowUpRight size={12} className="inline" /></button></div>
              {summary?.recentLeads?.length ? <div className="overflow-x-auto"><table className="w-full min-w-[540px] text-left text-xs"><thead className="text-[9px] uppercase tracking-[.12em] text-white/30"><tr><th className="pb-3 font-medium">Contact</th><th className="pb-3 font-medium">Service</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th></tr></thead><tbody>{summary.recentLeads.map((lead) => <tr key={lead.id} className="border-t border-white/5 text-white/70"><td className="py-3"><b className="block text-white/85">{lead.name || lead.email || lead.phone}</b><small className="text-white/35">{lead.email || lead.phone}</small></td><td className="py-3">{lead.service || '—'}</td><td className="py-3"><span className="rounded-md bg-white/5 px-2 py-1 text-[10px]">{lead.status}</span></td><td className="py-3 text-white/35">{dateLabel(lead.created_at)}</td></tr>)}</tbody></table></div> : <p className="py-8 text-center text-xs text-white/30">No saved inquiries yet.</p>}
            </div>
          </div>
        )}

        {view === 'leads' && (
          <div className="rounded-xl border border-white/10 bg-[#111714] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between"><div><h2 className="text-sm font-semibold">Project inquiries</h2><p className="mt-1 text-[10px] text-white/35">Private contact details. Only visible after admin sign-in.</p></div><button type="button" onClick={() => void loadLeads()} className="text-xs text-[#35c97a]">Refresh list</button></div>
            {!summary?.databaseConfigured ? <div className="py-12 text-center text-xs text-white/40">Connect Supabase and apply the schema to receive inquiries here.</div> : leads.length === 0 ? <div className="py-12 text-center text-xs text-white/40">No inquiries stored yet.</div> : <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-xs"><thead className="text-[9px] uppercase tracking-[.12em] text-white/35"><tr><th className="pb-3 font-medium">Contact</th><th className="pb-3 font-medium">Request</th><th className="pb-3 font-medium">Message</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Received</th></tr></thead><tbody>{leads.map((lead) => <tr key={lead.id} className="border-t border-white/5 align-top"><td className="py-3 pr-4"><b className="block text-white/85">{lead.name || 'Website visitor'}</b><span className="mt-1 block text-white/40">{lead.email || lead.phone}</span><span className="mt-1 block text-[10px] text-white/25">{lead.phone}</span></td><td className="py-3 pr-4"><span>{lead.service || 'General inquiry'}</span><span className="mt-1 block text-[10px] text-white/30">{lead.locale.toUpperCase()}</span></td><td className="max-w-[320px] whitespace-pre-wrap py-3 pr-4 text-white/45">{lead.message || '—'}</td><td className="py-3 pr-4"><select value={lead.status} onChange={(event) => void updateLead(lead.id, event.target.value)} className="rounded-md border border-white/10 bg-[#161e1a] px-2 py-2 text-[10px] text-white"><option value="new">new</option><option value="contacted">contacted</option><option value="qualified">qualified</option><option value="closed">closed</option><option value="archived">archived</option></select></td><td className="whitespace-nowrap py-3 text-[10px] text-white/35">{dateLabel(lead.created_at)}</td></tr>)}</tbody></table></div>}
          </div>
        )}

        {view === 'projects' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-[#111714] p-4 text-xs leading-6 text-white/50">Your project records stay source-controlled in GitHub so that changes to case studies, images, technologies and public links remain reviewable. Use the edit links below to open each public case study; request changes through the portfolio repository.</div>
            <div className="grid gap-3 lg:grid-cols-2">{projects.map((project) => <article key={project.slug} className="flex min-w-0 gap-4 rounded-xl border border-white/10 bg-[#111714] p-3">
              <img src={project.previewImage} alt="" loading="lazy" className="h-24 w-32 shrink-0 rounded-lg bg-[#161e1a] object-cover" />
              <div className="min-w-0 flex-1"><p className="text-[9px] uppercase tracking-[.12em] text-[#35c97a]">{project.tag}</p><h3 className="mt-1 truncate text-sm font-semibold">{project.name}</h3><p className="mt-1 line-clamp-2 text-[10px] leading-5 text-white/40">{project.description}</p><div className="mt-3 flex gap-3"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] text-white/55 hover:text-white">Live site <ExternalLink size={11} /></a><a href={'/work/' + project.slug} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] text-[#35c97a]">Case study <ArrowUpRight size={11} /></a></div></div>
            </article>)}</div>
          </div>
        )}

        {view === 'agent' && (
          <div className="grid gap-4 xl:grid-cols-2">
            <article className="rounded-xl border border-white/10 bg-[#111714] p-5"><div className="flex items-center gap-2 text-[#35c97a]"><Bot size={17} /><span className="text-xs font-semibold uppercase tracking-[.13em]">Responses API</span></div><h2 className="mt-5 text-xl font-bold">Ahmed AI Assistant</h2><p className="mt-2 text-xs leading-6 text-white/45">The assistant answers from your portfolio data, can use web search for current public information, and can save a qualified inquiry after the visitor agrees.</p><div className="mt-5 space-y-3 text-xs"><div className="flex justify-between border-b border-white/5 pb-3"><span className="text-white/45">API key</span><b className={summary?.agentConfigured ? 'text-[#35c97a]' : 'text-[#e0a33e]'}>{summary?.agentConfigured ? 'Configured' : 'Missing'}</b></div><div className="flex justify-between border-b border-white/5 pb-3"><span className="text-white/45">Model</span><code className="text-white/55">{summary?.model ?? '—'}</code></div><div className="flex justify-between border-b border-white/5 pb-3"><span className="text-white/45">Web search</span><b className={summary?.webSearchEnabled ? 'text-[#35c97a]' : 'text-white/35'}>{summary?.webSearchEnabled ? 'Enabled' : 'Off by default'}</b></div><div className="flex justify-between"><span className="text-white/45">Lead capture</span><b className={summary?.databaseConfigured ? 'text-[#35c97a]' : 'text-[#e0a33e]'}>{summary?.databaseConfigured ? 'Ready' : 'Needs database'}</b></div></div><a href="https://github.com/AhmedMohy99/ahmed-mohy-portfolio/blob/main/docs/agent-and-admin-setup.md" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#35c97a]">Integration setup guide <ArrowUpRight size={13} /></a></article>
            <article className="rounded-xl border border-white/10 bg-[#111714] p-5"><h2 className="text-sm font-semibold">Agent operating rules</h2><ul className="mt-4 space-y-3 text-xs leading-6 text-white/50"><li>• Respond in the visitor’s language: English or Arabic.</li><li>• Use verified project, service and contact information only.</li><li>• Never invent testimonials, prices, availability or delivery promises.</li><li>• Ask permission before saving a visitor’s contact details.</li><li>• Confirm a saved inquiry only after the database tool succeeds.</li><li>• Offer direct WhatsApp or email contact when lead storage is not configured.</li></ul></article>
          </div>
        )}

        {view === 'settings' && (
          <div className="max-w-3xl space-y-4">
            <article className="rounded-xl border border-white/10 bg-[#111714] p-5"><h2 className="text-sm font-semibold">Integration checklist</h2><div className="mt-4 space-y-3 text-xs">
              {[
                ['OpenAI API key', Boolean(summary?.agentConfigured), 'OPENAI_API_KEY'],
                ['Supabase database', Boolean(summary?.databaseConfigured), 'SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY'],
                ['Admin credentials', true, 'ADMIN_EMAIL + ADMIN_PASSWORD + ADMIN_SESSION_SECRET'],
                ['Email notifications', false, 'RESEND_API_KEY + RESEND_FROM (optional)'],
              ].map(([label, done, vars]) => <div key={String(label)} className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3"><span className="text-white/70">{label}</span><span className="font-mono text-[10px] text-white/35">{vars}</span><b className={done ? 'text-[#35c97a]' : 'text-[#e0a33e]'}>{done ? 'Configured' : label === 'Email notifications' ? 'Optional' : 'Required'}</b></div>)}
            </div><a href="https://github.com/AhmedMohy99/ahmed-mohy-portfolio/blob/main/docs/agent-and-admin-setup.md" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs text-[#35c97a]">Read setup instructions <ArrowUpRight size={13} /></a></article>
            <article className="rounded-xl border border-white/10 bg-[#111714] p-5"><h2 className="text-sm font-semibold">Security notes</h2><p className="mt-2 text-xs leading-6 text-white/45">Admin access uses a signed HttpOnly session cookie. API secrets stay on the server. Add a Vercel Firewall or Cloudflare Access rule for the admin route as an additional perimeter control. Do not paste API keys into the website or chat.</p></article>
          </div>
        )}
      </section>
    </main>
  );
}
