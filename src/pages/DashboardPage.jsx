import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Search,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import tasksData, { getTotalTasksCount } from '../data/tasksData';
import DashboardShell from '../components/DashboardShell';

const WEEKLY_HOURS = [
  { day: 'Sun', hours: 2.5 },
  { day: 'Mon', hours: 4.2 },
  { day: 'Tue', hours: 3.5 },
  { day: 'Wed', hours: 6.5 },
  { day: 'Thu', hours: 4.8 },
  { day: 'Fri', hours: 4.1 },
  { day: 'Sat', hours: 4.4 },
];

const WEEK_DAYS = [
  { label: 'Mon', date: 15 },
  { label: 'Tue', date: 16 },
  { label: 'Wed', date: 17 },
  { label: 'Thu', date: 18 },
  { label: 'Fri', date: 19, active: true },
  { label: 'Sat', date: 20 },
  { label: 'Sun', date: 21 },
];

export default function DashboardPage({ onViewTask, onSubmitTask }) {
  const { userSubmissions } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const totalTasks = getTotalTasksCount();
  const completedCount = userSubmissions.length;
  const progressPct =
    totalTasks > 0 ? Math.min(100, Math.round((completedCount / totalTasks) * 100)) : 0;

  const submittedTaskIds = new Set(userSubmissions.map((s) => `${s.classNumber}-${s.taskId}`));

  // Build flat list of classes 1-10 for "Continue Learning"
  const featuredTasks = [];
  for (let c = 1; c <= 10; c += 1) {
    for (const task of tasksData[c] || []) {
      featuredTasks.push({ ...task, classNumber: c });
    }
  }

  const filteredTasks = featuredTasks
    .filter((t) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        `class ${t.classNumber}`.includes(q) ||
        t.difficulty.toLowerCase().includes(q)
      );
    })
    .slice(0, 6);

  const nextPendingTask =
    featuredTasks.find((t) => !submittedTaskIds.has(`${t.classNumber}-${t.id}`)) ||
    featuredTasks[0];

  return (
    <DashboardShell title="Home">
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left/Center Main Column (8 cols) */}
        <div className="xl:col-span-8 space-y-6">
          {/* Top 3 Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: BookOpen,
                value: '90',
                label: 'Enrolled Classes',
                to: '/tasks',
                badgeBg: 'bg-emerald-50 border-emerald-200 text-emerald-600',
              },
              {
                icon: FileText,
                value: completedCount,
                label: 'Submissions',
                to: '/dashboard/submissions',
                badgeBg: 'bg-amber-50 border-amber-200 text-amber-600',
              },
              {
                icon: Award,
                value: `${progressPct}%`,
                label: 'Course Progress',
                to: '/dashboard/progress',
                badgeBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className="rounded-2xl glass-subtle p-5 flex flex-col justify-between gap-4 hover:bg-white/80 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${card.badgeBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold text-stone-900 leading-none">
                        {card.value}
                      </p>
                      <p className="text-xs text-stone-500 mt-1">{card.label}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-stone-200/60 pt-3 text-xs font-semibold text-stone-600">
                    <span>View details</span>
                    <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Middle Analytics Row */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Hours Spent Chart */}
            <div className="rounded-2xl glass-subtle p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-2xl font-extrabold text-stone-900">30</p>
                  <p className="text-xs text-stone-500">Hours spent</p>
                </div>
                <span className="rounded-lg border border-stone-200/80 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-stone-600">
                  This week
                </span>
              </div>

              <div className="relative pt-2">
                <svg viewBox="0 0 280 96" className="w-full h-24 overflow-visible">
                  <path
                    d="M0 72 L45 58 L92 66 L140 24 L188 46 L234 38 L280 54 L280 96 L0 96 Z"
                    fill="rgba(5, 150, 105, 0.12)"
                  />
                  <path
                    d="M0 72 L45 58 L92 66 L140 24 L188 46 L234 38 L280 54"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="140"
                    y1="24"
                    x2="140"
                    y2="88"
                    stroke="#059669"
                    strokeDasharray="3 3"
                    strokeOpacity="0.5"
                  />
                  <circle cx="140" cy="24" r="4.5" fill="#fff" stroke="#059669" strokeWidth="2.5" />
                </svg>
                <div className="flex justify-between text-[11px] text-stone-500 pt-1">
                  {WEEKLY_HOURS.map((d) => (
                    <span
                      key={d.day}
                      className={d.day === 'Wed' ? 'font-bold text-stone-900' : ''}
                    >
                      {d.day}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Assignments & Completion Bars */}
            <div className="rounded-2xl glass-subtle p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-stone-900">Assignments</p>
                <span className="rounded-lg border border-stone-200/80 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-stone-600">
                  All classes
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-white/60 border border-stone-200/70 p-3">
                  <div>
                    <p className="text-xl font-extrabold text-stone-900">{totalTasks}</p>
                    <p className="text-xs text-stone-500">Total tasks</p>
                  </div>
                  <div className="flex items-end gap-1.5 h-10">
                    {[45, 80, 35, 65, 50, 90, 60].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className="w-1.5 rounded-full bg-emerald-600"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-white/60 border border-stone-200/70 p-3">
                  <div>
                    <p className="text-xl font-extrabold text-stone-900">{progressPct}%</p>
                    <p className="text-xs text-stone-500">Completion</p>
                  </div>
                  <div className="flex items-end gap-1.5 h-10">
                    {[30, 55, 75, 45, 85, 60, 70].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className="w-1.5 rounded-full bg-amber-500"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Continue Learning Table */}
          <div className="rounded-2xl glass-subtle p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-stone-900">Continue Learning</h2>
              <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                <div className="relative flex-1 sm:w-56">
                  <Search className="pointer-events-none z-10 absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for tasks..."
                    className="w-full rounded-xl glass-input pl-8 pr-3 py-1.5 text-xs"
                  />
                </div>
                <Link
                  to="/tasks"
                  className="rounded-xl border border-stone-200/80 bg-white/75 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-white transition-colors"
                >
                  See All
                </Link>
              </div>
            </div>

            <div className="divide-y divide-stone-200/60">
              {filteredTasks.map((task) => {
                const isDone = submittedTaskIds.has(`${task.classNumber}-${task.id}`);
                const pct = isDone ? 100 : 30;
                return (
                  <div
                    key={`${task.classNumber}-${task.id}`}
                    onClick={() => onViewTask(task, task.classNumber)}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 py-3.5 px-2 rounded-xl hover:bg-white/60 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
                        C{task.classNumber}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-stone-900">
                          {task.title}
                        </p>
                        <p className="text-xs text-stone-500">
                          {task.difficulty} &middot; Due {task.dueDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="flex items-center gap-2 w-28">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-200">
                          <div
                            className="h-full rounded-full bg-emerald-600"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-stone-600">{pct}%</span>
                      </div>

                      {isDone ? (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Completed
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSubmitTask(task, task.classNumber);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 hover:bg-amber-100 cursor-pointer"
                        >
                          <Clock className="h-3 w-3" />
                          In Progress
                        </button>
                      )}

                      <ChevronRight className="h-4 w-4 text-stone-400 hidden sm:block" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Rail (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          {/* Calendar & Upcoming Schedule */}
          <div className="rounded-2xl glass-subtle p-5 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-900">
                {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <Calendar className="h-4 w-4 text-emerald-600" />
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEK_DAYS.map((d) => (
                <div key={d.label} className="space-y-1.5">
                  <p className="text-[11px] text-stone-500">{d.label}</p>
                  <div
                    className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                      d.active
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-stone-700 hover:bg-white/70'
                    }`}
                  >
                    {d.date}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-200/60">
              <p className="text-xs font-semibold text-stone-500">Upcoming Tasks</p>
              {featuredTasks.slice(0, 3).map((t) => (
                <div
                  key={`${t.classNumber}-${t.id}`}
                  onClick={() => onViewTask(t, t.classNumber)}
                  className="flex items-center gap-3 rounded-xl bg-white/65 border border-stone-200/70 p-3 hover:border-emerald-300 transition-colors cursor-pointer"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
                    C{t.classNumber}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-stone-900">{t.title}</p>
                    <p className="text-[11px] text-stone-500">Due {t.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assessment Callout */}
          {nextPendingTask && (
            <div
              onClick={() => onViewTask(nextPendingTask, nextPendingTask.classNumber)}
              className="rounded-2xl border border-amber-200/80 bg-amber-50/75 backdrop-blur-md p-5 space-y-2 cursor-pointer hover:border-amber-300 transition-colors"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Next Assignment
              </span>
              <h3 className="text-lg font-bold text-stone-900">{nextPendingTask.title}</h3>
              <p className="text-xs text-stone-600">
                Class {nextPendingTask.classNumber} &middot; {nextPendingTask.difficulty}
              </p>
            </div>
          )}

          {/* Active Student Card */}
          <Link
            to="/dashboard/profile"
            className="block rounded-2xl border border-emerald-200/80 bg-emerald-50/75 backdrop-blur-md p-5 space-y-2 hover:border-emerald-300 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Active Access
              </span>
              <Sparkles className="h-4 w-4 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-stone-900">Full Portal Member</h3>
            <p className="text-xs text-stone-600">
              Unlimited access to all 90 classes &amp; submission tracking.
            </p>
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}
