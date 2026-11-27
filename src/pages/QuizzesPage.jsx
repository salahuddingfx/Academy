import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, HelpCircle, RotateCcw, Trophy, XCircle } from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
import { getQuizScores, saveQuizScore } from '../utils/studentRewards';

const DOMAIN_QUIZZES = {
  Frontend: [
    {
      q: 'Which HTML5 element is best suited for the primary navigation links of a page?',
      options: ['<div class="nav">', '<nav>', '<section>', '<aside>'],
      answer: 1,
    },
    {
      q: 'In CSS Flexbox, which property aligns items along the cross axis?',
      options: ['justify-content', 'flex-direction', 'align-items', 'gap'],
      answer: 2,
    },
    {
      q: 'Which React hook lets you store state that triggers a re-render when updated?',
      options: ['useRef', 'useMemo', 'useState', 'useCallback'],
      answer: 2,
    },
    {
      q: 'What does Tailwind CSS utility class `shrink-0` prevent?',
      options: ['Flex items from shrinking below their size', 'Text wrapping', 'Grid overflow', 'Opacity transitions'],
      answer: 0,
    },
    {
      q: 'Which JavaScript method creates a new array by transforming every element?',
      options: ['forEach()', 'map()', 'splice()', 'find()'],
      answer: 1,
    },
  ],
  'Backend & APIs': [
    {
      q: 'Which HTTP status code indicates a resource was successfully created?',
      options: ['200 OK', '201 Created', '204 No Content', '400 Bad Request'],
      answer: 1,
    },
    {
      q: 'In Express.js, what is the third parameter `(req, res, next)` used for?',
      options: ['Sending JSON', 'Passing control to the next middleware', 'Closing the server', 'Parsing cookies'],
      answer: 1,
    },
    {
      q: 'Where should a JWT bearer token be sent in standard REST API requests?',
      options: ['URL query string', 'Authorization header', 'HTML body', 'User-Agent header'],
      answer: 1,
    },
    {
      q: 'Which HTTP method is idempotent and replaces an entire resource?',
      options: ['POST', 'PUT', 'PATCH', 'CONNECT'],
      answer: 1,
    },
    {
      q: 'Why do we hash passwords with bcrypt before saving to a database?',
      options: ['To compress storage size', 'To prevent plaintext exposure if breached', 'To speed up login queries', 'To encrypt JWT tokens'],
      answer: 1,
    },
  ],
  Databases: [
    {
      q: 'Which SQL clause filters grouped aggregate results?',
      options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
      answer: 1,
    },
    {
      q: 'In MongoDB, what is a single record inside a collection called?',
      options: ['Row', 'Tuple', 'Document', 'Schema'],
      answer: 2,
    },
    {
      q: 'What does a database index primarily improve?',
      options: ['Write speed', 'Read/query lookup speed', 'Disk compression', 'Network latency'],
      answer: 1,
    },
    {
      q: 'Which ACID property ensures a transaction either completes fully or rolls back?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      answer: 0,
    },
    {
      q: 'Which SQL JOIN returns all rows from the left table and matched rows from the right?',
      options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'],
      answer: 1,
    },
  ],
  'Digital Marketing & SEO': [
    {
      q: 'Which HTML tag has the strongest direct impact on search result click-through rate?',
      options: ['<meta charset>', '<title>', '<link rel="icon">', '<script>'],
      answer: 1,
    },
    {
      q: 'What does CTR stand for in digital marketing analytics?',
      options: ['Cost To Reach', 'Click-Through Rate', 'Conversion Time Ratio', 'Customer Trust Rating'],
      answer: 1,
    },
    {
      q: 'Which metric in Google Analytics 4 tracks a specific user action like signup or purchase?',
      options: ['Bounce', 'Event / Conversion', 'Impression', 'Canonical'],
      answer: 1,
    },
    {
      q: 'What is the purpose of a canonical URL tag (`rel="canonical"`)?',
      options: ['Block search bots', 'Prevent duplicate content issues', 'Speed up CSS loading', 'Redirect 404 pages'],
      answer: 1,
    },
    {
      q: 'In social media marketing, what does A/B testing compare?',
      options: ['Two variations of an ad or post to see which performs better', 'Organic vs paid invoices', 'Desktop vs server CPU', 'Follower age only'],
      answer: 0,
    },
  ],
  'Graphics & Design': [
    {
      q: 'Which file format is vector-based and scales infinitely without losing sharpness?',
      options: ['JPEG', 'PNG', 'SVG', 'BMP'],
      answer: 2,
    },
    {
      q: 'In UI/UX design, what does WCAG contrast ratio primarily ensure?',
      options: ['Faster image loading', 'Readable text for all users including visual impairments', 'Smaller CSS files', 'More gradients'],
      answer: 1,
    },
    {
      q: 'Which Figma feature lets components automatically resize as content changes?',
      options: ['Auto Layout', 'Slice Tool', 'Eyedropper', 'Boolean Union'],
      answer: 0,
    },
    {
      q: 'What is the 8px grid system used for in product design?',
      options: ['Consistent spacing and visual rhythm', 'Video compression', 'Font licensing', 'Color blind simulation'],
      answer: 0,
    },
    {
      q: 'Which color model is used for digital screens?',
      options: ['CMYK', 'Pantone', 'RGB', 'Grayscale'],
      answer: 2,
    },
  ],
};

const DOMAINS = Object.keys(DOMAIN_QUIZZES);

export default function QuizzesPage() {
  const [selectedDomain, setSelectedDomain] = useState(DOMAINS[0]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [savedScores, setSavedScores] = useState(getQuizScores);

  const questions = DOMAIN_QUIZZES[selectedDomain];

  function handleSelect(qIdx, optIdx) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  }

  function handleSubmit() {
    const correctCount = questions.reduce(
      (sum, q, idx) => sum + (answers[idx] === q.answer ? 1 : 0),
      0
    );
    const updated = saveQuizScore(selectedDomain, correctCount, questions.length);
    setSavedScores(updated);
    setSubmitted(true);
  }

  function switchDomain(domain) {
    setSelectedDomain(domain);
    setAnswers({});
    setSubmitted(false);
  }

  const correctCount = questions.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.answer ? 1 : 0),
    0
  );
  const totalQuizPoints = Object.values(savedScores).reduce(
    (sum, s) => sum + (s.points || 0),
    0
  );

  return (
    <DashboardShell title="Domain Mini-Assessments">
      <div className="space-y-6">
        {/* Top Banner */}
        <div className="rounded-2xl glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">5-Question Domain Quizzes</h2>
              <p className="text-xs sm:text-sm text-stone-500">
                Each correct answer earns <strong>+20 points</strong> toward your Leaderboard rank and unlocks your Domain Specialist badge.
              </p>
            </div>
          </div>

          <Link
            to="/dashboard/leaderboard"
            className="inline-flex items-center gap-2 rounded-xl glass-subtle px-4 py-2.5 text-xs font-bold text-emerald-700 hover:bg-white/80 self-start sm:self-auto"
          >
            <Trophy className="h-4 w-4" />
            Quiz Points: {totalQuizPoints} pts →
          </Link>
        </div>

        {/* Domain Selector */}
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map((domain) => {
            const best = savedScores[domain];
            return (
              <button
                key={domain}
                type="button"
                onClick={() => switchDomain(domain)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedDomain === domain
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'glass-subtle text-stone-700 hover:bg-white/80'
                }`}
              >
                <span>{domain}</span>
                {best && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                      selectedDomain === domain
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {best.correct}/{best.total}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Quiz Questions */}
        <div className="space-y-4">
          {questions.map((item, qIdx) => {
            const picked = answers[qIdx];
            return (
              <div key={qIdx} className="rounded-2xl glass-panel p-5 space-y-3">
                <p className="text-sm font-bold text-stone-900">
                  {qIdx + 1}. {item.q}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {item.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const isCorrect = optIdx === item.answer;
                    let cls = 'glass-subtle text-stone-700 hover:bg-white/80';
                    if (submitted) {
                      if (isCorrect) {
                        cls = 'bg-emerald-50 border border-emerald-400 text-emerald-800';
                      } else if (isSelected && !isCorrect) {
                        cls = 'bg-rose-50 border border-rose-300 text-rose-700';
                      }
                    } else if (isSelected) {
                      cls = 'bg-emerald-600 text-white shadow-sm';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(qIdx, optIdx)}
                        className={`flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${cls}`}
                      >
                        <span>{opt}</span>
                        {submitted && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {submitted && isSelected && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Submit / Result Bar */}
        <div className="rounded-2xl glass-panel p-5 flex flex-wrap items-center justify-between gap-4">
          {submitted ? (
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">
                  You scored {correctCount} / {questions.length} ({correctCount * 20} pts)
                </p>
                <p className="text-xs text-stone-500">
                  Your best score for {selectedDomain} is saved to the Leaderboard.
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-stone-500">
              Answered <strong className="text-stone-800">{Object.keys(answers).length}</strong> of{' '}
              <strong className="text-stone-800">{questions.length}</strong> questions
            </p>
          )}

          {submitted ? (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          ) : (
            <button
              type="button"
              disabled={Object.keys(answers).length < questions.length}
              onClick={handleSubmit}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              Submit Quiz
            </button>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
