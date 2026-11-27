import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Code2,
  Compass,
  Layers,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
} from 'lucide-react';

const PILLARS = [
  {
    title: 'Task Management',
    icon: CheckSquare,
    description:
      'Submit your homework assignments, track progress, and manage your learning journey across 90 structured classes.',
  },
  {
    title: 'Easy Submission',
    icon: UploadCloud,
    description:
      'Upload completed assignments with drag-and-drop functionality, attach project notes, and receive instant confirmation.',
  },
  {
    title: 'Progress Tracking',
    icon: BarChart3,
    description:
      'Monitor your learning velocity with live completion metrics, pending task counts, and visual progress indicators.',
  },
];

const ROADMAP_PHASES = [
  {
    phase: 'Phase 01',
    classes: 'Classes 1 – 30',
    title: 'Web Foundations & Modern UI',
    icon: Code2,
    topics: [
      'Semantic HTML5 & Accessibility',
      'CSS3 Flexbox, Grid & Responsive Design',
      'JavaScript ES6+, DOM & Async Flows',
      'Interactive Portfolio & To-Do Apps',
    ],
  },
  {
    phase: 'Phase 02',
    classes: 'Classes 31 – 60',
    title: 'Frontend Engineering & APIs',
    icon: Layers,
    topics: [
      'Component Architecture with React',
      'State Management, Hooks & Routing',
      'REST API Integration & Weather/Chat Apps',
      'UI/UX Systems & Performance Tuning',
    ],
  },
  {
    phase: 'Phase 03',
    classes: 'Classes 61 – 90',
    title: 'Full-Stack & Production Scale',
    icon: Server,
    topics: [
      'Node.js, Express & RESTful Backends',
      'MongoDB, SQL & Authentication (JWT)',
      'Docker, Cloud Deployment & CI/CD',
      'Capstone Full-Stack Production Apps',
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Create Your Student Profile',
    detail: 'Sign up in seconds to unlock your personal Student Dashboard and submission history.',
  },
  {
    step: '02',
    title: 'Explore Classes 1–90',
    detail: 'Search any class number, inspect step-by-step requirements, and review due dates.',
  },
  {
    step: '03',
    title: 'Build & Submit Work',
    detail: 'Write clean code in your workspace and upload your deliverables via drag-and-drop.',
  },
  {
    step: '04',
    title: 'Track & Grow',
    detail: 'Monitor your completion percentage, review submissions, and level up your portfolio.',
  },
];

const FAQS = [
  {
    q: 'Who is Web Dev Academy built for?',
    a: 'Beginners starting from HTML/CSS as well as intermediate developers looking to master full-stack React, Node.js, and production workflows.',
  },
  {
    q: 'How are tasks organized?',
    a: 'Every class from 1 to 90 includes targeted assignments with clear requirements, difficulty levels, and submission tracking.',
  },
  {
    q: 'Can I track my submitted assignments?',
    a: 'Yes. Your Student Dashboard stores your submission history, timestamps, file details, and overall completion progress.',
  },
  {
    q: 'How can I get help if I get stuck?',
    a: 'Use the floating Support Chat button on the bottom-right anytime, or reach out directly through the Contact page.',
  },
];

export default function AboutPage() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.48,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="space-y-16 py-4">
      {/* Intro & Mission */}
      <section className="about-reveal rounded-3xl glass-panel p-6 sm:p-10 lg:p-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50/90 border border-emerald-200/80 px-3.5 py-1 text-xs font-semibold text-emerald-700">
            <Compass className="h-3.5 w-3.5" />
            Our Mission &amp; Platform
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Built to turn learners into production-ready web engineers.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-stone-600">
            Web Dev Academy is a structured homework submission and project-based learning portal.
            Instead of passive video watching, every concept is reinforced through hands-on coding
            tasks across 90 progressive classes.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              Join Academy
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 rounded-xl glass-subtle px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-white/85 transition-colors"
            >
              Read Student Reviews
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-stone-200/70 pt-8">
          {[
            { icon: BookOpen, value: '90', label: 'Structured Classes' },
            { icon: CheckSquare, value: '260+', label: 'Coding Assignments' },
            { icon: Users, value: '6', label: 'Industry Mentors' },
            { icon: Award, value: '95%', label: 'Completion Success' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-2xl glass-subtle p-4">
                <Icon className="h-5 w-5 text-emerald-600 mb-2" />
                <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
                <p className="text-xs text-stone-500 mt-0.5">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">Core Platform Pillars</h2>
          <p className="text-sm text-stone-600">
            Everything students need to practice, submit, and measure engineering progress.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.16 }}
                className="about-reveal rounded-2xl glass-panel p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 90-Class Curriculum Roadmap */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
            90-Class Learning Roadmap
          </h2>
          <p className="text-sm text-stone-600">
            A clear three-stage progression from fundamentals to full-stack deployment.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {ROADMAP_PHASES.map((phase) => {
            const Icon = phase.icon;
            return (
              <div key={phase.phase} className="about-reveal rounded-2xl glass-panel p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-emerald-50/90 border border-emerald-200/80 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    {phase.phase} &middot; {phase.classes}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-stone-900">{phase.title}</h3>
                <ul className="space-y-2">
                  {phase.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-sm text-stone-600">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="rounded-3xl glass-panel p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">How the Portal Works</h2>
            <p className="text-sm text-stone-600 mt-1">
              Four simple steps from enrollment to portfolio-ready projects.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl glass-subtle px-3.5 py-1.5 text-xs font-semibold text-emerald-700 self-start">
            <ShieldCheck className="h-4 w-4" />
            Verified Workflow
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="rounded-2xl glass-subtle p-5 space-y-2">
              <span className="inline-block text-xs font-extrabold tracking-wider text-emerald-700">
                STEP {item.step}
              </span>
              <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-stone-600">
            Quick answers about classes, submissions, and student support.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((faq) => (
            <div key={faq.q} className="rounded-2xl glass-panel p-6 space-y-2">
              <h3 className="flex items-start gap-2 text-base font-bold text-stone-900">
                <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 mt-1" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed pl-6">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">Ready to start building?</h3>
              <p className="text-xs text-stone-600">
                Create your account or contact our instructors for guidance.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/team"
              className="rounded-xl glass-subtle px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-white/85 transition-colors"
            >
              Meet Our Team
            </Link>
            <Link
              to="/contact"
              className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
