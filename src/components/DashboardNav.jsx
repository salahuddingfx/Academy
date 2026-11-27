import { NavLink } from 'react-router-dom';
import { BarChart3, FileText, LayoutDashboard, ListChecks, UserCog } from 'lucide-react';

const DASHBOARD_LINKS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Submissions', to: '/dashboard/submissions', icon: FileText },
  { label: 'My Progress', to: '/dashboard/progress', icon: BarChart3 },
  { label: 'Edit Profile', to: '/dashboard/profile', icon: UserCog },
  { label: 'All Tasks', to: '/tasks', icon: ListChecks },
];

export default function DashboardNav() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl glass-panel p-2">
      {DASHBOARD_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-white/75 hover:text-stone-900'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
}
