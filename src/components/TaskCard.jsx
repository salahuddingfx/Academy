import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Bookmark, Calendar, CheckCircle2, Eye, Layers, Lock, Send, StickyNote } from 'lucide-react';

const DIFFICULTY_STYLES = {
  Beginner: 'border-emerald-200/80 bg-emerald-50/80 text-emerald-700',
  Intermediate: 'border-amber-200/80 bg-amber-50/80 text-amber-700',
  Advanced: 'border-stone-300/80 bg-white/70 text-stone-800',
  Expert: 'border-rose-200/80 bg-rose-50/80 text-rose-700',
};

export default function TaskCard({
  task,
  classNumber,
  submission,
  bookmarked = false,
  onToggleBookmark,
  note = '',
  onSaveNote,
  onSubmit,
  onViewDetails,
}) {
  const isSubmitted = Boolean(submission);
  const [noteOpen, setNoteOpen] = useState(false);
  const [draftNote, setDraftNote] = useState(note);
  const badgeClass =
    DIFFICULTY_STYLES[task.difficulty] || 'border-stone-200 bg-white/70 text-stone-700';

  return (
    <motion.div
      whileHover={isSubmitted ? undefined : { y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      className={`min-w-0 overflow-hidden flex flex-col justify-between rounded-2xl glass-panel p-6 transition-all ${
        isSubmitted
          ? 'border-emerald-400/50 opacity-90'
          : 'hover:border-emerald-300/80'
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-lg font-bold text-stone-900 leading-snug">{task.title}</h3>
          <div className="flex items-center gap-1.5 shrink-0">
            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(`${classNumber}-${task.id}`)}
                title={bookmarked ? 'Remove bookmark' : 'Bookmark task'}
                aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark task'}
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  bookmarked
                    ? 'bg-emerald-600 text-white'
                    : 'glass-subtle text-stone-500 hover:text-emerald-700'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-white' : ''}`} />
              </button>
            )}
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50/80 backdrop-blur-sm border border-emerald-200/80 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <Layers className="h-3.5 w-3.5" />
              Class {classNumber}
            </span>
          </div>
        </div>

        {isSubmitted && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Submitted &amp; Graded
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
              <Award className="h-3.5 w-3.5" />
              Marks: {submission.marks}/100
            </span>
          </div>
        )}

        <p className="text-sm text-stone-600 leading-relaxed mb-4 [overflow-wrap:anywhere] break-words">{task.description}</p>

        <div className="rounded-xl glass-subtle p-4 mb-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
            Requirements
          </h4>
          <ul className="space-y-1.5">
            {task.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-stone-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-4 pt-3 border-t border-stone-200/60">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-stone-400" />
            Due: <strong className="text-stone-800">{task.dueDate}</strong>
          </span>
          <span className={`rounded-lg border px-2.5 py-0.5 font-medium ${badgeClass}`}>
            {task.difficulty}
          </span>
        </div>

        {onSaveNote && (
          <div className="mb-3">
            <button
              type="button"
              onClick={() => {
                setDraftNote(note);
                setNoteOpen((o) => !o);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              <StickyNote className="h-3.5 w-3.5 text-emerald-600" />
              {note ? 'Edit Study Note' : 'Add Study Note'}
            </button>

            {note && !noteOpen && (
              <p className="mt-1.5 rounded-xl glass-subtle px-3 py-2 text-xs text-stone-700 line-clamp-2 [overflow-wrap:anywhere] break-words">
                {note}
              </p>
            )}

            {noteOpen && (
              <div className="mt-2 space-y-2">
                <textarea
                  rows={2}
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="Write your personal notes for this task..."
                  className="w-full rounded-xl glass-input px-3 py-2 text-xs"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNoteOpen(false)}
                    className="rounded-lg glass-subtle px-2.5 py-1 text-xs font-medium text-stone-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveNote(`${classNumber}-${task.id}`, draftNote);
                      setNoteOpen(false);
                    }}
                    className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={isSubmitted}
            onClick={() => !isSubmitted && onSubmit(task, classNumber)}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              isSubmitted
                ? 'bg-stone-200/70 text-stone-500 cursor-not-allowed'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
            }`}
          >
            {isSubmitted ? (
              <>
                <Lock className="h-4 w-4" />
                Submitted
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Submit Work
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(task, classNumber)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl glass-subtle px-3.5 py-2.5 text-sm font-medium text-stone-700 hover:bg-white/80 transition-colors cursor-pointer"
          >
            <Eye className="h-4 w-4" />
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}
