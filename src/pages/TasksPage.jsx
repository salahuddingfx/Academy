import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Clock, RotateCcw, Search, Trophy } from 'lucide-react';
import tasksData from '../data/tasksData';
import TaskCard from '../components/TaskCard';
import DashboardShell from '../components/DashboardShell';
import { useAuth } from '../context/AuthContext';
import { buildLeaderboard } from './LeaderboardPage';
import {
  getTaskBookmarks,
  getTaskNotes,
  saveTaskNote,
  toggleTaskBookmark,
} from '../utils/studentRewards';

const ITEMS_PER_PAGE = 12;
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];
const STATUS_FILTERS = ['All', 'Pending', 'Submitted', 'Bookmarked'];

function buildPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 3) pages.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

export default function TasksPage({ onViewTask, onSubmitTask }) {
  const { currentUser, userSubmissions } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [bookmarks, setBookmarks] = useState(getTaskBookmarks);
  const [notes, setNotes] = useState(getTaskNotes);
  const [currentPage, setCurrentPage] = useState(1);

  function handleToggleBookmark(key) {
    setBookmarks(toggleTaskBookmark(key));
  }

  function handleSaveNote(key, text) {
    setNotes(saveTaskNote(key, text));
  }

  const submissionMap = useMemo(() => {
    const map = {};
    for (const sub of userSubmissions) {
      map[`${sub.classNumber}-${sub.taskId}`] = sub;
    }
    return map;
  }, [userSubmissions]);

  const allTasks = useMemo(
    () =>
      Object.entries(tasksData).flatMap(([classNum, items]) =>
        (items || []).map((task) => ({ ...task, classNumber: classNum }))
      ),
    []
  );

  const totalMarks = userSubmissions.reduce((sum, s) => sum + (s.marks || 90), 0);
  const avgMarks = userSubmissions.length > 0 ? Math.round(totalMarks / userSubmissions.length) : 0;
  const leaderboard = useMemo(
    () => buildLeaderboard(currentUser, userSubmissions),
    [currentUser, userSubmissions]
  );
  const myRank = leaderboard.find((r) => r.isCurrentUser)?.rank || '—';

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const cls = classFilter.trim();
    return allTasks.filter((task) => {
      const key = `${task.classNumber}-${task.id}`;
      const isSubmitted = Boolean(submissionMap[key]);
      const isBookmarked = bookmarks.includes(key);
      if (statusFilter === 'Submitted' && !isSubmitted) return false;
      if (statusFilter === 'Pending' && isSubmitted) return false;
      if (statusFilter === 'Bookmarked' && !isBookmarked) return false;
      if (cls && String(task.classNumber) !== cls) return false;
      if (difficulty !== 'All' && task.difficulty !== difficulty) return false;
      if (q) {
        const hay = `${task.title} ${task.description} class ${task.classNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allTasks, submissionMap, bookmarks, searchQuery, classFilter, difficulty, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedTasks = filteredTasks.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  function goToPage(page) {
    const next = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetFilters() {
    setSearchQuery('');
    setClassFilter('');
    setDifficulty('All');
    setStatusFilter('All');
    setCurrentPage(1);
  }

  return (
    <DashboardShell title="All Tasks (Classes 1–90)">
      <div className="space-y-6">
        {/* Stats & Leaderboard Strip */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl glass-panel p-4 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Submitted Tasks</p>
              <p className="text-lg font-extrabold text-stone-900">
                {userSubmissions.length}{' '}
                <span className="text-xs font-medium text-stone-500">/ {allTasks.length}</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl glass-panel p-4 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Remaining</p>
              <p className="text-lg font-extrabold text-stone-900">
                {Math.max(0, allTasks.length - userSubmissions.length)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl glass-panel p-4 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Marks &amp; Avg</p>
              <p className="text-lg font-extrabold text-stone-900">
                {totalMarks} pts{' '}
                <span className="text-xs font-semibold text-emerald-700">({avgMarks}/100)</span>
              </p>
            </div>
          </div>

          <Link
            to="/dashboard/leaderboard"
            className="rounded-2xl glass-panel p-4 flex items-center justify-between gap-3 hover:border-emerald-400/60 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-stone-500">Leaderboard Rank</p>
                <p className="text-lg font-extrabold text-emerald-700">#{myRank}</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-700">View →</span>
          </Link>
        </div>

        {/* Filters & Search */}
        <div className="rounded-2xl glass-panel p-4 sm:p-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative sm:col-span-2">
              <Search className="pointer-events-none z-10 absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by task title, keyword, or topic..."
                className="w-full rounded-xl glass-input pl-9 pr-3 py-2 text-sm"
              />
            </div>

            <div>
              <input
                type="number"
                min="1"
                max="90"
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Class # (1–90)"
                className="w-full rounded-xl glass-input px-3 py-2 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-xl glass-subtle px-4 py-2 text-sm font-medium text-stone-700 hover:bg-white/80 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Filters
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => {
                    setDifficulty(level);
                    setCurrentPage(1);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    difficulty === level
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'glass-subtle text-stone-700 hover:bg-white/80'
                  }`}
                >
                  {level}
                </button>
              ))}

              <span className="h-4 w-px bg-stone-200/70 mx-1 hidden sm:inline-block" />

              {STATUS_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setCurrentPage(1);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === st
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'glass-subtle text-stone-700 hover:bg-white/80'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <p className="text-xs text-stone-500">
              Showing{' '}
              <strong className="text-stone-800">
                {filteredTasks.length === 0 ? 0 : startIndex + 1}–
                {Math.min(startIndex + ITEMS_PER_PAGE, filteredTasks.length)}
              </strong>{' '}
              of <strong className="text-stone-800">{filteredTasks.length}</strong> tasks
            </p>
          </div>
        </div>

        {/* Paginated Task Grid */}
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {paginatedTasks.length === 0 ? (
            <div className="col-span-full rounded-2xl glass-panel p-8 text-center">
              <h3 className="text-lg font-semibold text-stone-900">No matching tasks found</h3>
              <p className="text-sm text-stone-500 mt-1">
                Try clearing your filters or searching another class number (1–90).
              </p>
            </div>
          ) : (
            paginatedTasks.map((task) => {
              const key = `${task.classNumber}-${task.id}`;
              return (
                <TaskCard
                  key={key}
                  task={task}
                  classNumber={task.classNumber}
                  submission={submissionMap[key]}
                  bookmarked={bookmarks.includes(key)}
                  onToggleBookmark={handleToggleBookmark}
                  note={notes[key] || ''}
                  onSaveNote={handleSaveNote}
                  onSubmit={onSubmitTask}
                  onViewDetails={onViewTask}
                />
              );
            })
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="rounded-2xl glass-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-stone-500">
              Page <strong className="text-stone-800">{safePage}</strong> of{' '}
              <strong className="text-stone-800">{totalPages}</strong>
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 rounded-xl glass-subtle px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-white/80 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              {buildPageRange(safePage, totalPages).map((item, idx) =>
                item === '...' ? (
                  <span key={`dots-${idx}`} className="px-2 text-xs text-stone-500">
                    ...
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    className={`h-8 min-w-[2rem] rounded-xl px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      safePage === item
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'glass-subtle text-stone-700 hover:bg-white/80'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 rounded-xl glass-subtle px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-white/80 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
