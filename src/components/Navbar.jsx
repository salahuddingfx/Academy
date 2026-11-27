import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import * as Avatar from '@radix-ui/react-avatar';
import {
  BarChart3,
  ChevronDown,
  Code2,
  FileText,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  UserCog,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { getTotalTasksCount } from '../data/tasksData';
import { SlideTabs } from './ui/slide-tabs';
import StarWarsSwitch from './ui/star-wars-toggle-switch';

export default function Navbar() {
  const { currentUser, userSubmissions, logout } = useAuth();
  const { isDark, setIsDark } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const totalTasks = getTotalTasksCount();
  const progressPct =
    totalTasks > 0 ? Math.min(100, Math.round((userSubmissions.length / totalTasks) * 100)) : 0;

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setDropdownOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  function handleLogout(e) {
    e.preventDefault();
    logout();
    setMenuOpen(false);
    setDropdownOpen(false);
    navigate('/');
  }

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Team', to: '/team' },
    { label: 'Tech', to: '/technologies' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Contact', to: '/contact' },
  ];

  const mobileLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-600 text-white'
        : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
    }`;

  const dropdownItems = [
    { label: 'Dashboard Overview', to: '/dashboard', icon: LayoutDashboard },
    { label: 'My Submissions', to: '/dashboard/submissions', icon: FileText },
    { label: `My Progress (${progressPct}%)`, to: '/dashboard/progress', icon: BarChart3 },
    { label: 'Edit Profile', to: '/dashboard/profile', icon: UserCog },
    { label: 'All Tasks', to: '/tasks', icon: ListChecks },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/65 backdrop-blur-xl ring-1 ring-stone-900/5">
      <div className="flex w-full items-center justify-between gap-4 px-3 py-2.5 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5 text-stone-900 hover:opacity-90 transition-opacity"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Code2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight leading-none text-stone-900">
              Web Dev Academy
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-stone-500">
              <ShieldCheck className="h-3 w-3 text-emerald-600" />
              Learning Portal
            </span>
          </div>
        </Link>

        {/* Desktop SlideTabs Navigation */}
        <nav className="hidden md:flex items-center justify-center">
          <SlideTabs items={navItems} />
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex shrink-0 items-center gap-3">
          <StarWarsSwitch checked={isDark} onChange={setIsDark} size="6px" />
          {currentUser ? (
            <div className="relative" ref={dropdownRef}>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 rounded-full glass-subtle pl-1.5 pr-3.5 py-1.5 text-left hover:bg-white/85 transition-colors cursor-pointer"
              >
                <Avatar.Root className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-600 bg-white/90">
                  <Avatar.Image
                    src={currentUser.profileImage || ''}
                    alt={currentUser.name}
                    className="h-full w-full object-cover"
                  />
                  <Avatar.Fallback className="text-emerald-700">
                    <User className="h-4 w-4" />
                  </Avatar.Fallback>
                </Avatar.Root>

                <div className="min-w-[84px] max-w-[140px]">
                  <p className="truncate text-xs font-bold leading-tight text-stone-900">
                    {currentUser.name}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <div className="h-1.5 w-12 overflow-hidden rounded-full bg-stone-200/80">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-700">
                      {progressPct}%
                    </span>
                  </div>
                </div>

                <ChevronDown
                  className={`h-4 w-4 text-stone-500 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="absolute right-0 mt-2.5 w-64 origin-top-right rounded-2xl glass-panel p-2 shadow-2xl"
                  >
                    <div className="rounded-xl glass-subtle px-3 py-2.5 mb-1.5">
                      <p className="truncate text-xs font-bold text-stone-900">
                        {currentUser.name}
                      </p>
                      <p className="truncate text-[11px] text-stone-500">
                        @{currentUser.username} &middot; {progressPct}% Complete
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      {dropdownItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            role="menuitem"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-emerald-600/10 hover:text-emerald-700 transition-colors"
                          >
                            <Icon className="h-4 w-4 text-emerald-600" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="my-1.5 h-px bg-stone-200/70" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50/80 transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full glass-subtle px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-white/85 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2.5">
          <StarWarsSwitch checked={isDark} onChange={setIsDark} size="5px" />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="rounded-xl glass-subtle p-2 text-stone-700 hover:bg-white/80 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/60 bg-white/75 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {currentUser && (
                <div className="mb-2 flex items-center gap-3 rounded-xl glass-subtle px-3 py-2.5">
                  <Avatar.Root className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-600 bg-white/90">
                    <Avatar.Image
                      src={currentUser.profileImage || ''}
                      alt={currentUser.name}
                      className="h-full w-full object-cover"
                    />
                    <Avatar.Fallback className="text-emerald-700">
                      <User className="h-4 w-4" />
                    </Avatar.Fallback>
                  </Avatar.Root>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-stone-900">{currentUser.name}</p>
                    <p className="text-xs text-emerald-700 font-semibold">
                      Progress: {progressPct}%
                    </p>
                  </div>
                </div>
              )}

              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={mobileLinkClass}
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              ))}
              {currentUser ? (
                <>
                  <NavLink to="/dashboard" className={mobileLinkClass} onClick={closeMenu}>
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/dashboard/submissions"
                    className={mobileLinkClass}
                    onClick={closeMenu}
                  >
                    My Submissions
                  </NavLink>
                  <NavLink to="/dashboard/progress" className={mobileLinkClass} onClick={closeMenu}>
                    My Progress ({progressPct}%)
                  </NavLink>
                  <NavLink to="/dashboard/profile" className={mobileLinkClass} onClick={closeMenu}>
                    Edit Profile
                  </NavLink>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex items-center gap-2 rounded-xl px-3.5 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50/80 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={mobileLinkClass} onClick={closeMenu}>
                    Login
                  </NavLink>
                  <NavLink to="/signup" className={mobileLinkClass} onClick={closeMenu}>
                    Sign Up
                  </NavLink>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
