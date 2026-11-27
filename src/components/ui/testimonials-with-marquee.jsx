import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { AnimatedTestimonials } from './testimonials-with-marquee-utils/animated-testimonials';

const DEFAULT_TESTIMONIALS = [
  {
    name: 'Tanvir Hasan',
    handle: 'Full-Stack Batch 12',
    rating: 5,
    description:
      'The structured 90-class task system helped me go from basic HTML to deploying full-stack apps. The feedback loop on every assignment is super practical.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Maliha Chowdhury',
    handle: 'Frontend Specialist Track',
    rating: 5,
    description:
      'Clean workspace, clear requirements, and real-world projects. Submitting tasks and tracking progress in the dashboard kept me consistent every week.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Ashikur Rahman',
    handle: 'Backend Engineering Student',
    rating: 5,
    description:
      'The backend tasks covering REST APIs, MongoDB, and authentication gave me the confidence to build my own production projects.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Nusrat Jahan',
    handle: 'Digital Marketing & SEO',
    rating: 4.5,
    description:
      'Loved having SEO, Social Media, and Content Marketing tasks organized alongside web fundamentals. Everything feels practical and career-focused.',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Farhan Ahmed',
    handle: 'Cloud & DevOps Track',
    rating: 5,
    description:
      'Docker, CI/CD, and cloud deployment modules turned intimidating concepts into step-by-step hands-on labs I could actually ship.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Sadia Islam',
    handle: 'Graphics & UI/UX Design',
    rating: 4.5,
    description:
      'From Figma Auto Layout to responsive Tailwind systems, the design-to-code workflow here bridged the gap for me.',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80',
  },
];

function getMergedTestimonials() {
  try {
    const raw = localStorage.getItem('academyReviews');
    if (raw) {
      const stored = JSON.parse(raw);
      if (Array.isArray(stored) && stored.length > 0) {
        const mapped = stored.slice(0, 6).map((r) => ({
          name: r.name,
          handle: r.course || r.role || 'Academy Student',
          rating: r.rating || 5,
          description: r.comment,
          image: r.image || '',
        }));
        const existingNames = new Set(mapped.map((m) => m.name.toLowerCase()));
        const extras = DEFAULT_TESTIMONIALS.filter(
          (d) => !existingNames.has(d.name.toLowerCase())
        );
        return [...mapped, ...extras];
      }
    }
  } catch {
    // fallback to default testimonials
  }
  return DEFAULT_TESTIMONIALS;
}

export default function TestimonialsMarquee() {
  const titleWords = 'Trusted by learners worldwide'.split(' ');
  const testimonials = useMemo(() => getMergedTestimonials(), []);

  return (
    <section className="relative w-full space-y-6">
      <div className="flex flex-col items-center gap-3 text-center pt-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
          {titleWords.map((word, index) => (
            <motion.span
              key={`title-${word}-${index}`}
              initial={{ opacity: 0, filter: 'blur(6px)', y: 12 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
                ease: 'easeInOut',
              }}
              className="mr-2 inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-sm sm:text-base text-stone-600 max-w-2xl px-4"
        >
          See what students, developers, and designers are saying about their experience across our
          90-class curriculum.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.25 }}
        className="w-full"
      >
        <AnimatedTestimonials data={testimonials} />
      </motion.div>
    </section>
  );
}
