import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function SmoothCursor() {
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 380, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 380, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      const interactive =
        target instanceof Element &&
        Boolean(target.closest('a, button, input, textarea, select, [role="button"], label'));
      setIsPointer(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">
      {/* Outer trailing emerald ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isPointer ? 1.55 : 1,
          opacity: isPointer ? 0.85 : 0.55,
        }}
        transition={{ duration: 0.15 }}
        className="-ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-emerald-600/80 bg-emerald-500/10 backdrop-blur-[1px]"
      />
      {/* Crisp center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: isPointer ? 0.6 : 1 }}
        transition={{ duration: 0.12 }}
        className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-emerald-600"
      />
    </div>
  );
}

export default SmoothCursor;
