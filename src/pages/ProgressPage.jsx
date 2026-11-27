import { Link } from 'react-router-dom';
import * as Progress from '@radix-ui/react-progress';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import tasksData, { getTotalTasksCount } from '../data/tasksData';
import DashboardShell from '../components/DashboardShell';

function getPhaseStats(startClass, endClass, submissions) {
  let total = 0;
  for (let c = startClass; c <= endClass; c += 1) {
    total += (tasksData[c] || []).length;
  }
  const completed = submissions.filter(
    (s) => Number(s.classNumber) >= startClass && Number(s.classNumber) <= endClass
  ).length;
  const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
  return { total, completed, pct };
}

export default function ProgressPage() {
  const { userSubmissions } = useAuth();
  const totalTasks = getTotalTasksCount();
  const completedCount = userSubmissions.length;
  const remainingCount = Math.max(0, totalTasks - completedCount);
  const overallPct = totalTasks > 0 ? Math.min(100, Math.round((completedCount / totalTasks) * 100)) : 0;

  const phases = [
    {
      title: 'Phase 1: Web Foundations',
      range: 'Classes 1 – 30',
      ...getPhaseStats(1, 30, userSubmissions),
    },
    {
      title: 'Phase 2: Frontend & APIs',
      range: 'Classes 31 – 60',
      ...getPhaseStats(31, 60, userSubmissions),
    },
    {
      title: 'Phase 3: Full-Stack & Scale',
      range: 'Classes 61 – 90',
      ...getPhaseStats(61, 90, userSubmissions),
    },
  ];

  return (
    <DashboardShell title="My Progress">
      <div className="space-y-6">

      <div className="rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Learning Progress</h1>
            <p className="text-sm text-stone-500 mt-1">
              Track your completion across all 90 classes and curriculum phases.
            </p>
          </div>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors self-start sm:self-auto"
          >
            Continue Learning
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-2xl glass-subtle p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-stone-900">Overall Curriculum Completion</span>
            <span className="text-lg font-extrabold text-emerald-700">{overallPct}%</span>
          </div>
          <Progress.Root
            value={overallPct}
            className="relative h-3.5 w-full overflow-hidden rounded-full bg-stone-200/80"
          >
            <Progress.Indicator
              className="h-full bg-emerald-600 transition-all duration-500"
              style={{ width: `${overallPct}%` }}
            />
          </Progress.Root>
          <p className="text-xs text-stone-500">
            {completedCount} of {totalTasks} total assignments completed
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl glass-subtle p-5 flex items-center gap-4">
            <CheckCircle2 className="h-8 w-8 text-emerald-600 shrink-0" />
            <div>
              <p className="text-2xl font-bold text-stone-900">{completedCount}</p>
              <p className="text-xs text-stone-500">Tasks Completed</p>
            </div>
          </div>
          <div className="rounded-2xl glass-subtle p-5 flex items-center gap-4">
            <Clock className="h-8 w-8 text-amber-600 shrink-0" />
            <div>
              <p className="text-2xl font-bold text-stone-900">{remainingCount}</p>
              <p className="text-xs text-stone-500">Tasks Remaining</p>
            </div>
          </div>
          <div className="rounded-2xl glass-subtle p-5 flex items-center gap-4">
            <BookOpen className="h-8 w-8 text-emerald-600 shrink-0" />
            <div>
              <p className="text-2xl font-bold text-stone-900">{totalTasks}</p>
              <p className="text-xs text-stone-500">Available Tasks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phase Breakdown */}
      <div className="grid gap-5 md:grid-cols-3">
        {phases.map((phase) => (
          <div key={phase.title} className="rounded-2xl glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-emerald-50/90 border border-emerald-200/80 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                {phase.range}
              </span>
              <Trophy className="h-4 w-4 text-emerald-600" />
            </div>
            <h3 className="text-base font-bold text-stone-900">{phase.title}</h3>
            <Progress.Root
              value={phase.pct}
              className="relative h-2.5 w-full overflow-hidden rounded-full bg-stone-200/80"
            >
              <Progress.Indicator
                className="h-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${phase.pct}%` }}
              />
            </Progress.Root>
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>
                {phase.completed} / {phase.total} tasks
              </span>
              <span className="font-semibold text-emerald-700">{phase.pct}%</span>
            </div>
          </div>
        ))}
      </div>
      </div>
    </DashboardShell>
  );
}
