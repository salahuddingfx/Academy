import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, FileText, Search } from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
import { api } from '../utils/api';

const STATUS_OPTIONS = ['Pending', 'Graded', 'Needs Revision'];

export default function StaffSubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState(null);

  async function loadSubmissions() {
    setLoading(true);
    try {
      const res = await api.getStaffSubmissions();
      if (res?.ok) {
        setSubmissions(res.submissions || []);
      }
    } catch {
      setSubmissions(JSON.parse(localStorage.getItem('taskSubmissions') || '[]'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSubmissions();
  }, []);

  function flash(type, text) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  }

  async function handleSaveGrade(e) {
    e.preventDefault();
    if (!editing) return;
    try {
      const res = await api.gradeSubmission(editing.id, {
        marks: Number(editing.marks),
        status: editing.status,
        feedback: editing.feedback,
      });
      if (res?.ok) {
        setSubmissions((prev) =>
          prev.map((s) => (s.id === editing.id ? res.submission : s))
        );
        setEditing(null);
        flash('success', 'Submission graded successfully.');
      }
    } catch (err) {
      flash('error', err?.message || 'Could not save grade.');
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return submissions.filter((s) => {
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.studentName?.toLowerCase().includes(q) ||
        s.studentEmail?.toLowerCase().includes(q) ||
        s.fileName?.toLowerCase().includes(q) ||
        `class ${s.classNumber}`.includes(q)
      );
    });
  }, [submissions, statusFilter, search]);

  return (
    <DashboardShell title="Submission Grading Queue">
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

        <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-stone-900">Student Submissions</h2>
                <p className="text-xs text-stone-500">
                  Review uploaded assignments, update marks, and leave instructor feedback.
                </p>
              </div>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student, class, file..."
                className="w-full rounded-xl glass-input pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['all', ...STATUS_OPTIONS].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-emerald-600 text-white'
                    : 'glass-subtle text-stone-600 hover:text-stone-900'
                }`}
              >
                {st === 'all' ? 'All Submissions' : st}
              </button>
            ))}
          </div>

          {editing && (
            <form
              onSubmit={handleSaveGrade}
              className="rounded-2xl glass-subtle p-4 sm:p-5 space-y-3 border border-emerald-500/30"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-stone-900">
                  Grading: {editing.studentName} — Class {editing.classNumber}
                </p>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="text-xs font-semibold text-stone-500 hover:text-stone-800 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">
                    Marks (0–100)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={editing.marks}
                    onChange={(e) => setEditing((p) => ({ ...p, marks: e.target.value }))}
                    className="w-full rounded-xl glass-input px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1">Status</label>
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing((p) => ({ ...p, status: e.target.value }))}
                    className="w-full rounded-xl glass-input px-3 py-2 text-sm"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  Instructor Feedback
                </label>
                <textarea
                  rows={2}
                  value={editing.feedback || ''}
                  onChange={(e) => setEditing((p) => ({ ...p, feedback: e.target.value }))}
                  placeholder="Write constructive feedback for the student..."
                  className="w-full rounded-xl glass-input px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Save Grade
              </button>
            </form>
          )}

          {loading ? (
            <p className="text-sm text-stone-500 py-8 text-center">Loading submissions...</p>
          ) : filtered.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <FileText className="h-8 w-8 text-stone-400 mx-auto" />
              <p className="text-sm text-stone-500">No submissions found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200/70 text-xs font-semibold text-stone-500">
                    <th className="py-3 pr-4">Student</th>
                    <th className="py-3 pr-4">Class / Task</th>
                    <th className="py-3 pr-4">File</th>
                    <th className="py-3 pr-4">Marks</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/50">
                  {filtered.map((s) => (
                    <tr key={s.id} className="hover:bg-white/40 transition-colors">
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-stone-900">{s.studentName}</p>
                        <p className="text-xs text-stone-500">{s.studentEmail}</p>
                      </td>
                      <td className="py-3 pr-4 text-stone-700">
                        Class {s.classNumber} · Task #{s.taskId}
                      </td>
                      <td className="py-3 pr-4 text-xs text-stone-600">
                        {s.fileName || '—'}
                      </td>
                      <td className="py-3 pr-4 font-bold text-emerald-700">{s.marks}/100</td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          {s.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              id: s.id,
                              studentName: s.studentName,
                              classNumber: s.classNumber,
                              marks: s.marks ?? 90,
                              status: s.status || 'Graded',
                              feedback: s.feedback || '',
                            })
                          }
                          className="rounded-xl glass-subtle px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                        >
                          Grade
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
