import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, FileCode2, FileText, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';

export default function SubmissionsPage() {
  const { userSubmissions } = useAuth();
  const [query, setQuery] = useState('');

  const filtered = userSubmissions.filter((sub) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      String(sub.taskId).includes(q) ||
      String(sub.classNumber).includes(q) ||
      (sub.fileName || '').toLowerCase().includes(q) ||
      (sub.notes || '').toLowerCase().includes(q)
    );
  });

  return (
    <DashboardShell title="My Submissions">
      <div className="space-y-6">

      <div className="rounded-2xl glass-panel p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">My Submissions</h1>
          <p className="text-sm text-stone-500 mt-1">
            Review every assignment you have uploaded across Classes 1–90.
          </p>
        </div>
        <div className="rounded-xl glass-subtle px-4 py-2 text-sm font-semibold text-emerald-700">
          {userSubmissions.length} Total Submitted
        </div>
      </div>

      <div className="rounded-2xl glass-panel p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none z-10 absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by class, task ID, file name, or notes..."
            className="w-full rounded-xl glass-input pl-10 pr-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl glass-panel p-12 text-center space-y-4">
          <FileText className="h-12 w-12 text-emerald-600 mx-auto opacity-80" />
          <h2 className="text-lg font-bold text-stone-900">
            {userSubmissions.length === 0
              ? 'No submissions yet'
              : 'No matching submissions found'}
          </h2>
          <p className="text-sm text-stone-500 max-w-md mx-auto">
            {userSubmissions.length === 0
              ? 'Head over to Tasks to pick your first coding assignment and submit your work.'
              : 'Try clearing your search filter to see all submitted assignments.'}
          </p>
          {userSubmissions.length === 0 && (
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              Browse Tasks
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((sub, idx) => (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              className="rounded-2xl glass-panel p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-stone-900">
                  Task #{sub.taskId} &middot; Class {sub.classNumber}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Submitted
                </span>
              </div>

              <div className="rounded-xl glass-subtle p-3.5 space-y-1.5 text-xs text-stone-700">
                <p className="flex items-center gap-2 font-semibold text-stone-900">
                  <FileCode2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span className="truncate">{sub.fileName}</span>
                </p>
                <p className="text-stone-500">
                  Size: {(sub.fileSize / 1024 / 1024).toFixed(2)} MB
                </p>
                <p className="flex items-center gap-1.5 text-stone-500">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(sub.submissionDate).toLocaleString()}
                </p>
              </div>

              {sub.notes && (
                <p className="text-xs text-stone-600 leading-relaxed">
                  <strong>Notes:</strong> {sub.notes}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      )}
      </div>
    </DashboardShell>
  );
}
