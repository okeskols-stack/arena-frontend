import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect } from 'react';
import {
  Home,
  Search,
  Zap,
  MessageCircle,
  Newspaper,
  Bell,
  Users,
  Trophy,
  Target,
  User,
  Wallet,
  Settings,
  Bookmark,
  X,
  Video,
  Plus,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import type { UserRole, AppUser } from '../core/types';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: number;
  isLive?: boolean;
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  userRole: UserRole;
  appUser: AppUser;
}

const userNavItems: NavItem[] = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Newspaper, label: 'Social', path: '/feed' },
  { icon: Search, label: 'Explore', path: '/explore' },
  { icon: Zap, label: 'Live', path: '/live', isLive: true },
  { icon: Target, label: 'Predictions', path: '/predictions' },
  { icon: Video, label: 'Videos', path: '/videos' },
  { icon: Users, label: 'Communities', path: '/communities' },
  { icon: MessageCircle, label: 'Messages', path: '/messages' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Wallet, label: 'Wallet', path: '/wallet' },
  { icon: Bookmark, label: 'Bookmarks', path: '/bookmarks' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const tipsterNavItems: NavItem[] = [
  ...userNavItems.filter(item => item.label !== 'Settings'),
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: Trophy, label: 'Dashboard', path: '/dashboard' },
];

const adminNavItems: NavItem[] = [
  { icon: Home, label: 'Dashboard', path: '/admin' },
  { icon: Users, label: 'Users', path: '/admin/users' },
  { icon: Trophy, label: 'Tipster Review', path: '/admin/verification' },
  { icon: Target, label: 'Reports', path: '/admin/reports' },
  { icon: Settings, label: 'Pricing', path: '/admin/pricing' },
];

function getInitials(name: string) {
  return name
    .split(' ')
    .map(part => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function Sidebar({ open, onClose, userRole, appUser }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = userRole === 'admin' ? adminNavItems : userRole === 'tipster' ? tipsterNavItems : userNavItems;
  const isOpen = open;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;
    const isActive = item.path === '/'
      ? location.pathname === '/'
      : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);

    return (
      <button
        type="button"
        key={item.path}
        onClick={() => {
          navigate(item.path);
          onClose();
        }}
        aria-label={item.label}
        title={item.label}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'w-full flex items-center gap-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl text-sm font-semibold transition-colors duration-fast text-left relative min-h-touch',
          'md:max-lg:justify-center md:max-lg:px-1',
          isActive
            ? 'bg-[#3a1618] text-[#ef4444]'
            : 'text-[#c2c7cc] hover:bg-white/[0.06] hover:text-white'
        )}
      >
        <Icon className={cn('w-5 h-5 shrink-0', isActive && 'text-[#ef4444]')} />
        <span className="flex-1 md:max-lg:hidden">{item.label}</span>
        {item.badge ? (
          <span className="text-[10px] bg-[#ef4444] text-white font-bold rounded-full px-2 py-0.5 md:max-lg:absolute md:max-lg:top-1 md:max-lg:right-1 md:max-lg:px-1">
            <span className="md:max-lg:hidden">{item.badge > 9 ? '9+' : item.badge}</span>
            <span className="hidden md:max-lg:inline">{item.badge > 9 ? '9+' : item.badge}</span>
          </span>
        ) : null}
        {item.isLive && (
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse md:max-lg:absolute md:max-lg:top-1 md:max-lg:right-1" />
        )}
      </button>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          'fixed top-app-header bottom-0 left-0 z-50 w-[min(18rem,88vw)] bg-[#111214] border-r border-[#2a2d31] p-3 sm:p-4 transition-transform duration-standard ease-standard overflow-y-auto scrollbar-none pb-safe md:relative md:w-full md:inset-auto md:top-auto md:bottom-auto md:z-auto md:border-0 md:p-2 lg:p-4 md:flex md:flex-col md:translate-x-0 md:h-full md:bg-transparent',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          <div>
            <div className="flex items-center justify-between mb-4 md:hidden">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#ef4444] flex items-center justify-center text-white font-black shrink-0 text-sm">
                  {getInitials(appUser.name || 'A')}
                </div>
                <div className="min-w-0">
                  <span className="text-white font-bold block truncate">{appUser.name || 'Arena'}</span>
                  <span className="text-[11px] text-[#8b9196] block truncate">{appUser.handle || '@arena'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors shrink-0 touch-target flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mb-5">
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#8b9196] uppercase px-4 mb-2 md:max-lg:hidden">Navigation</p>
              <nav aria-label="Primary navigation" className="space-y-1">
                {navItems.slice(0, 5).map(renderNavItem)}
              </nav>
            </div>

            <div className="border-t border-[#2a2d31] pt-4 relative">
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#8b9196] uppercase px-4 mb-2 md:max-lg:hidden">More</p>
              <nav aria-label="More navigation" className="space-y-1">
                {navItems.slice(5).map(renderNavItem)}
              </nav>
            </div>
          </div>

          <div className="mt-3 px-1 lg:px-2">
            <button
              type="button"
              aria-label="Create post"
              title="Create post"
              onClick={() => {
                if (location.pathname !== '/') navigate('/');
                window.setTimeout(() => window.dispatchEvent(new CustomEvent('openPostModal')), 100);
                onClose();
              }}
              className="w-full min-h-touch py-2.5 bg-[#ef4444] hover:bg-[#dc2626] text-white font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5 shrink-0" />
              <span className="md:max-lg:hidden">Create post</span>
            </button>
          </div>

          <div className="shrink-0 border-t border-[#2a2d31] pt-3 mt-auto hidden md:block">
            <button
              type="button"
              onClick={() => navigate('/profile')}
              aria-label="Open profile"
              title={appUser.name || 'Profile'}
              className="w-full flex items-center gap-3 px-2 lg:px-3 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors md:max-lg:justify-center"
            >
              <div className="w-9 h-9 rounded-full bg-[#3a1618] text-[#ef4444] flex items-center justify-center font-bold flex-shrink-0">
                {getInitials(appUser.name || 'A')}
              </div>
              <div className="min-w-0 flex-1 text-left md:max-lg:hidden">
                <p className="text-sm font-bold text-white truncate">{appUser.name || 'Arena User'}</p>
                <p className="text-xs text-[#8b9196] truncate">{appUser.handle || '@arena'}</p>
              </div>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
