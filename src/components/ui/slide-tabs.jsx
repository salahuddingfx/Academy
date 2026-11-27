import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export function SlideTabs({ items = [] }) {
  const location = useLocation();
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const tabsRef = useRef([]);

  const selectedIndex = items.findIndex((item) =>
    item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
  );

  function moveCursorTo(index) {
    const el = tabsRef.current[index];
    if (!el) {
      setPosition((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const { width } = el.getBoundingClientRect();
    setPosition({
      left: el.offsetLeft,
      width,
      opacity: 1,
    });
  }

  useEffect(() => {
    if (selectedIndex >= 0) {
      moveCursorTo(selectedIndex);
    } else {
      setPosition((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [selectedIndex, items.length, location.pathname]);

  const activeVisualIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex;

  return (
    <ul
      onMouseLeave={() => {
        setHoveredIndex(null);
        if (selectedIndex >= 0) {
          moveCursorTo(selectedIndex);
        } else {
          setPosition((prev) => ({ ...prev, opacity: 0 }));
        }
      }}
      className="relative flex w-fit items-center rounded-full glass-subtle p-1"
    >
      {items.map((item, i) => {
        const isHighlighted = activeVisualIndex === i;
        return (
          <Tab
            key={item.to}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            to={item.to}
            isHighlighted={isHighlighted}
            onHover={() => {
              setHoveredIndex(i);
              moveCursorTo(i);
            }}
          >
            {item.label}
          </Tab>
        );
      })}

      <Cursor position={position} />
    </ul>
  );
}

const Tab = React.forwardRef(function Tab({ children, to, isHighlighted, onHover }, ref) {
  return (
    <li
      ref={ref}
      onMouseEnter={onHover}
      className="relative z-10 block"
    >
      <Link
        to={to}
        className={`block cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 lg:px-4 lg:py-2 lg:text-sm ${
          isHighlighted ? 'text-white' : 'text-stone-700 hover:text-stone-900'
        }`}
      >
        {children}
      </Link>
    </li>
  );
});

function Cursor({ position }) {
  return (
    <motion.li
      animate={{ ...position }}
      transition={{ type: 'spring', stiffness: 360, damping: 26, mass: 0.85 }}
      className="pointer-events-none absolute z-0 h-7 rounded-full bg-emerald-600 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_12px_rgba(5,150,105,0.28)] lg:h-9"
    />
  );
}

export default SlideTabs;
