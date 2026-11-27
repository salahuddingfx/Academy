import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  FileText,
  Layers,
  Mail,
  Megaphone,
  Plus,
  Search,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardShell from '../components/DashboardShell';

const DEVICON = (slug, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-${variant}.svg`;

const TECH_CATALOG = [
  // Frontend
  {
    name: 'HTML5',
    category: 'Frontend',
    classes: 'Classes 1–3',
    iconUrl: DEVICON('html5'),
    description: 'Build clean, accessible, semantic document structures and modern web forms.',
    topics: ['Semantic Tags', 'Forms & Validation', 'SEO & Accessibility'],
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    classes: 'Classes 2–6',
    iconUrl: DEVICON('css3'),
    description: 'Craft responsive layouts, fluid animations, and modern design systems.',
    topics: ['Flexbox & Grid', 'Transitions & Keyframes', 'Responsive Breakpoints'],
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    classes: 'Classes 3–15',
    iconUrl: DEVICON('javascript'),
    description: 'Master core programming, DOM manipulation, ES6+ syntax, and async flows.',
    topics: ['ES6+ & Closures', 'DOM & Events', 'Promises & Async/Await'],
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    classes: 'Classes 16–30',
    iconUrl: DEVICON('typescript'),
    description: 'Write type-safe, scalable frontend and backend codebases with confidence.',
    topics: ['Interfaces & Generics', 'Type Narrowing', 'Strict React Patterns'],
  },
  {
    name: 'React',
    category: 'Frontend',
    classes: 'Classes 8–35',
    iconUrl: DEVICON('react'),
    description: 'Architect reusable UI components, hooks, client-side routing, and state.',
    topics: ['Components & Props', 'Hooks & Context', 'React Router & Forms'],
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    classes: 'Classes 32–48',
    iconUrl: DEVICON('nextjs'),
    description: 'Build SSR, static, and full-stack React applications with App Router.',
    topics: ['Server Components', 'Dynamic Routing', 'Edge & API Routes'],
  },
  {
    name: 'Vue.js',
    category: 'Frontend',
    classes: 'Classes 20–36',
    iconUrl: DEVICON('vuejs'),
    description: 'Create reactive single-page interfaces with Composition API and Pinia.',
    topics: ['Composition API', 'Vue Router', 'Reactive State'],
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    classes: 'Classes 6–90',
    iconUrl: DEVICON('tailwindcss'),
    description: 'Design consistent utility-first responsive interfaces rapidly.',
    topics: ['Design Tokens', 'Responsive Grids', 'Glass & Motion UI'],
  },
  {
    name: 'WordPress',
    category: 'Frontend',
    classes: 'Classes 14–28',
    iconUrl: DEVICON('wordpress', 'plain'),
    description: 'Build custom themes, WooCommerce stores, and SEO-friendly CMS sites.',
    topics: ['Custom Themes', 'WooCommerce', 'Performance & Security'],
  },

  // Backend & APIs
  {
    name: 'Node.js',
    category: 'Backend & APIs',
    classes: 'Classes 10–45',
    iconUrl: DEVICON('nodejs'),
    description: 'Run fast, event-driven JavaScript backends and build scalable server logic.',
    topics: ['Event Loop & Streams', 'File & Auth Systems', 'Worker Threads'],
  },
  {
    name: 'Express.js',
    category: 'Backend & APIs',
    classes: 'Classes 12–48',
    iconUrl: DEVICON('express'),
    description: 'Build structured REST APIs, middleware pipelines, and JWT authentication.',
    topics: ['Routing & Middleware', 'JWT & Sessions', 'Validation & Security'],
  },
  {
    name: 'Python',
    category: 'Backend & APIs',
    classes: 'Classes 40–60',
    iconUrl: DEVICON('python'),
    description: 'Develop clean backend automation, data pipelines, and AI-ready services.',
    topics: ['Core Syntax & OOP', 'Automation Scripts', 'Async Services'],
  },
  {
    name: 'Django',
    category: 'Backend & APIs',
    classes: 'Classes 45–62',
    iconUrl: DEVICON('django', 'plain'),
    description: 'Ship secure, batteries-included web backends with ORM and admin panels.',
    topics: ['Models & ORM', 'Django REST Framework', 'Auth & Permissions'],
  },
  {
    name: 'Laravel',
    category: 'Backend & APIs',
    classes: 'Classes 35–55',
    iconUrl: DEVICON('laravel'),
    description: 'Build expressive PHP web applications with Eloquent, queues, and Blade.',
    topics: ['Eloquent ORM', 'MVC Architecture', 'Queues & Mail'],
  },
  {
    name: 'GraphQL',
    category: 'Backend & APIs',
    classes: 'Classes 50–68',
    iconUrl: DEVICON('graphql', 'plain'),
    description: 'Query strongly typed APIs cleanly without over-fetching or under-fetching.',
    topics: ['Schemas & Resolvers', 'Mutations', 'Apollo Client'],
  },

  // Databases
  {
    name: 'MongoDB',
    category: 'Databases',
    classes: 'Classes 11–50',
    iconUrl: DEVICON('mongodb'),
    description: 'Model flexible NoSQL document schemas, aggregations, and indexed queries.',
    topics: ['Document Modeling', 'Aggregation Pipelines', 'Mongoose & Indexing'],
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    classes: 'Classes 25–65',
    iconUrl: DEVICON('postgresql'),
    description: 'Design normalized relational tables, complex joins, and ACID transactions.',
    topics: ['Joins & Subqueries', 'Indexing & Tuning', 'JSONB & Transactions'],
  },
  {
    name: 'MySQL',
    category: 'Databases',
    classes: 'Classes 22–58',
    iconUrl: DEVICON('mysql'),
    description: 'Manage reliable relational databases for web and enterprise backends.',
    topics: ['Schema Design', 'Stored Procedures', 'Query Optimization'],
  },
  {
    name: 'Redis',
    category: 'Databases',
    classes: 'Classes 52–72',
    iconUrl: DEVICON('redis'),
    description: 'Accelerate apps with in-memory caching, rate limiting, and pub/sub queues.',
    topics: ['Caching Patterns', 'Session Stores', 'Pub/Sub Messaging'],
  },
  {
    name: 'Firebase',
    category: 'Databases',
    classes: 'Classes 28–50',
    iconUrl: DEVICON('firebase'),
    description: 'Ship real-time apps with Firestore, cloud auth, and instant hosting.',
    topics: ['Firestore Realtime', 'Auth Providers', 'Cloud Functions'],
  },

  // Mobile
  {
    name: 'React Native',
    category: 'Mobile',
    classes: 'Classes 55–78',
    iconUrl: DEVICON('react'),
    description: 'Build native iOS and Android mobile apps sharing React knowledge.',
    topics: ['Native Navigation', 'Animations & Gestures', 'Device APIs'],
  },
  {
    name: 'Flutter',
    category: 'Mobile',
    classes: 'Classes 60–82',
    iconUrl: DEVICON('flutter'),
    description: 'Craft high-FPS cross-platform mobile and desktop UIs with Dart.',
    topics: ['Widget Trees', 'State Management', 'Platform Channels'],
  },
  {
    name: 'Kotlin',
    category: 'Mobile',
    classes: 'Classes 64–84',
    iconUrl: DEVICON('kotlin'),
    description: 'Develop modern, null-safe native Android apps and Jetpack Compose UIs.',
    topics: ['Coroutines', 'Jetpack Compose', 'Android Architecture'],
  },
  {
    name: 'Swift',
    category: 'Mobile',
    classes: 'Classes 66–86',
    iconUrl: DEVICON('swift'),
    description: 'Build fast, native iOS applications using SwiftUI and Apple frameworks.',
    topics: ['SwiftUI Views', 'Concurrency', 'App Store Builds'],
  },

  // Cloud & DevOps
  {
    name: 'Git',
    category: 'Cloud & DevOps',
    classes: 'Classes 4–90',
    iconUrl: DEVICON('git'),
    description: 'Collaborate cleanly with branching workflows, pull requests, and releases.',
    topics: ['Branching & Merging', 'Rebase & Conflict Fix', 'Release Tagging'],
  },
  {
    name: 'GitHub',
    category: 'Cloud & DevOps',
    classes: 'Classes 4–90',
    iconUrl: DEVICON('github'),
    description: 'Automate CI/CD checks, code reviews, and team collaboration workflows.',
    topics: ['Pull Requests', 'GitHub Actions', 'Package & Pages'],
  },
  {
    name: 'Docker',
    category: 'Cloud & DevOps',
    classes: 'Classes 55–80',
    iconUrl: DEVICON('docker'),
    description: 'Package applications into reproducible containers for local and cloud runs.',
    topics: ['Dockerfiles', 'Multi-Container Compose', 'Image Optimization'],
  },
  {
    name: 'Kubernetes',
    category: 'Cloud & DevOps',
    classes: 'Classes 72–88',
    iconUrl: DEVICON('kubernetes'),
    description: 'Orchestrate containerized microservices with zero-downtime scaling.',
    topics: ['Pods & Services', 'Rolling Updates', 'Health Probes'],
  },
  {
    name: 'AWS',
    category: 'Cloud & DevOps',
    classes: 'Classes 65–90',
    iconUrl: DEVICON('amazonwebservices', 'plain-wordmark'),
    description: 'Deploy, scale, and monitor full-stack applications in cloud infrastructure.',
    topics: ['EC2 & S3 Storage', 'CloudFront & RDS', 'IAM & Security'],
  },
  {
    name: 'Linux',
    category: 'Cloud & DevOps',
    classes: 'Classes 50–90',
    iconUrl: DEVICON('linux'),
    description: 'Operate production servers, shell scripting, process managers, and SSH.',
    topics: ['Bash Scripting', 'Systemd & Logs', 'Server Hardening'],
  },

  // AI & Data
  {
    name: 'TensorFlow',
    category: 'AI & Data',
    classes: 'Classes 70–88',
    iconUrl: DEVICON('tensorflow'),
    description: 'Train and serve neural networks and machine learning models in production.',
    topics: ['Model Training', 'TensorFlow.js', 'Inference APIs'],
  },
  {
    name: 'PyTorch',
    category: 'AI & Data',
    classes: 'Classes 72–90',
    iconUrl: DEVICON('pytorch'),
    description: 'Build deep learning pipelines and fine-tuned AI workflows.',
    topics: ['Tensors & Autograd', 'Neural Architectures', 'Model Serving'],
  },
  {
    name: 'Pandas',
    category: 'AI & Data',
    classes: 'Classes 62–80',
    iconUrl: DEVICON('pandas'),
    description: 'Clean, transform, and analyze structured datasets for analytics apps.',
    topics: ['DataFrames', 'Time Series', 'ETL Pipelines'],
  },

  // Graphics & Design
  {
    name: 'Figma',
    category: 'Graphics & Design',
    classes: 'Classes 5–90',
    iconUrl: DEVICON('figma'),
    description: 'Design wireframes, interactive prototypes, and component design systems.',
    topics: ['Auto Layout', 'Design Tokens', 'Dev Handoff'],
  },
  {
    name: 'Adobe Photoshop',
    category: 'Graphics & Design',
    classes: 'Classes 7–30',
    iconUrl: DEVICON('photoshop'),
    description: 'Master photo retouching, social media creatives, and web visual assets.',
    topics: ['Layer Masking', 'Brand Creatives', 'Color Grading'],
  },
  {
    name: 'Adobe Illustrator',
    category: 'Graphics & Design',
    classes: 'Classes 10–35',
    iconUrl: DEVICON('illustrator'),
    description: 'Create crisp vector logos, custom icon sets, and scalable illustrations.',
    topics: ['Pen Tool & Vectors', 'Logo & Brand Identity', 'SVG Export'],
  },
  {
    name: 'Canva',
    category: 'Graphics & Design',
    classes: 'Classes 3–25',
    iconUrl: DEVICON('canva'),
    description: 'Produce rapid marketing graphics, pitch decks, and social templates.',
    topics: ['Brand Kits', 'Social Templates', 'Marketing Collateral'],
  },
  {
    name: 'Premiere Pro',
    category: 'Graphics & Design',
    classes: 'Classes 28–50',
    iconUrl: DEVICON('premierepro'),
    description: 'Edit promotional videos, YouTube content, and product walkthroughs.',
    topics: ['Timeline Editing', 'Audio & Captions', 'Social Reels'],
  },
  {
    name: 'After Effects',
    category: 'Graphics & Design',
    classes: 'Classes 32–55',
    iconUrl: DEVICON('aftereffects'),
    description: 'Animate motion graphics, UI micro-interactions, and Lottie web assets.',
    topics: ['Motion Graphics', 'Lottie Animations', 'Visual Effects'],
  },
  {
    name: 'Blender 3D',
    category: 'Graphics & Design',
    classes: 'Classes 45–70',
    iconUrl: DEVICON('blender'),
    description: 'Model and render 3D product visuals and interactive web scenes.',
    topics: ['3D Modeling', 'Lighting & Shaders', 'WebGL Exports'],
  },

  // Digital Marketing & SEO
  {
    name: 'SEO',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 15–45',
    IconComponent: TrendingUp,
    iconColor: '#10b981',
    description: 'Rank websites higher with technical SEO, keyword research, and Core Web Vitals.',
    topics: ['On-Page & Technical SEO', 'Keyword Strategy', 'Search Console Audits'],
  },
  {
    name: 'Digital Marketing',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 18–50',
    IconComponent: Megaphone,
    iconColor: '#f59e0b',
    description: 'Plan full-funnel digital campaigns, paid acquisition, and conversion optimization.',
    topics: ['Funnel Strategy', 'Meta & Google Ads', 'Landing Page CRO'],
  },
  {
    name: 'Social Media Marketing',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 20–48',
    IconComponent: Share2,
    iconColor: '#ec4899',
    description: 'Grow engaged audiences across Instagram, Facebook, LinkedIn, YouTube, and X.',
    topics: ['Content Calendars', 'Paid Social Targeting', 'Community Growth'],
  },
  {
    name: 'Content Marketing',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 22–52',
    IconComponent: FileText,
    iconColor: '#8b5cf6',
    description: 'Craft high-converting blog posts, storytelling, video scripts, and brand copy.',
    topics: ['Copywriting Frameworks', 'Editorial Strategy', 'Lead Magnets'],
  },
  {
    name: 'Google Analytics & Ads',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 24–55',
    iconUrl: DEVICON('google'),
    description: 'Measure user behavior, attribution, and ROI with GA4 and search campaigns.',
    topics: ['GA4 Event Tracking', 'Conversion Funnels', 'PPC Bidding'],
  },
  {
    name: 'Email & CRM Automation',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 26–58',
    IconComponent: Mail,
    iconColor: '#0ea5e9',
    description: 'Build automated onboarding drips, newsletters, and customer retention flows.',
    topics: ['Drip Campaigns', 'Audience Segmentation', 'A/B Subject Testing'],
  },
  {
    name: 'Growth Analytics',
    category: 'Digital Marketing & SEO',
    classes: 'Classes 30–60',
    IconComponent: BarChart3,
    iconColor: '#14b8a6',
    description: 'Turn traffic metrics into actionable growth experiments and retention insights.',
    topics: ['Cohort Analysis', 'Retention Metrics', 'A/B Experimentation'],
  },

  // Testing & QA
  {
    name: 'Jest',
    category: 'Testing & QA',
    classes: 'Classes 38–75',
    iconUrl: DEVICON('jest', 'plain'),
    description: 'Write fast unit and integration tests for JavaScript and React apps.',
    topics: ['Unit Assertions', 'Mocking & Spies', 'Coverage Reports'],
  },
  {
    name: 'Playwright',
    category: 'Testing & QA',
    classes: 'Classes 58–85',
    iconUrl: DEVICON('playwright'),
    description: 'Automate reliable end-to-end browser testing across Chromium, Firefox, WebKit.',
    topics: ['E2E Flows', 'Visual Assertions', 'CI Test Runners'],
  },
];

const CATEGORIES = [
  'All',
  'Frontend',
  'Backend & APIs',
  'Databases',
  'Mobile',
  'Cloud & DevOps',
  'AI & Data',
  'Graphics & Design',
  'Digital Marketing & SEO',
  'Testing & QA',
];

const WORK_DOMAINS = CATEGORIES.filter((c) => c !== 'All');
const DEFAULT_DOMAINS = ['Frontend', 'Backend & APIs'];

function getStoredDomains() {
  try {
    const raw = localStorage.getItem('wda-user-domains');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_DOMAINS;
}

function TechLogo({ tech }) {
  const [failed, setFailed] = useState(false);

  if (tech.IconComponent) {
    const Icon = tech.IconComponent;
    return <Icon className="h-7 w-7" style={{ color: tech.iconColor || '#059669' }} />;
  }

  if (failed || !tech.iconUrl) {
    return <Code2 className="h-7 w-7 text-emerald-600" />;
  }

  return (
    <img
      src={tech.iconUrl}
      alt={tech.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-8 w-8 object-contain"
    />
  );
}

export default function TechnologiesPage({ inDashboard = false }) {
  const { currentUser } = useAuth();
  const [userDomains, setUserDomains] = useState(getStoredDomains);
  const [viewScope, setViewScope] = useState(inDashboard ? 'my-domains' : 'all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  function toggleDomain(domain) {
    setUserDomains((prev) => {
      const exists = prev.includes(domain);
      const next = exists
        ? prev.length > 1
          ? prev.filter((d) => d !== domain)
          : prev
        : [...prev, domain];
      try {
        localStorage.setItem('wda-user-domains', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  const myDomainTechCount = TECH_CATALOG.filter((item) =>
    userDomains.includes(item.category)
  ).length;

  const filtered = TECH_CATALOG.filter((item) => {
    const matchesScope =
      !inDashboard || viewScope === 'all' || userDomains.includes(item.category);
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.topics.some((t) => t.toLowerCase().includes(q));
    return matchesScope && matchesCat && matchesQuery;
  });

  const visibleCategories =
    inDashboard && viewScope === 'my-domains'
      ? ['All', ...WORK_DOMAINS.filter((d) => userDomains.includes(d))]
      : CATEGORIES;

  const content = (
    <div className={inDashboard ? 'space-y-6' : 'space-y-8 py-4'}>
      {/* Header or Domain of Work Panel */}
      {inDashboard ? (
        <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50/90 border border-emerald-200/80 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Briefcase className="h-3.5 w-3.5" />
                Your Domain of Work
              </div>
              <h2 className="text-xl font-bold text-stone-900">
                Enrolled Domain Technologies ({myDomainTechCount} Tools)
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Select the domain(s) you are working in to see every technology, tool, and module
                included in your track.
              </p>
            </div>

            <div className="inline-flex rounded-xl glass-subtle p-1 self-start">
              <button
                type="button"
                onClick={() => {
                  setViewScope('my-domains');
                  setActiveCategory('All');
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewScope === 'my-domains'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                My Domains ({myDomainTechCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewScope('all');
                  setActiveCategory('All');
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  viewScope === 'all'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                All Domains ({TECH_CATALOG.length})
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {WORK_DOMAINS.map((domain) => {
              const enrolled = userDomains.includes(domain);
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => toggleDomain(domain)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    enrolled
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'glass-subtle text-stone-700 hover:bg-white/80'
                  }`}
                >
                  {enrolled ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                  {domain}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl glass-panel p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50/90 border border-emerald-200/80 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <Code2 className="h-3.5 w-3.5" />
              All-Domain Skills &amp; Tools ({TECH_CATALOG.length} Technologies)
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900">
              Technologies &amp; Skills You&apos;ll Master
            </h1>
            <p className="text-sm sm:text-base text-stone-600">
              Covering Web, Mobile, AI, Cloud, Graphics Design, Digital Marketing, SEO, Social Media,
              and Content Marketing across our structured curriculum.
            </p>
          </div>

          <Link
            to={currentUser ? '/tasks' : '/signup'}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors self-start lg:self-auto"
          >
            {currentUser ? 'Browse Class Tasks' : 'Start Learning Free'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      )}

      {/* Search & Category Filter */}
      <div className="rounded-2xl glass-panel p-4 sm:p-5 space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none z-10 absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search technologies, SEO, Photoshop, marketing..."
            className="w-full rounded-xl glass-input pl-10 pr-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {visibleCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'glass-subtle text-stone-700 hover:bg-white/80'
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Technology Cards */}
      <motion.div
        layout
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="col-span-full rounded-2xl glass-panel p-10 text-center text-sm text-stone-500"
            >
              No technologies matched &ldquo;{searchQuery}&rdquo;. Try another keyword or domain.
            </motion.div>
          ) : (
            filtered.map((tech, index) => (
              <motion.div
                layout
                key={tech.name}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(index * 0.02, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group flex flex-col justify-between rounded-2xl glass-panel p-6 hover:border-emerald-400/60 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.12 }}
                      transition={{ duration: 0.4 }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl glass-subtle p-2 shadow-sm"
                    >
                      <TechLogo tech={tech} />
                    </motion.div>
                    <span className="inline-flex items-center gap-1 rounded-lg glass-subtle px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      <Layers className="h-3 w-3" />
                      {tech.classes}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900">{tech.name}</h3>
                  <p className="text-xs font-semibold text-emerald-700 mt-0.5">{tech.category}</p>
                  <p className="text-sm text-stone-600 leading-relaxed mt-2.5 mb-4">
                    {tech.description}
                  </p>
                </div>

                <div className="rounded-xl glass-subtle p-3.5 space-y-1.5">
                  {tech.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2 text-xs text-stone-700">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );

  if (inDashboard) {
    return <DashboardShell title="Domain Technologies">{content}</DashboardShell>;
  }

  return content;
}
