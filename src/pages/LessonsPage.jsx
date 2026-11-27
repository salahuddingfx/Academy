import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  FileCode2,
  PlayCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import tasksData from '../data/tasksData';
import DashboardShell from '../components/DashboardShell';

const MODULES = [
  'All',
  'HTML5 & CSS3 (1–10)',
  'JavaScript & DOM (11–25)',
  'React & UI (26–40)',
  'Node.js & APIs (41–55)',
  'Databases & Auth (56–70)',
  'Cloud & QA (71–80)',
  'Capstone & Domains (81–90)',
];

function getModuleInfo(num) {
  if (num <= 10) {
    return {
      module: 'HTML5 & CSS3 (1–10)',
      duration: '28 min',
      starter: `<section class="card">\n  <h1>Class ${num} Starter</h1>\n  <p>Semantic HTML & Responsive Grid</p>\n</section>`,
      cheatsheet: ['Semantic landmarks (<header>, <main>, <section>)', 'Flexbox alignment & CSS Grid templates', 'Accessible ARIA labels & contrast'],
    };
  }
  if (num <= 25) {
    return {
      module: 'JavaScript & DOM (11–25)',
      duration: '35 min',
      starter: `const items = [];\nfunction renderList(data) {\n  return data.map(item => \`<li>\${item}</li>\`).join('');\n}`,
      cheatsheet: ['let/const block scoping & arrow functions', 'Array.map / filter / reduce patterns', 'Async/await with try/catch error handling'],
    };
  }
  if (num <= 40) {
    return {
      module: 'React & UI (26–40)',
      duration: '42 min',
      starter: `export default function Widget() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\n}`,
      cheatsheet: ['Component composition & props', 'useState & useEffect cleanup lifecycle', 'Controlled forms & conditional rendering'],
    };
  }
  if (num <= 55) {
    return {
      module: 'Node.js & APIs (41–55)',
      duration: '38 min',
      starter: `app.get('/api/v1/health', (req, res) => {\n  res.status(200).json({ ok: true, class: ${num} });\n});`,
      cheatsheet: ['RESTful status codes (200, 201, 400, 401, 404)', 'Express middleware & request validation', 'JWT bearer token verification'],
    };
  }
  if (num <= 70) {
    return {
      module: 'Databases & Auth (56–70)',
      duration: '40 min',
      starter: `SELECT id, name, score\nFROM submissions\nWHERE class_number = ${num}\nORDER BY score DESC;`,
      cheatsheet: ['Normalized schemas & foreign keys', 'MongoDB aggregation & indexing', 'Password hashing with bcrypt'],
    };
  }
  if (num <= 80) {
    return {
      module: 'Cloud & QA (71–80)',
      duration: '34 min',
      starter: `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production`,
      cheatsheet: ['Multi-stage Docker builds', 'GitHub Actions CI test pipeline', 'Playwright E2E assertions'],
    };
  }
  return {
    module: 'Capstone & Domains (81–90)',
    duration: '45 min',
    starter: `// Class ${num} Production Checklist\n// 1. Audit Core Web Vitals & SEO\n// 2. Verify responsive breakpoints\n// 3. Deploy & monitor`,
    cheatsheet: ['Production build & bundle splitting', 'SEO metadata & OpenGraph tags', 'Portfolio case study documentation'],
  };
}

const LESSONS_PER_PAGE = 9;

export default function LessonsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModule, setActiveModule] = useState('All');
  const [expandedClass, setExpandedClass] = useState(null);
  const [copiedClass, setCopiedClass] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const allLessons = useMemo(() => {
    return Object.entries(tasksData).map(([classNum, tasks]) => {
      const num = Number(classNum);
      const info = getModuleInfo(num);
      const primaryTask = tasks?.[0];
      return {
        classNumber: num,
        title: primaryTask?.title || `Class ${num} Engineering Lab`,
        summary:
          primaryTask?.description ||
          `Hands-on concepts, architecture patterns, and practical exercises for Class ${num}.`,
        taskCount: tasks?.length || 0,
        ...info,
      };
    });
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allLessons.filter((lesson) => {
      if (activeModule !== 'All' && lesson.module !== activeModule) return false;
      if (q) {
        const hay = `class ${lesson.classNumber} ${lesson.title} ${lesson.summary} ${lesson.module}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allLessons, searchQuery, activeModule]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / LESSONS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * LESSONS_PER_PAGE,
    safePage * LESSONS_PER_PAGE
  );

  function copyStarter(classNum, code) {
    navigator.clipboard?.writeText(code);
    setCopiedClass(classNum);
    setTimeout(() => setCopiedClass(null), 2000);
  }

  return (
    <DashboardShell title="Class Lessons & Resource Hub">
      <div className="space-y-6">
        {/* Search & Module Filter */}
        <div className="rounded-2xl glass-panel p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none z-10 absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search class number (1–90), React, API, SEO..."
                className="w-full rounded-xl glass-input pl-10 pr-3.5 py-2 text-sm"
              />
            </div>
            <p className="text-xs text-stone-500">
              Showing <strong className="text-stone-800">{paginated.length}</strong> of{' '}
              <strong className="text-stone-800">{filtered.length}</strong> class lessons
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {MODULES.map((mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => {
                  setActiveModule(mod);
                  setCurrentPage(1);
                }}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeModule === mod
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'glass-subtle text-stone-700 hover:bg-white/80'
                }`}
              >
                {mod}
              </button>
            ))}
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {paginated.map((lesson) => {
            const isOpen = expandedClass === lesson.classNumber;
            return (
              <div
                key={lesson.classNumber}
                className="rounded-2xl glass-panel p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-700">
                      <BookOpen className="h-3.5 w-3.5" />
                      Class {lesson.classNumber}
                    </span>
                    <span className="text-[11px] font-medium text-stone-500">
                      {lesson.duration} · {lesson.taskCount} tasks
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-stone-900">{lesson.title}</h3>
                    <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                      {lesson.module}
                    </p>
                    <p className="text-xs text-stone-600 leading-relaxed mt-2">
                      {lesson.summary}
                    </p>
                  </div>

                  {/* Cheatsheet */}
                  <div className="rounded-xl glass-subtle p-3 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-emerald-600" />
                      Reference Cheatsheet
                    </p>
                    <ul className="space-y-1">
                      {lesson.cheatsheet.map((tip) => (
                        <li key={tip} className="text-xs text-stone-700 flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isOpen && (
                    <div className="space-y-2 rounded-xl border border-stone-200/70 bg-stone-900 text-stone-100 p-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                          <Code2 className="h-3.5 w-3.5" />
                          Starter Template
                        </span>
                        <button
                          type="button"
                          onClick={() => copyStarter(lesson.classNumber, lesson.starter)}
                          className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[11px] hover:bg-white/20 cursor-pointer"
                        >
                          {copiedClass === lesson.classNumber ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-stone-200">
                        {lesson.starter}
                      </pre>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-stone-200/60">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedClass(isOpen ? null : lesson.classNumber)
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    {isOpen ? 'Hide Starter' : 'Starter & Notes'}
                  </button>
                  <Link
                    to="/tasks"
                    className="inline-flex items-center gap-1.5 rounded-xl glass-subtle px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-white/80 transition-colors"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    Tasks
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="rounded-2xl glass-panel px-4 py-3 flex items-center justify-between">
            <span className="text-xs text-stone-500">
              Page <strong className="text-stone-800">{safePage}</strong> of{' '}
              <strong className="text-stone-800">{totalPages}</strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-xl glass-subtle px-3 py-1.5 text-xs font-semibold text-stone-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-xl glass-subtle px-3 py-1.5 text-xs font-semibold text-stone-700 disabled:opacity-40 cursor-pointer"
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
