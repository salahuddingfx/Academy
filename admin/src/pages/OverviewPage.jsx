import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, MessageSquareWarning, Users } from 'lucide-react';
import AdminShell from '../components/AdminShell';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

export default function OverviewPage() {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState(null);
  const role = currentUser?.role || 'instructor';

  useEffect(() => {
    if (role === 'admin') {
      api.getStats().then((res) => res?.ok && setStats(res.stats)).catch(() => {});
    }
  }, [role]);

  return (
    <AdminShell title="Staff Overview">
      <div className="space-y-6">
        <div className="rounded-2xl glass-panel p-6 space-y-2">
          <h2 className="text-xl font-bold text-stone-900">
            Welcome back, {currentUser?.name}
          </h2>
          <p className="text-sm text-stone-600">
            You are signed in as <span className="font-semibold text-emerald-700 capitalize">{role}</span>.
            Use the quick actions below to manage your workspace.
          </p>
        </div>

        {role === 'admin' && stats && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Total Accounts', value: stats.totalUsers, sub: `${stats.students} students` },
              { label: 'Staff & Employees', value: stats.employees, sub: `${stats.instructors} instructors · ${stats.moderators} mods` },
              { label: 'Task Submissions', value: stats.submissions, sub: `Avg marks: ${stats.avgMarks}%` },
              { label: 'Open Support Tickets', value: stats.openTickets, sub: `${stats.reviews} reviews` },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl glass-panel p-5 space-y-1">
                <p className="text-xs font-medium text-stone-500">{card.label}</p>
                <p className="text-2xl font-extrabold text-stone-900">{card.value}</p>
                <p className="text-xs font-medium text-emerald-700">{card.sub}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {role === 'admin' && (
            <Link
              to="/users"
              className="rounded-2xl glass-panel p-5 space-y-2 hover:border-emerald-500/40 transition-colors"
            >
              <Users className="h-6 w-6 text-emerald-600" />
              <h3 className="font-bold text-stone-900">Users &amp; Employees</h3>
              <p className="text-xs text-stone-500">
                Create staff accounts, assign roles, suspend or remove users.
              </p>
            </Link>
          )}

          {(role === 'admin' || role === 'instructor') && (
            <Link
              to="/submissions"
              className="rounded-2xl glass-panel p-5 space-y-2 hover:border-emerald-500/40 transition-colors"
            >
              <ClipboardCheck className="h-6 w-6 text-emerald-600" />
              <h3 className="font-bold text-stone-900">Grade Submissions</h3>
              <p className="text-xs text-stone-500">
                Review student assignments, update marks, and add feedback.
              </p>
            </Link>
          )}

          {(role === 'admin' || role === 'moderator') && (
            <Link
              to="/moderation"
              className="rounded-2xl glass-panel p-5 space-y-2 hover:border-emerald-500/40 transition-colors"
            >
              <MessageSquareWarning className="h-6 w-6 text-emerald-600" />
              <h3 className="font-bold text-stone-900">Moderation &amp; Tickets</h3>
              <p className="text-xs text-stone-500">
                Resolve contact inquiries and moderate student reviews.
              </p>
            </Link>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
