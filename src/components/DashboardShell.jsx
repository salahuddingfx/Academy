import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import * as Avatar from '@radix-ui/react-avatar';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Code2,
  FileText,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  MessageSquareWarning,
  PanelLeftClose,
  PanelLeftOpen,
  Shield,
  Sparkles,
  Star,
  Trophy,
  User,
  UserCog,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import StarWarsSwitch from './ui/star-wars-toggle-switch';

const NAV_PRIMARY = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Submissions', to: '/dashboard/submissions', icon: FileText },
];

const NAV_LEARNING = [
  { label: 'All Tasks', to: '/tasks', icon: ListChecks },
  { label: 'Class Lessons', to: '/dashboard/lessons', icon: GraduationCap },
  { label: 'Domain Quizzes', to: '/dashboard/quizzes', icon: Sparkles },
  { label: 'My Progress', to: '/dashboard/progress', icon: BarChart3 },
  { label: 'Leaderboard', to: '/dashboard/leaderboard', icon: Trophy },
  { label: 'Technologies', to: '/dashboard/technologies', icon: BookOpen },
  { label: 'Reviews', to: '/dashboard/reviews', icon: Star },
];

const NAV_ACCOUNT = [
  { label: 'Edit Profile', to: '/dashboard/profile', icon: UserCog },
  { label: 'Help Center', to: '/contact', icon: HelpCircle },
];

const NAV_STAFF = [
  { label: 'Admin Panel', to: '/admin', icon: Shield, roles: ['admin'] },
  {
    label: 'Grade Submissions',
    to: '/staff/submissions',
    icon: ClipboardCheck,
    roles: ['admin', 'instructor'],
  },
  {
    label: 'Moderation & Tickets',
    to: '/staff/moderation',
    icon: MessageSquareWarning,
    roles: ['admin', 'moderator'],
  },
];

const ROLE_LABELS = {
  admin: 'Administrator',
  instructor: 'Instructor',
  moderator: 'Moderator',
  student: 'Student Member',
};

export default function DashboardShell({ title, children }) {
  const { currentUser, logout } = useAuth();
  const { isDark, setIsDark } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    setMobileOpen(false);
    logout();
    navigate('/');
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      collapsed ? 'lg:justify-center lg:px-2.5' : ''
    } ${
      isActive
        ? 'bg-emerald-600 text-white shadow-sm'
        : 'text-stone-600 hover:bg-white/75 hover:text-stone-900'
    }`;

  const userRole = currentUser?.role || 'student';
  const staffLinks = NAV_STAFF.filter((item) => item.roles.includes(userRole));

  const renderNavSections = (isMobile = false) => (
    <>
      {staffLinks.length > 0 && (
        <>
          <nav className="space-y-1">
            {staffLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  title={!isMobile && collapsed ? item.label : undefined}
                  onClick={() => isMobile && setMobileOpen(false)}
                  className={linkClass}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className={!isMobile && collapsed ? 'lg:hidden' : ''}>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
          <div className="h-px bg-stone-200/70" />
        </>
      )}

      <nav className="space-y-1">
        {NAV_PRIMARY.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={!isMobile && collapsed ? item.label : undefined}
              onClick={() => isMobile && setMobileOpen(false)}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className={!isMobile && collapsed ? 'lg:hidden' : ''}>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="h-px bg-stone-200/70" />

      <nav className="space-y-1">
        {NAV_LEARNING.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              title={!isMobile && collapsed ? item.label : undefined}
              onClick={() => isMobile && setMobileOpen(false)}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className={!isMobile && collapsed ? 'lg:hidden' : ''}>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );

  const renderAccountSection = (isMobile = false) => (
    <div className="space-y-2 border-t border-stone-200/70 pt-4">
      <nav className="space-y-1">
        {NAV_ACCOUNT.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              title={!isMobile && collapsed ? item.label : undefined}
              onClick={() => isMobile && setMobileOpen(false)}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className={!isMobile && collapsed ? 'lg:hidden' : ''}>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        title={!isMobile && collapsed ? 'Logout' : undefined}
        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50/80 transition-colors cursor-pointer ${
          !isMobile && collapsed ? 'lg:justify-center lg:px-2.5' : ''
        }`}
      >
        <LogOut className="h-4 w-4 shrink-0" />
        <span className={!isMobile && collapsed ? 'lg:hidden' : ''}>Logout</span>
      </button>
    </div>
  );

  return (
    <div className="py-3">
      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full glass-panel border-r border-stone-200/70 p-5 flex flex-col justify-between gap-6 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between px-1">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                    <Code2 className="h-5 w-5" />
                  </span>
                  <span className="text-base font-bold text-stone-900">Academic</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close sidebar"
                  className="rounded-lg glass-subtle p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderNavSections(true)}
            </div>
            {renderAccountSection(true)}
          </aside>
        </div>
      )}

      <div className="rounded-3xl glass-panel overflow-x-clip flex flex-col lg:flex-row min-h-[calc(100vh-2rem)]">
        {/* Desktop Sticky Independent Sidebar */}
        <aside
          className={`hidden lg:flex lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:self-start shrink-0 border-r border-stone-200/70 bg-white/40 p-5 flex-col justify-between gap-6 overflow-y-auto transition-all duration-300 ${
            collapsed ? 'lg:w-20 lg:px-3' : 'lg:w-64'
          }`}
        >
          <div className="space-y-6">
            {/* Sidebar Brand */}
            <div className={`flex items-center px-1 ${collapsed ? 'justify-center' : 'justify-between'}`}>
              <Link to="/" className="flex items-center gap-2.5" title="Web Dev Academy">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                  <Code2 className="h-5 w-5" />
                </span>
                <span className={`text-base font-bold text-stone-900 ${collapsed ? 'lg:hidden' : ''}`}>
                  Academic
                </span>
              </Link>
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  title="Collapse sidebar"
                  aria-label="Collapse sidebar"
                  className="rounded-lg glass-subtle p-1.5 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  <PanelLeftClose className="h-4 w-4" />
                </button>
              )}
            </div>

            {collapsed && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setCollapsed(false)}
                  title="Expand sidebar"
                  aria-label="Expand sidebar"
                  className="rounded-lg glass-subtle p-1.5 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  <PanelLeftOpen className="h-4 w-4" />
                </button>
              </div>
            )}

            {renderNavSections(false)}
          </div>

          {renderAccountSection(false)}
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/60 pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden rounded-xl glass-subtle p-2 text-stone-700 hover:text-stone-900 cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold text-stone-900">{title}</h1>
            </div>

            <div className="flex items-center gap-3">
              <StarWarsSwitch checked={isDark} onChange={setIsDark} size="5.5px" />
              <Link
                to="/dashboard/profile"
                className="flex items-center gap-2.5 rounded-full glass-subtle pl-1.5 pr-3.5 py-1 hover:bg-white/80 transition-colors"
              >
                <Avatar.Root className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-600 bg-white">
                  <Avatar.Image
                    src={currentUser?.profileImage || ''}
                    alt={currentUser?.name || 'Student'}
                    className="h-full w-full object-cover"
                  />
                  <Avatar.Fallback className="text-emerald-700">
                    <User className="h-4 w-4" />
                  </Avatar.Fallback>
                </Avatar.Root>
                <div className="text-left">
                  <p className="text-xs font-bold text-stone-900 leading-tight">
                    {currentUser?.name}
                  </p>
                  <p className="text-[10px] text-stone-500">
                    {ROLE_LABELS[userRole] || 'Student Member'}
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
