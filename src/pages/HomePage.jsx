import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Box,
  Braces,
  CheckSquare,
  Clock,
  Cloud,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Palette,
  Rocket,
  Server,
  Star,
  Table2,
  Terminal,
  Trophy,
  Users,
  Webhook,
} from 'lucide-react';
import { technologies } from '../data/teamData';
import { ModernHeroSection } from '../components/ui/modern-hero-section';
import TestimonialsMarquee from '../components/ui/testimonials-with-marquee';

const TECH_ICONS = {
  fileCode: FileCode2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  server: Server,
  terminal: Terminal,
  database: Database,
  table: Table2,
  gitBranch: GitBranch,
  cloud: Cloud,
  box: Box,
  webhook: Webhook,
};

const FEATURES = [
  {
    title: 'Interactive Learning',
    icon: Rocket,
    description:
      'Learn by doing with hands-on projects, real-time feedback, and interactive coding challenges that make web development effective.',
  },
  {
    title: 'Flexible Schedule',
    icon: Clock,
    description:
      'Study at your own pace with 24/7 access to course materials, assignments, and support for working professionals and students.',
  },
  {
    title: 'Expert Mentorship',
    icon: Users,
    description:
      'Get guidance from industry professionals with years of experience at top tech companies and personalized feedback on every assignment.',
  },
  {
    title: 'Industry Recognition',
    icon: Award,
    description:
      'Earn verifiable credentials and build a production-grade portfolio that showcases your engineering skills to employers.',
  },
];

export default function HomePage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-stat', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.15,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-14 pb-6">
      <ModernHeroSection />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, value: '150+', label: 'Active Students' },
          { icon: BookOpen, value: '85+', label: 'Classes Available' },
          { icon: CheckSquare, value: '140+', label: 'Tasks Available' },
          { icon: Trophy, value: '95%', label: 'Success Rate' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="gsap-stat rounded-2xl glass-panel p-6 text-center"
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-emerald-600">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900">{stat.value}</h3>
              <p className="text-xs font-medium text-stone-500 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </section>

      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
            Why Choose Web Dev Academy
          </h2>
          <p className="text-sm text-stone-600">
            A structured learning environment built for modern full-stack engineering.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl glass-panel p-6"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900">{feat.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-stone-600">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-emerald-600 text-white mb-2">
            <Code2 className="h-5 w-5" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
            Technologies You&apos;ll Master
          </h2>
          <p className="text-sm text-stone-600">
            Core industry technologies covered across 90 structured classes.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="rounded-2xl glass-panel p-4 text-center hover:border-emerald-300/80 transition-colors"
            >
              <motion.img
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.15 }}
                transition={{ duration: 0.35 }}
                src={tech.iconUrl}
                alt={tech.name}
                loading="lazy"
                className="h-8 w-8 mx-auto mb-2.5 object-contain"
              />
              <h4 className="text-sm font-semibold text-stone-900">{tech.name}</h4>
              <p className="text-xs text-stone-500 mt-0.5">{tech.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Marquee */}
      <TestimonialsMarquee />

      {/* Bottom CTA Strip */}
      <section className="rounded-3xl glass-panel p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            Trusted by 150+ Active Students
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
            See what learners are building and saying
          </h2>
          <p className="text-sm text-stone-600">
            Explore student reviews, meet our instructors, or dive into the 90-class curriculum.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 rounded-xl glass-subtle px-5 py-3 text-sm font-semibold text-stone-800 hover:bg-white/85 transition-colors"
          >
            Student Reviews
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            Explore Curriculum
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
