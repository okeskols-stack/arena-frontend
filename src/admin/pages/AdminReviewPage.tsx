import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Users, ClipboardCheck, Flag, CheckCircle2, Clock3, X, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

type QueueKind = 'users' | 'verification' | 'reports';
type QueueItem = {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  status: 'Active' | 'Pending' | 'Under review' | 'Resolved';
  detail: string;
};

const previewData: Record<QueueKind, QueueItem[]> = {
  users: [
    { id: 'u-101', title: 'John Smith', subtitle: '@johnsmith', meta: 'Joined 2 days ago · Member', status: 'Active', detail: 'Profile overview, recent activity and account status preview.' },
    { id: 'u-102', title: 'Sarah Kicks', subtitle: '@sarahkicks', meta: 'Joined 1 week ago · Member', status: 'Active', detail: 'Profile overview, recent activity and account status preview.' },
    { id: 'u-103', title: 'GoldTips', subtitle: '@goldtips', meta: 'Joined 3 weeks ago · Tipster', status: 'Pending', detail: 'Tipster profile awaiting review in this local preview.' },
  ],
  verification: [
    { id: 'v-201', title: 'John Smith', subtitle: 'Tipster application', meta: 'Submitted 2 hours ago · Football', status: 'Pending', detail: 'Application summary, experience and submitted profile details preview.' },
    { id: 'v-202', title: 'Courtside Pro', subtitle: 'Tipster application', meta: 'Submitted yesterday · Basketball', status: 'Under review', detail: 'Application summary, experience and submitted profile details preview.' },
    { id: 'v-203', title: 'UCL King', subtitle: 'Profile verification', meta: 'Submitted 2 days ago · Football', status: 'Pending', detail: 'Verification summary and profile information preview.' },
  ],
  reports: [
    { id: 'r-301', title: 'Reported prediction post', subtitle: 'Content report · #Football', meta: 'Reported 35 minutes ago', status: 'Pending', detail: 'Report reason, reported content and reporter context preview.' },
    { id: 'r-302', title: 'Community comment', subtitle: 'Conduct report · #ArenaFans', meta: 'Reported 4 hours ago', status: 'Under review', detail: 'Report reason, reported comment and reporter context preview.' },
    { id: 'r-303', title: 'Impersonation concern', subtitle: 'Account report · @sportsdaily', meta: 'Reported yesterday', status: 'Resolved', detail: 'Report summary and resolution notes preview.' },
  ],
};

const config: Record<QueueKind, { title: string; description: string; icon: typeof Users; action: string }> = {
  users: { title: 'User management', description: 'Review account profiles and their current status.', icon: Users, action: 'View profile' },
  verification: { title: 'Tipster verification', description: 'Review sample applications and profile information.', icon: ClipboardCheck, action: 'Review application' },
  reports: { title: 'Content reports', description: 'Review sample reports and their moderation status.', icon: Flag, action: 'Review report' },
};

export default function AdminReviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const kind: QueueKind = location.pathname.includes('/verification') ? 'verification' : location.pathname.includes('/reports') ? 'reports' : 'users';
  const page = config[kind];
  const Icon = page.icon;
  const [items, setItems] = useState<QueueItem[]>(previewData[kind]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<QueueItem | null>(null);
  const [filter, setFilter] = useState<'All' | QueueItem['status']>('All');

  useEffect(() => {
    setItems(previewData[kind]);
    setSelected(null);
    setQuery('');
    setFilter('All');
  }, [kind]);

  const visibleItems = useMemo(() => items.filter(item => {
    const matchesQuery = !query || `${item.title} ${item.subtitle} ${item.meta}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === 'All' || item.status === filter);
  }), [items, query, filter]);

  const updateStatus = (id: string, status: QueueItem['status']) => {
    setItems(current => current.map(item => item.id === id ? { ...item, status } : item));
    setSelected(current => current?.id === id ? { ...current, status } : current);
  };

  return (
    <div className="min-h-full bg-[#0a0a0b] text-white">
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-[#2a2d31] bg-[#0a0a0b]/95 px-4 pb-4 pt-5 backdrop-blur-xl">
        <button type="button" onClick={() => navigate('/admin')} aria-label="Back to admin dashboard" className="flex min-h-touch min-w-touch items-center justify-center rounded-full text-white hover:bg-white/10">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ef4444]/10 text-[#ef4444]"><Icon className="h-5 w-5" /></div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#ef4444]">Arena administration</p><h1 className="mt-0.5 text-lg font-extrabold tracking-tight">{page.title}</h1>
          <p className="text-xs text-[#8b9196]">Review and moderation workspace</p>
        </div>
        <span className="rounded-full border border-[#2a2d31] bg-[#141517] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#8b9196]">Preview</span>
      </header>

      <div className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        <div>
          <p className="text-sm text-[#8b9196]">{page.description}</p>
          <p className="mt-1 text-xs text-[#8b9196]">All records and review actions on this screen are local sample state. Nothing is submitted or changed outside this preview.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex min-h-touch flex-1 items-center gap-2 rounded-xl border border-[#2a2d31] bg-[#141517] px-3">
            <Search className="h-4 w-4 text-[#8b9196]" />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search records" className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#8b9196]" />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['All', 'Pending', 'Under review', 'Active', 'Resolved'] as const).map(option => (
              <button key={option} type="button" onClick={() => setFilter(option)} aria-pressed={filter === option} className={cn('min-h-touch shrink-0 rounded-full border px-3 text-xs font-semibold transition-colors', filter === option ? 'border-[#ef4444]/50 bg-[#3a1618] text-[#ef4444]' : 'border-[#2a2d31] bg-[#141517] text-[#8b9196] hover:text-white')}>
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)]">
          <section className="overflow-hidden rounded-2xl border border-[#2a2d31] bg-[#141517] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#2a2d31] px-4 py-3">
              <h2 className="text-sm font-bold">Records</h2>
              <span className="text-xs text-[#8b9196]">{visibleItems.length} shown</span>
            </div>
            {visibleItems.length === 0 ? (
              <div className="px-4 py-12 text-center text-sm text-[#8b9196]">No records match this filter.</div>
            ) : visibleItems.map(item => (
              <button key={item.id} type="button" onClick={() => setSelected(item)} className={cn('flex min-h-[76px] w-full items-center gap-3 border-b border-[#2a2d31] px-4 py-3 text-left transition-colors last:border-0 hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#ef4444]', selected?.id === item.id && 'bg-white/[0.04]')}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1c1e21] text-[#8b9196]"><Icon className="h-4 w-4" /></div>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-white">{item.title}</span>
                  <span className="block truncate text-xs text-[#8b9196]">{item.subtitle} · {item.meta}</span>
                </span>
                <span className={cn('shrink-0 rounded-full px-2 py-1 text-[10px] font-bold', item.status === 'Pending' ? 'bg-amber-500/10 text-amber-300' : item.status === 'Resolved' || item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-blue-500/10 text-blue-300')}>{item.status}</span>
              </button>
            ))}
          </section>

          <aside className="rounded-2xl border border-[#2a2d31] bg-[#141517] p-4">
            {selected ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#8b9196]">Selected record</p><h2 className="mt-1 text-base font-black">{selected.title}</h2><p className="mt-1 text-xs text-[#8b9196]">{selected.subtitle}</p></div>
                  <button type="button" onClick={() => setSelected(null)} aria-label="Close details" className="rounded-full p-2 text-[#8b9196] hover:bg-white/10 hover:text-white"><X className="h-4 w-4" /></button>
                </div>
                <div className="rounded-xl border border-[#2a2d31] bg-[#0a0a0b] p-3"><p className="text-xs leading-relaxed text-[#c5c9cc]">{selected.detail}</p><p className="mt-2 text-[10px] text-[#8b9196]">{selected.meta}</p></div>
                <div className="flex items-center gap-2 text-xs text-[#8b9196]"><Clock3 className="h-4 w-4" /> Current status: {selected.status}</div>
                {kind !== 'users' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => updateStatus(selected.id, 'Resolved')} className="flex min-h-touch items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-500"><CheckCircle2 className="h-4 w-4" /> Mark resolved</button>
                    <button type="button" onClick={() => updateStatus(selected.id, 'Under review')} className="min-h-touch rounded-xl border border-[#2a2d31] px-3 text-xs font-bold text-white hover:bg-white/5">Keep open</button>
                  </div>
                )}
                {kind === 'users' && <div className="flex items-center gap-2 rounded-xl border border-[#2a2d31] p-3 text-xs text-[#8b9196]"><ShieldCheck className="h-4 w-4" /> Account actions are not available in this UI preview.</div>}
              </div>
            ) : (
              <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                <Icon className="mb-3 h-8 w-8 text-[#8b9196]" />
                <p className="text-sm font-bold">Select a record</p>
                <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-[#8b9196]">{page.action} to inspect its preview details.</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
