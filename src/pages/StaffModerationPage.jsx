import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageSquareWarning, Star, Trash2 } from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
import { api } from '../utils/api';

const TICKET_STATUSES = ['new', 'in_progress', 'resolved'];

export default function StaffModerationPage() {
  const [tab, setTab] = useState('contacts');
  const [contacts, setContacts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  async function loadAll() {
    setLoading(true);
    try {
      const [cRes, rRes] = await Promise.all([
        api.getStaffContacts(),
        api.getReviews(),
      ]);
      if (cRes?.ok) setContacts(cRes.contacts || []);
      if (rRes?.ok) setReviews(rRes.reviews || []);
    } catch {
      setContacts(JSON.parse(localStorage.getItem('contactMessages') || '[]'));
      setReviews(JSON.parse(localStorage.getItem('academyReviews') || '[]'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function flash(type, text) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 3500);
  }

  async function handleStatusChange(id, status) {
    try {
      const res = await api.updateContactStatus(id, status);
      if (res?.ok) {
        setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
        flash('success', `Ticket marked as ${status.replace('_', ' ')}.`);
      }
    } catch (err) {
      flash('error', err?.message || 'Could not update ticket.');
    }
  }

  async function handleDeleteReview(id) {
    if (!window.confirm('Delete this review permanently?')) return;
    try {
      const res = await api.moderateDeleteReview(id);
      if (res?.ok) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
        flash('success', 'Review removed.');
      }
    } catch (err) {
      flash('error', err?.message || 'Could not delete review.');
    }
  }

  return (
    <DashboardShell title="Moderation & Support Desk">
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

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('contacts')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              tab === 'contacts'
                ? 'bg-emerald-600 text-white'
                : 'glass-panel text-stone-600 hover:text-stone-900'
            }`}
          >
            <Mail className="h-4 w-4" />
            <span>Support Tickets ({contacts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('reviews')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              tab === 'reviews'
                ? 'bg-emerald-600 text-white'
                : 'glass-panel text-stone-600 hover:text-stone-900'
            }`}
          >
            <MessageSquareWarning className="h-4 w-4" />
            <span>Review Moderation ({reviews.length})</span>
          </button>
        </div>

        {loading ? (
          <div className="rounded-2xl glass-panel p-8 text-center text-sm text-stone-500">
            Loading moderation queue...
          </div>
        ) : tab === 'contacts' ? (
          <div className="grid gap-4">
            {contacts.length === 0 ? (
              <div className="rounded-2xl glass-panel p-8 text-center text-sm text-stone-500">
                No contact tickets yet.
              </div>
            ) : (
              contacts.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl glass-panel p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-stone-900">{c.subject || 'General Inquiry'}</h3>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 capitalize">
                        {(c.status || 'new').replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500">
                      From: {c.name} ({c.email})
                    </p>
                    <p className="text-sm text-stone-700 pt-1">{c.message}</p>
                  </div>

                  <select
                    value={c.status || 'new'}
                    onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    className="rounded-xl glass-input px-3 py-2 text-xs font-semibold capitalize shrink-0"
                  >
                    {TICKET_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.length === 0 ? (
              <div className="md:col-span-2 rounded-2xl glass-panel p-8 text-center text-sm text-stone-500">
                No reviews to moderate.
              </div>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="rounded-2xl glass-panel p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-stone-900">{r.name}</p>
                      <p className="text-xs text-stone-500">
                        {r.track || r.course} · {r.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {r.rating}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(r.id)}
                        title="Remove review"
                        className="rounded-lg glass-subtle p-1.5 text-stone-500 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-stone-700 break-words">
                    {r.comment || r.description}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
