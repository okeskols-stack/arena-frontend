import { useNavigate } from 'react-router-dom';
import { Bell, Mail, Search, Menu } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps { title?: string; onMenuClick: () => void; }

export function Header({ title = 'Arena', onMenuClick }: HeaderProps) {
  const navigate = useNavigate();
  return (
    <header className={cn('arena-shell-header sticky top-0 z-40 min-h-app-header pt-safe border-b')}>
      <div className="mx-auto flex h-app-header max-w-[1680px] items-center justify-between gap-3 px-4 sm:px-6 xl:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button type="button" onClick={onMenuClick} aria-label="Open navigation menu" className="arena-icon-button md:hidden border-0 bg-transparent">
            <Menu className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => navigate('/')} className="flex min-w-0 items-center gap-3 text-left">
            <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-[13px] bg-[#ef4444] shadow-[0_5px_22px_rgba(239,68,68,.24)]">
              <img src="/logo.jpg" alt="" className="h-full w-full object-cover" />
            </span>
            <span className="truncate text-[17px] font-black tracking-[-.045em] text-white sm:text-[19px]">{title}</span>
          </button>
        </div>
        <div className="hidden min-w-0 max-w-[430px] flex-1 px-8 lg:block">
          <button type="button" onClick={() => navigate('/explore')} className="flex h-11 w-full items-center gap-3 rounded-full border border-white/[.08] bg-white/[.045] px-4 text-sm text-[#929aa3] hover:border-white/[.16] hover:bg-white/[.07]">
            <Search className="h-4 w-4" /><span>Search teams, players, tipsters…</span><span className="ml-auto rounded-md border border-white/10 px-1.5 py-0.5 text-[10px]">⌘ K</span>
          </button>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" onClick={() => navigate('/messages')} aria-label="Messages" title="Messages" className="arena-icon-button"><Mail className="h-[18px] w-[18px]" /></button>
          <button type="button" onClick={() => navigate('/notifications')} aria-label="Notifications" title="Notifications" className="arena-icon-button relative">
            <Bell className="h-[18px] w-[18px]" /><span className="absolute right-[9px] top-[8px] h-1.5 w-1.5 rounded-full bg-[#ef4444] ring-2 ring-[#101215]" />
          </button>
        </div>
      </div>
    </header>
  );
}
