import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, ShieldCheck, Terminal } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const PEEPS = [
  '381d6479-f5b5-49ca-82f3-474c87c62996',
  '9df39fca-20db-4273-bf7e-488d04a13321',
  '3c8ee64a-67b3-4a2c-84d5-c665c725e7c5',
  '3ccafa92-f479-4885-a6fb-0af92993b7f6',
  '735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0',
  '3f775475-8920-4f55-b7c1-16bf192a0b1f',
  'b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca',
  '4bd0452d-b321-4488-b57a-0c52dc73ceb1',
  '5d3553c5-a46f-4238-bcb5-02ff60b0f907',
  '6669baf9-e6d8-476b-abd4-e3d52517aee8',
  '2a2fffcb-9e4e-4610-a2ec-c2c334e29001',
  '742a5c0b-c77f-4ab3-96eb-dbca387f5ff8',
  'da0b3073-d6fd-46d2-a1f6-747fbfedf2b1',
  'd9738cd5-9685-47c4-9eab-e004c4d83776',
  '706557e0-8408-4b07-bcab-2968cf4c493e',
].map((id) => `https://floo.design/api/a/${id}.svg`);

const HERO_PHRASES = [
  'actually ships.',
  'gets you hired.',
  'scales cleanly.',
  'solves real problems.',
];

const WORKSPACE_PROJECTS = [
  'responsive portfolio',
  'RESTful API',
  'React dashboard',
  'real-time chat app',
  'e-commerce store',
  'task manager',
];

export function ModernHeroSection() {
  const { currentUser } = useAuth();
  const crowdRef = useRef(null);
  const thingRef = useRef(null);
  const [heroPhrase, setHeroPhrase] = useState(HERO_PHRASES[0]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);

    const updateMotion = () => setReducedMotion(media.matches);
    media.addEventListener('change', updateMotion);
    return () => media.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setHeroPhrase(HERO_PHRASES[0]);
      return;
    }

    let phraseIdx = 0;
    let charIdx = HERO_PHRASES[0].length;
    let deleting = false;
    let holdTicks = 24;

    const interval = setInterval(() => {
      const target = HERO_PHRASES[phraseIdx];
      if (holdTicks > 0) {
        holdTicks -= 1;
        return;
      }

      if (!deleting) {
        charIdx += 1;
        setHeroPhrase(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          deleting = true;
          holdTicks = 22;
        }
      } else {
        charIdx -= 1;
        setHeroPhrase(target.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % HERO_PHRASES.length;
          holdTicks = 4;
        }
      }
    }, 65);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    const crowd = crowdRef.current;
    const output = thingRef.current;
    if (!crowd || !output) return;

    let ti = 0;
    let ci = WORKSPACE_PROJECTS[0].length;
    let deleting = false;
    output.textContent = WORKSPACE_PROJECTS[0];

    let typingInterval;
    if (!reducedMotion) {
      typingInterval = setInterval(() => {
        const word = WORKSPACE_PROJECTS[ti];
        if (!deleting) {
          ci += 1;
          if (ci > word.length) {
            deleting = true;
            ci = word.length + 8;
          }
        } else {
          ci -= 1;
          if (ci < 0) {
            deleting = false;
            ti = (ti + 1) % WORKSPACE_PROJECTS.length;
            ci = 0;
          }
        }

        output.textContent = word.slice(0, Math.max(0, Math.min(ci, word.length)));
      }, 70);
    }

    const people = [];
    let mx = 0;
    let tx = 0;
    let last = performance.now();
    let frame;

    const place = (person, anywhere = false) => {
      person.t = 31 + Math.random() * 54;
      const width = 120 + (person.t - 31.8) * 2.1;

      person.dir = Math.random() < 0.5 ? 1 : -1;
      person.speed = 96 / (10 + Math.random() * 26);
      person.x = anywhere ? -5 + Math.random() * 110 : person.dir > 0 ? -5 : 104;
      person.depth = (person.t - 31) / 54;

      person.wrapper.style.cssText = `
        top:${person.t.toFixed(2)}%;
        width:${width.toFixed(1)}px;
        height:${(width * 1.35).toFixed(1)}px;
        z-index:${Math.floor(person.t)};
      `;

      person.image.src = PEEPS[Math.floor(Math.random() * PEEPS.length)];
      person.image.style.filter = `blur(${Math.max(0.04, (78 - person.t) * 0.04).toFixed(2)}px)`;
      person.image.style.transform = `scaleX(${person.dir})`;
    };

    for (let i = 0; i < 48; i += 1) {
      const wrapper = document.createElement('div');
      wrapper.className = 'absolute left-0 will-change-transform opacity-75';

      const element = document.createElement('div');
      element.className = 'h-full w-full will-change-transform [backface-visibility:hidden]';

      const img = document.createElement('img');
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      img.className = 'block h-full w-full';

      element.appendChild(img);
      wrapper.appendChild(element);
      crowd.appendChild(wrapper);

      const person = { wrapper, element, image: img };
      place(person, true);
      people.push(person);
    }

    const handlePointerMove = (event) => {
      tx = event.clientX / window.innerWidth - 0.5;
    };

    window.addEventListener('pointermove', handlePointerMove);

    const animate = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      mx += (tx - mx) * 0.06;

      people.forEach((person) => {
        if (!reducedMotion) {
          person.x += person.dir * person.speed * dt;
          if (person.x > 104 || person.x < -6) {
            place(person);
          }
        }

        person.element.style.transform = `translate3d(calc(-50% + ${person.x.toFixed(2)}vw), -50%, 0)`;
        person.wrapper.style.transform = `translate3d(${(-mx * person.depth * 3).toFixed(2)}vw, 0, 0)`;
      });

      if (!reducedMotion) {
        frame = requestAnimationFrame(animate);
      }
    };

    if (!reducedMotion) {
      frame = requestAnimationFrame(animate);
    }

    return () => {
      clearInterval(typingInterval);
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handlePointerMove);
      crowd.innerHTML = '';
    };
  }, [reducedMotion]);

  const primaryHref = currentUser ? '/dashboard' : '/signup';
  const workspaceHref = currentUser ? '/tasks' : '/login?next=%2Ftasks';

  return (
    <section className="relative isolate w-screen left-1/2 -translate-x-1/2 overflow-hidden px-4 pt-4 pb-32 sm:px-6 sm:pt-8 sm:pb-40 text-center">
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="animate-rise inline-flex items-center gap-2 rounded-full bg-emerald-50/90 backdrop-blur-md border border-emerald-200/80 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-emerald-700 mb-4">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          Modern Web Engineering &amp; Coding Workspaces
        </div>

        <h1 className="animate-rise text-[clamp(32px,5.8vw,80px)] font-extrabold leading-[1.04] tracking-tight text-stone-900">
          Build from what
          <br />
          <span className="relative inline-block min-w-[2ch] text-emerald-700">
            {heroPhrase || '\u00A0'}
            <span className="ml-1 inline-block h-[0.82em] w-[3px] animate-caret-blink bg-emerald-600 align-[-0.06em] rounded-full" />
            <svg
              viewBox="0 0 520 22"
              preserveAspectRatio="none"
              className="absolute -bottom-3 left-[-1%] h-5 w-[102%] overflow-visible"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M6 14C120 4 300 3 514 12"
                className="animate-underline-draw fill-none stroke-[5] stroke-emerald-600 [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:1]"
              />
            </svg>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl animate-rise text-base sm:text-lg leading-relaxed text-stone-600">
          Master HTML, CSS, JavaScript, React, and backend architecture across 90 guided classes.
          Code in structured workspaces, submit assignments, and track your engineering growth.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex animate-rise flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            to={primaryHref}
            className="group relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-emerald-600 px-8 text-base font-semibold text-white shadow-md hover:bg-emerald-700 transition-colors"
          >
            <span className="absolute inset-y-0 -left-[60%] w-[40%] skew-x-[-20deg] animate-button-sweep bg-white/30" />
            <span className="relative">
              {currentUser ? 'Open Dashboard' : 'Start Learning'}
            </span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            to="/about"
            className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl glass-subtle px-7 text-base font-semibold text-stone-800 hover:bg-white/85 transition-colors"
          >
            <Play className="h-4 w-4 fill-emerald-600 text-emerald-600" />
            See how it works
          </Link>
        </div>

        {/* Interactive Coding Workspace Composer */}
        <div className="relative mx-auto mt-8 w-full max-w-xl animate-rise">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
            Open a workspace. Ship your next project.
          </h2>
          <p className="mb-4 mt-1.5 text-sm text-stone-500">
            Select from 90 structured coding modules or jump straight into your active tasks.
          </p>

          <div className="rounded-2xl glass-panel p-3 pl-4 text-left ring-1 ring-emerald-500/20">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700">
                <Terminal className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1 text-sm sm:text-base text-stone-500">
                Let&apos;s build a{' '}
                <strong ref={thingRef} className="font-semibold text-stone-900">
                  responsive portfolio
                </strong>
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-caret-blink bg-emerald-600 align-middle" />
              </div>

              <Link
                to={workspaceHref}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                Start
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Animated walking developer characters (full-bleed 100vw edge-to-edge) */}
      <div
        ref={crowdRef}
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-screen z-[1] h-44 sm:h-52 overflow-hidden"
        aria-hidden="true"
      />
    </section>
  );
}

export default ModernHeroSection;
