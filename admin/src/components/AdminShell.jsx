import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareWarning,
  Moon,
  Shield,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, roles: ['admin', 'instructor', 'moderator'], end: true },
  { label: 'Users & Staff', to: '/users', icon: Users, roles: ['admin'] },
  { label: 'Grade Submissions', to: '/submissions', icon: ClipboardCheck, roles: ['admin', 'instructor'] },
  { label: 'Moderation & Tickets', to: '/moderation', icon: MessageSquareWarning, roles: ['admin', 'moderator'] },
];

const ROLE_LABELS = {
  admin: 'Administrator',
  instructor: 'Instructor',
  moderator: 'Moderator',
};

export default function AdminShell({ title, children }) {
  const { currentUser, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('wda-admin-theme') === 'dark');
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('wda-admin-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const role = currentUser?.role || 'instructor';
  const links = NAV_ITEMS.filter((item) => item.roles.includes(role));

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-600 text-white shadow-sm'
        : 'text-stone-600 hover:bg-white/75 hover:text-stone-900'
    }`;

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-900 leading-tight">WDA Admin</p>
              <p className="text-[11px] text-emerald-700 font-medium">Staff &amp; Control</p>
            </div>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => isMobile && setMobileOpen(false)}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-500/10 transition-colors cursor-pointer"
      >
        <LogOut className="h-4 w-4" />
        <span>Sign Out</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen p-2 sm:p-4">
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 rounded-r-3xl glass-panel">
            <SidebarContent isMobile />
          </aside>
        </div>
      )}

      <div className="mx-auto max-w-[1440px] rounded-3xl glass-panel flex min-h-[calc(100vh-2rem)] overflow-hidden">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-stone-200/60">
          <SidebarContent />
        </aside>

        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/60 pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-xl glass-subtle p-2 text-stone-700 cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold text-stone-900">{title}</h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsDark((d) => !d)}
                aria-label="Toggle theme"
                className="rounded-xl glass-subtle p-2 text-stone-600 hover:text-emerald-700 cursor-pointer"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <div className="rounded-full glass-subtle px-3.5 py-1.5 text-left">
                <p className="text-xs font-bold text-stone-900 leading-tight">
                  {currentUser?.name}
                </p>
                <p className="text-[10px] text-emerald-700 font-semibold">
                  {ROLE_LABELS[role] || role}
                </p>
              </div>
            </div>
          </header>

          {children}
        </div>
      </div>
    </div>
  );
}
