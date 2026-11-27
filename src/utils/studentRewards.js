export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export function getQuizScores() {
  return readStorage('wda-quiz-scores', {});
}

export function saveQuizScore(domain, correctCount, totalCount = 5) {
  const scores = getQuizScores();
  const points = correctCount * 20;
  const prev = scores[domain];
  const next = {
    ...scores,
    [domain]: {
      correct: Math.max(prev?.correct || 0, correctCount),
      total: totalCount,
      points: Math.max(prev?.points || 0, points),
      updatedAt: new Date().toISOString(),
    },
  };
  writeStorage('wda-quiz-scores', next);
  return next;
}

export function getUserDomains() {
  const domains = readStorage('wda-user-domains', ['Frontend', 'Backend & APIs']);
  return Array.isArray(domains) && domains.length > 0
    ? domains
    : ['Frontend', 'Backend & APIs'];
}

export function computeLearningStreak(userSubmissions = []) {
  const uniqueDays = new Set(
    userSubmissions
      .map((s) => s.submissionDate?.slice(0, 10))
      .filter(Boolean)
  );
  // Count at least 1 active day for logged-in session plus unique submission days
  return Math.max(uniqueDays.size, userSubmissions.length > 0 ? 1 : 0);
}

export function computeAchievementBadges(
  userSubmissions = [],
  quizScores = getQuizScores(),
  userDomains = getUserDomains()
) {
  const streak = computeLearningStreak(userSubmissions);
  const hasHighScore = userSubmissions.some((s) => (s.marks || 0) >= 95);
  const completedQuizzes = Object.keys(quizScores).length;

  return [
    {
      id: 'first-commit',
      title: 'First Commit',
      description: 'Submit your first coding task',
      earned: userSubmissions.length >= 1,
      progress: `${Math.min(userSubmissions.length, 1)}/1 task`,
    },
    {
      id: 'five-day-streak',
      title: '5-Day Streak',
      description: 'Stay active across 5 submission days',
      earned: streak >= 5,
      progress: `${Math.min(streak, 5)}/5 days`,
    },
    {
      id: 'high-scorer',
      title: '95+ Scorer',
      description: 'Score 95 or higher on any task',
      earned: hasHighScore,
      progress: hasHighScore ? 'Unlocked' : 'Score 95+',
    },
    {
      id: 'domain-specialist',
      title: 'Domain Specialist',
      description: 'Enroll in 2+ domains or pass a quiz',
      earned: userDomains.length >= 2 || completedQuizzes >= 1,
      progress: `${completedQuizzes} quiz${completedQuizzes === 1 ? '' : 'zes'}`,
    },
  ];
}

export function getTaskBookmarks() {
  return readStorage('wda-task-bookmarks', []);
}

export function toggleTaskBookmark(taskKey) {
  const list = getTaskBookmarks();
  const next = list.includes(taskKey)
    ? list.filter((k) => k !== taskKey)
    : [...list, taskKey];
  writeStorage('wda-task-bookmarks', next);
  return next;
}

export function getTaskNotes() {
  return readStorage('wda-task-notes', {});
}

export function saveTaskNote(taskKey, note) {
  const notes = getTaskNotes();
  const trimmed = note.trim();
  const next = { ...notes };
  if (trimmed) {
    next[taskKey] = note;
  } else {
    delete next[taskKey];
  }
  writeStorage('wda-task-notes', next);
  return next;
}
