import { useEffect, useRef } from 'react';

const randomColors = (count) =>
  new Array(count)
    .fill(0)
    .map(() => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));

export function TubesCursor() {
  const canvasRef = useRef(null);
  const appRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    const initTimer = setTimeout(() => {
      import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')
        .then((module) => {
          if (disposed || !canvasRef.current) return;
          const createTubes = module.default;
          const app = createTubes(canvasRef.current, {
            tubes: {
              colors: ['#059669', '#10b981', '#34d399'],
              lights: {
                intensity: 160,
                colors: ['#6ee7b7', '#10b981', '#f5f5f4', '#047857'],
              },
            },
          });
          appRef.current = app;
        })
        .catch((err) => {
          console.error('Failed to load TubesCursor module:', err);
        });
    }, 100);

    const handleGlobalClick = () => {
      if (appRef.current?.tubes) {
        appRef.current.tubes.setColors(randomColors(3));
        appRef.current.tubes.setLightsColors(randomColors(4));
      }
    };

    window.addEventListener('click', handleGlobalClick);

    return () => {
      disposed = true;
      clearTimeout(initTimer);
      window.removeEventListener('click', handleGlobalClick);
      if (appRef.current && typeof appRef.current.dispose === 'function') {
        appRef.current.dispose();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-screen w-screen mix-blend-screen"
    />
  );
}

export default TubesCursor;
