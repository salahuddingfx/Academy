import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Search,
  Shield,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  UserX,
} from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

const ROLE_OPTIONS = ['student', 'instructor', 'moderator', 'admin'];

const ROLE_BADGE_STYLES = {
  admin: 'bg-emerald-600 text-white',
  instructor: 'bg-emerald-500/15 text-emerald-800 border border-emerald-500/30',
  moderator: 'bg-stone-900/10 text-stone-800 border border-stone-300',
  student: 'bg-stone-200/70 text-stone-700',
};

export default function AdminDashboardPage() {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    role: 'instructor',
  });

  async function loadAdminData() {
    setLoading(true);
    try {
      const [statsRes, usersRes] = await Promise.all([
        api.getAdminStats(),
        api.getAdminUsers(),
      ]);
      if (statsRes?.ok) setStats(statsRes.stats);
      if (usersRes?.ok) setUsers(usersRes.users || []);
    } catch {
      const localUsers = JSON.parse(localStorage.getItem('users') || '[]').map((u) => ({
        ...u,
        role: u.role || 'student',
        isActive: u.isActive !== false,
      }));
      setUsers(localUsers);
      setStats({
        totalUsers: localUsers.length,
        students: localUsers.filter((u) => u.role === 'student').length,
        employees: localUsers.filter((u) => u.role !== 'student').length,
        submissions: JSON.parse(localStorage.getItem('taskSubmissions') || '[]').length,
        avgMarks: 90,
        openTickets: JSON.parse(localStorage.getItem('contactMessages') || '[]').length,
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAdminData();
  }, []);

  function flash(type, text) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  }

  async function handleCreateUser(e) {
    e.preventDefault();
    try {
      const res = await api.createAdminUser(form);
      if (res?.ok) {
        flash('success', `Created ${form.role} account for ${form.name}.`);
        setForm({ name: '', username: '', email: '', phone: '', password: '', role: 'instructor' });
        setShowCreate(false);
        loadAdminData();
      }
    } catch (err) {
      flash('error', err?.message || 'Could not create user.');
    }
  }

  async function handleRoleChange(userId, newRole) {
    try {
      const res = await api.updateAdminUser(userId, { role: newRole });
      if (res?.ok) {
        setUsers((prev) => prev.map((u) => (u.id === userId ? res.user : u)));
        flash('success', 'User role updated.');
      }
    } catch (err) {
      flash('error', err?.message || 'Could not update role.');
    }
  }

  async function handleToggleActive(user) {
    try {
      const res = await api.updateAdminUser(user.id, { isActive: !user.isActive });
      if (res?.ok) {
        setUsers((prev) => prev.map((u) => (u.id === user.id ? res.user : u)));
        flash('success', res.user.isActive ? 'Account activated.' : 'Account suspended.');
      }
    } catch (err) {
      flash('error', err?.message || 'Could not update status.');
    }
  }

  async function handleDeleteUser(user) {
    if (!window.confirm(`Remove ${user.name} (${user.email}) permanently?`)) return;
    try {
      const res = await api.deleteAdminUser(user.id);
      if (res?.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== user.id));
        flash('success', 'User removed.');
      }
    } catch (err) {
      flash('error', err?.message || 'Could not delete user.');
    }
  }

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;
      if (!q) return true;
      return (
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.username?.toLowerCase().includes(q)
      );
    });
  }, [users, roleFilter, search]);

  return (
    <DashboardShell title="Admin Control Panel">
      <div className="space-y-6">
        {notice && (
          <div
            className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium ${
              notice.type === 'success'
                ? 'border-emerald-200 bg-emerald-50/85 text-emerald-800'
                : 'border-red-200 bg-red-50/85 text-red-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{notice.text}</span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total Accounts', value: stats?.totalUsers ?? '—', sub: `${stats?.students ?? 0} students` },
            { label: 'Staff & Employees', value: stats?.employees ?? '—', sub: `${stats?.instructors ?? 0} instructors · ${stats?.moderators ?? 0} mods` },
            { label: 'Task Submissions', value: stats?.submissions ?? '—', sub: `Avg marks: ${stats?.avgMarks ?? 0}%` },
            { label: 'Open Support Tickets', value: stats?.openTickets ?? '—', sub: `${stats?.reviews ?? 0} total reviews` },
          ].map((card) => (
            <div key={card.label} className="rounded-2xl glass-panel p-5 space-y-1">
              <p className="text-xs font-medium text-stone-500">{card.label}</p>
              <p className="text-2xl font-extrabold text-stone-900">{card.value}</p>
              <p className="text-xs text-emerald-700 font-medium">{card.sub}</p>
            </div>
          ))}
        </div>

        {/* Header + Add Employee Button */}
        <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-stone-900">Users &amp; Employee Directory</h2>
                <p className="text-xs text-stone-500">
                  Manage students, instructors, moderators, and administrators.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowCreate((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              <span>{showCreate ? 'Close Form' : 'Add Employee / User'}</span>
            </button>
          </div>

          {showCreate && (
            <form
              onSubmit={handleCreateUser}
              className="rounded-2xl glass-subtle p-4 sm:p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 border border-emerald-500/20"
            >
              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="rounded-xl glass-input px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Username"
                value={form.username}
                onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
                className="rounded-xl glass-input px-3.5 py-2 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="rounded-xl glass-input px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Phone (optional)"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="rounded-xl glass-input px-3.5 py-2 text-sm"
              />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Temporary Password (6+ chars)"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                className="rounded-xl glass-input px-3.5 py-2 text-sm"
              />
              <div className="flex gap-2">
                <select
                  value={form.role}
                  onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                  className="flex-1 rounded-xl glass-input px-3 py-2 text-sm capitalize"
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  Create
                </button>
              </div>
            </form>
          )}

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {['all', ...ROLE_OPTIONS].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleFilter(r)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    roleFilter === r
                      ? 'bg-emerald-600 text-white'
                      : 'glass-subtle text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email..."
                className="w-full rounded-xl glass-input pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Users Table */}
          {loading ? (
            <p className="text-sm text-stone-500 py-8 text-center">Loading accounts...</p>
          ) : filteredUsers.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <Users className="h-8 w-8 text-stone-400 mx-auto" />
              <p className="text-sm text-stone-500">No matching users found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200/70 text-xs font-semibold text-stone-500">
                    <th className="py-3 pr-4">User</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/50">
                  {filteredUsers.map((u) => {
                    const isSelf = currentUser?.id === u.id;
                    return (
                      <tr key={u.id || u.email} className="hover:bg-white/40 transition-colors">
                        <td className="py-3 pr-4">
                          <p className="font-semibold text-stone-900">
                            {u.name} {isSelf && <span className="text-xs text-emerald-700">(You)</span>}
                          </p>
                          <p className="text-xs text-stone-500">
                            @{u.username} · {u.email}
                          </p>
                        </td>
                        <td className="py-3 pr-4">
                          <select
                            disabled={isSelf}
                            value={u.role || 'student'}
                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${
                              ROLE_BADGE_STYLES[u.role || 'student']
                            } disabled:opacity-70`}
                          >
                            {ROLE_OPTIONS.map((r) => (
                              <option key={r} value={r} className="text-stone-900 bg-white">
                                {r}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              u.isActive !== false
                                ? 'bg-emerald-500/15 text-emerald-700'
                                : 'bg-red-500/15 text-red-700'
                            }`}
                          >
                            {u.isActive !== false ? 'Active' : 'Suspended'}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => handleToggleActive(u)}
                              title={u.isActive !== false ? 'Suspend account' : 'Activate account'}
                              className="rounded-lg glass-subtle p-1.5 text-stone-600 hover:text-emerald-700 disabled:opacity-40 cursor-pointer"
                            >
                              {u.isActive !== false ? (
                                <UserX className="h-4 w-4" />
                              ) : (
                                <UserCheck className="h-4 w-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => handleDeleteUser(u)}
                              title="Delete user"
                              className="rounded-lg glass-subtle p-1.5 text-stone-600 hover:text-red-600 disabled:opacity-40 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
