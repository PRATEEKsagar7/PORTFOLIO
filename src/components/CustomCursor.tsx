import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [hovering, setHovering] = useState(false);
  
  // Real mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for the lagging outer ring
  const springConfig = { stiffness: 350, damping: 25 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* 1. Inner Core Point (Yellow, Instant Response - Centered with negative margin) */}
      <div className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block">
        <motion.div
          className="w-2.5 h-2.5 -ml-[5px] -mt-[5px] bg-[#ffd500] rounded-full shadow-[0_0_8px_#ffd500]"
          style={{
            x: mouseX,
            y: mouseY,
          }}
        />
      </div>

      {/* 2. Outer Lagging Ring (Matches Site Theme - Centered with negative margin) */}
      <div className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block">
        <motion.div
          className="w-8 h-8 -ml-4 -mt-4 rounded-full border-2 border-[#ffd500]"
          style={{
            x: ringX,
            y: ringY,
            scale: hovering ? 1.6 : 1,
            borderColor: hovering ? '#f97316' : '#ffd500',
            backgroundColor: hovering ? 'rgba(255, 213, 0, 0.12)' : 'rgba(255, 213, 0, 0)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />
      </div>
    </>
  );
};
