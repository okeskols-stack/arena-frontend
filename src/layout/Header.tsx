import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Mail } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  title?: string;
  onMenuClick: () => void;
}

export function Header({ title = 'Arena', onMenuClick }: HeaderProps) {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 min-h-app-header pt-safe backdrop-blur-xl border-b transition-colors duration-standard',
        scrolled
          ? 'bg-[#0a0a0b]/95 border-[#ef4444]/25'
          : 'bg-[#0a0a0b]/85 border-[#2a2d31]'
      )}
    >
      <div className="flex items-center justify-between px-3 sm:px-5 h-app-header">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="rounded-full hover:bg-white/[0.08] transition-colors md:hidden touch-target flex items-center justify-center -ml-1"
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl overflow-hidden bg-[#3a1618] ring-1 ring-white/10 shrink-0">
              <img src="/logo.jpg" alt="" className="w-full h-full object-cover" />
            </div>
            <span className="text-[#f1f3f4] font-extrabold text-base sm:text-lg tracking-tight truncate">{title}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/messages')}
            aria-label="Messages"
            title="Messages"
            className="relative rounded-full hover:bg-white/[0.08] transition-colors text-[#c2c7cc] hover:text-white touch-target flex items-center justify-center"
          >
            <Mail className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/notifications')}
            aria-label="Notifications"
            title="Notifications"
            className="relative rounded-full hover:bg-white/[0.08] transition-colors text-[#c2c7cc] hover:text-white touch-target flex items-center justify-center"
          >
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
