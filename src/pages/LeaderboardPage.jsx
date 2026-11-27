import { useMemo } from 'react';
import { Award, CheckCircle2, Crown, Flame, Medal, Trophy } from 'lucide-react';
import * as Avatar from '@radix-ui/react-avatar';
import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';
import {
  computeAchievementBadges,
  computeLearningStreak,
  getQuizScores,
  getUserDomains,
} from '../utils/studentRewards';

const SEED_LEARNERS = [
  { name: 'Tanvir Hasan', email: 'tanvir@academy.dev', track: 'Full-Stack Track', tasks: 28, totalMarks: 2640, streak: 9, badges: ['First Commit', '5-Day Streak', '95+ Scorer', 'Domain Specialist'] },
  { name: 'Maliha Chowdhury', email: 'maliha@academy.dev', track: 'Frontend & UI', tasks: 24, totalMarks: 2280, streak: 7, badges: ['First Commit', '5-Day Streak', '95+ Scorer'] },
  { name: 'Ashikur Rahman', email: 'ashikur@academy.dev', track: 'Backend & APIs', tasks: 21, totalMarks: 1974, streak: 6, badges: ['First Commit', '5-Day Streak', 'Domain Specialist'] },
  { name: 'Nusrat Jahan', email: 'nusrat@academy.dev', track: 'Digital Marketing & SEO', tasks: 18, totalMarks: 1656, streak: 4, badges: ['First Commit', 'Domain Specialist'] },
  { name: 'Farhan Ahmed', email: 'farhan@academy.dev', track: 'Cloud & DevOps', tasks: 15, totalMarks: 1350, streak: 3, badges: ['First Commit'] },
  { name: 'Sadia Islam', email: 'sadia@academy.dev', track: 'Graphics & Design', tasks: 12, totalMarks: 1092, streak: 2, badges: ['First Commit'] },
];

export function buildLeaderboard(currentUser, userSubmissions) {
  const userTasks = userSubmissions.length;
  const taskMarks = userSubmissions.reduce((sum, s) => sum + (s.marks || 90), 0);
  const quizScores = getQuizScores();
  const quizPoints = Object.values(quizScores).reduce((sum, q) => sum + (q.points || 0), 0);
  const userMarks = taskMarks + quizPoints;
  const streak = computeLearningStreak(userSubmissions);
  const earnedBadges = computeAchievementBadges(
    userSubmissions,
    quizScores,
    getUserDomains()
  )
    .filter((b) => b.earned)
    .map((b) => b.title);

  const list = SEED_LEARNERS.map((entry) => ({
    ...entry,
    avgMarks: Math.round(entry.totalMarks / entry.tasks),
    isCurrentUser: false,
  }));

  if (currentUser) {
    const existingIdx = list.findIndex((item) => item.email === currentUser.email);
    const currentEntry = {
      name: currentUser.name || 'Student',
      email: currentUser.email,
      profileImage: currentUser.profileImage || '',
      track: quizPoints > 0 ? `Enrolled (+${quizPoints} quiz pts)` : 'Enrolled Student',
      tasks: userTasks,
      totalMarks: userMarks,
      avgMarks: userTasks > 0 ? Math.round(taskMarks / userTasks) : 0,
      streak,
      badges: earnedBadges,
      isCurrentUser: true,
    };
    if (existingIdx >= 0) {
      list[existingIdx] = currentEntry;
    } else {
      list.push(currentEntry);
    }
  }

  return list
    .sort((a, b) => b.totalMarks - a.totalMarks || b.tasks - a.tasks)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}

export default function LeaderboardPage() {
  const { currentUser, userSubmissions } = useAuth();
  const ranked = useMemo(
    () => buildLeaderboard(currentUser, userSubmissions),
    [currentUser, userSubmissions]
  );

  const topThree = ranked.slice(0, 3);
  const myEntry = ranked.find((r) => r.isCurrentUser);

  return (
    <DashboardShell title="Student Leaderboard">
      <div className="space-y-6">
        {/* Top Banner */}
        <div className="rounded-2xl glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">Academy Rankings</h2>
              <p className="text-xs sm:text-sm text-stone-500">
                Ranked by total marks earned across submitted &amp; graded class tasks.
              </p>
            </div>
          </div>

          {myEntry && (
            <div className="flex items-center gap-4 rounded-xl glass-subtle px-4 py-2.5">
              <div>
                <p className="text-[11px] font-medium text-stone-500">Your Rank</p>
                <p className="text-lg font-extrabold text-emerald-700">#{myEntry.rank}</p>
              </div>
              <div className="h-8 w-px bg-stone-200/70" />
              <div>
                <p className="text-[11px] font-medium text-stone-500">Total Marks</p>
                <p className="text-lg font-extrabold text-stone-900">{myEntry.totalMarks}</p>
              </div>
            </div>
          )}
        </div>

        {/* Top 3 Podium */}
        <div className="grid gap-4 md:grid-cols-3">
          {topThree.map((student, idx) => {
            const Icon = idx === 0 ? Crown : idx === 1 ? Medal : Award;
            return (
              <div
                key={student.email}
                className={`rounded-2xl glass-panel p-5 space-y-3 ${
                  student.isCurrentUser ? 'border-emerald-500/60' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50/90 border border-emerald-200/80 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    <Icon className="h-3.5 w-3.5" />
                    Rank #{student.rank}
                  </span>
                  <span className="text-xs font-semibold text-stone-500">
                    Avg {student.avgMarks}/100
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Avatar.Root className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-500 bg-emerald-50 text-sm font-bold text-emerald-700">
                    <Avatar.Image
                      src={student.profileImage || ''}
                      alt={student.name}
                      className="h-full w-full object-cover"
                    />
                    <Avatar.Fallback>
                      {student.name.slice(0, 2).toUpperCase()}
                    </Avatar.Fallback>
                  </Avatar.Root>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-stone-900 truncate">
                      {student.name} {student.isCurrentUser && '(You)'}
                    </p>
                    <p className="text-xs text-stone-500 truncate">{student.track}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-stone-200/60 pt-3 text-xs">
                  <span className="text-stone-600">
                    <strong className="text-stone-900">{student.tasks}</strong> tasks
                  </span>
                  <span className="font-bold text-emerald-700">{student.totalMarks} pts</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Leaderboard Table */}
        <div className="rounded-2xl glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200/60 bg-white/40 text-xs uppercase text-stone-500">
                <tr>
                  <th className="px-5 py-3.5">Rank</th>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Streak &amp; Badges</th>
                  <th className="px-5 py-3.5">Tasks Done</th>
                  <th className="px-5 py-3.5">Avg Score</th>
                  <th className="px-5 py-3.5 text-right">Total Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/60">
                {ranked.map((student) => (
                  <tr
                    key={student.email}
                    className={student.isCurrentUser ? 'bg-emerald-50/75' : ''}
                  >
                    <td className="px-5 py-3.5 font-bold text-stone-900">#{student.rank}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-stone-900">{student.name}</span>
                        {student.isCurrentUser && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500">{student.track}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                          <Flame className="h-3 w-3" />
                          {student.streak || 0}d
                        </span>
                        {(student.badges || []).slice(0, 2).map((b) => (
                          <span
                            key={b}
                            className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700"
                          >
                            {b}
                          </span>
                        ))}
                        {(student.badges || []).length > 2 && (
                          <span className="text-[11px] font-semibold text-stone-500">
                            +{student.badges.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-stone-700">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        {student.tasks}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-stone-700">
                      {student.avgMarks}/100
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold text-emerald-700">
                      {student.totalMarks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
