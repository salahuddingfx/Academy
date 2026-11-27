import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';

const RING_SIZES = [300, 372, 452, 542, 644, 758, 884, 1000];

const PORTAL_CSS = `
.wda-portal {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100vh - 96px);
  width: 100%;
  overflow: visible;
  color: #1c1917;
  --tx: 0px;
  --ty: 0px;
}

.wda-portal .wda-glow {
  pointer-events: none;
  position: absolute;
  left: 50%;
  top: 50%;
  width: 620px;
  height: 620px;
  margin: -310px 0 0 -310px;
  border-radius: 9999px;
  background: rgba(5, 150, 105, 0.09);
  filter: blur(90px);
  transform: translate3d(var(--tx), var(--ty), 0);
  transition: background 0.5s ease, transform 0.2s ease-out;
  z-index: 0;
}

.wda-portal.is-hovering .wda-glow {
  background: rgba(5, 150, 105, 0.16);
}

.wda-portal .wda-rings {
  pointer-events: none;
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(1400px, 150vw);
  height: min(1400px, 150vw);
  transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty)));
  z-index: 0;
}

.wda-portal .wda-rings circle.base {
  fill: none;
  stroke: rgba(28, 25, 23, 0.07);
  stroke-width: 1.5;
}

.wda-portal .wda-rings circle.arc {
  fill: none;
  stroke: #059669;
  stroke-width: 2.2;
  stroke-linecap: round;
  opacity: 0.45;
  transform-origin: 1000px 1000px;
  animation: wda-orbit var(--duration, 40s) linear infinite;
  transition: opacity 0.4s ease;
}

.wda-portal .wda-rings circle.arc.reverse {
  animation-direction: reverse;
  opacity: 0.3;
}

.wda-portal.is-hovering .wda-rings circle.arc {
  opacity: 0.85;
}

.wda-portal .wda-rings circle.wave {
  fill: none;
  stroke: rgba(5, 150, 105, 0.22);
  stroke-width: 2;
  transform-origin: 1000px 1000px;
  animation: wda-wave 7s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.wda-portal .wda-rings circle.wave-b {
  animation-delay: -3.5s;
}

.wda-portal.is-hovering .wda-rings circle.wave {
  stroke: rgba(5, 150, 105, 0.4);
  animation-duration: 4.5s;
}

.wda-portal .wda-rise {
  animation: wda-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.wda-portal .wda-primary {
  position: relative;
  overflow: hidden;
}

.wda-portal .wda-primary::after {
  content: "";
  position: absolute;
  inset: 0;
  left: -50%;
  width: 45%;
  transform: skewX(-20deg);
  background: rgba(255, 255, 255, 0.28);
  animation: wda-sweep 3.4s ease-in-out infinite;
}

@keyframes wda-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}

@keyframes wda-orbit {
  to {
    transform: rotate(360deg);
  }
}

@keyframes wda-wave {
  0% {
    transform: scale(1);
    opacity: 0;
  }
  12% {
    opacity: 0.9;
  }
  100% {
    transform: scale(3.3);
    opacity: 0;
  }
}

@keyframes wda-sweep {
  0%, 60% {
    left: -50%;
  }
  100% {
    left: 130%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wda-portal .wda-rings circle.arc,
  .wda-portal .wda-rings circle.wave,
  .wda-portal .wda-primary::after {
    animation: none;
  }
}
`;

export function ProAuthPortal({
  title,
  subtitle,
  switchPrompt,
  switchLabel,
  switchTo,
  hovering,
  children,
}) {
  const portalRef = useRef(null);

  useEffect(() => {
    const portal = portalRef.current;
    if (!portal) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let frame;
    let px = 0;
    let py = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (event) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const animate = () => {
      px += (targetX - px) * 0.05;
      py += (targetY - py) * 0.05;

      portal.style.setProperty('--tx', `${px * -14}px`);
      portal.style.setProperty('--ty', `${py * -10}px`);

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={portalRef} className={`wda-portal ${hovering ? 'is-hovering' : ''}`}>
      <style>{PORTAL_CSS}</style>

      <div className="wda-glow" />

      <svg className="wda-rings" viewBox="0 0 2000 2000" aria-hidden="true">
        <circle className="wave" cx="1000" cy="1000" r="300" />
        <circle className="wave wave-b" cx="1000" cy="1000" r="300" />

        {RING_SIZES.map((radius, index) => {
          const length = 9 + (index % 3) * 5;
          return (
            <React.Fragment key={radius}>
              <circle className="base" cx="1000" cy="1000" r={radius} />
              <circle
                className={`arc ${index % 2 ? 'reverse' : ''}`}
                cx="1000"
                cy="1000"
                r={radius}
                pathLength="100"
                strokeDasharray={`${length} ${100 - length}`}
                style={{
                  '--duration': `${38 + index * 12}s`,
                  animationDelay: `${-index * 7.3}s`,
                }}
              />
            </React.Fragment>
          );
        })}
      </svg>

      {/* Main Auth Column (no nested box or duplicate header) */}
      <div className="relative z-10 mx-auto w-full max-w-[400px] px-4 py-6">
        <div className="wda-rise text-center mb-6">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md">
            <Code2 className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">{title}</h1>
          <p className="mt-1.5 text-sm text-stone-500">{subtitle}</p>
        </div>

        <div className="wda-rise">{children}</div>

        <p className="wda-rise mt-6 text-center text-xs sm:text-sm text-stone-500">
          {switchPrompt}{' '}
          <Link
            to={switchTo}
            className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800"
          >
            {switchLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ProAuthPortal;
