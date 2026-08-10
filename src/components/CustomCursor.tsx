import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [hovering, setHovering] = useState(false);
  
  // Real mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Snappy spring config for responsive cursor movement
  const springConfig = { stiffness: 600, damping: 30 };
  const swordX = useSpring(mouseX, springConfig);
  const swordY = useSpring(mouseY, springConfig);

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
    <div className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block">
      <motion.div
        className="w-6 h-6 -ml-1 -mt-1 select-none origin-top-left"
        style={{
          x: swordX,
          y: swordY,
          filter: hovering 
            ? 'drop-shadow(0 0 8px #00f0ff) drop-shadow(0 0 12px #ffd500)' 
            : 'drop-shadow(0 0 4px rgba(0, 240, 255, 0.5))',
        }}
        animate={{
          scale: hovering ? 1.3 : 1,
          rotate: hovering ? [-45, -20, -45] : -45,
        }}
        transition={{
          scale: { type: 'spring', stiffness: 500, damping: 22 },
          rotate: hovering 
            ? { repeat: Infinity, repeatType: 'reverse', duration: 0.2 }
            : { type: 'spring', stiffness: 400, damping: 25 }
        }}
      >
        {/* Crisp 24px Minecraft Diamond Sword Cursor aligned to top-left tip */}
        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full [image-rendering:pixelated]">
          {/* Blade Tip & Highlights */}
          <rect x="0" y="0" width="2" height="2" fill="#ffffff" />
          <rect x="2" y="2" width="2" height="2" fill="#55ffff" />
          <rect x="4" y="4" width="2" height="2" fill="#55ffff" />
          <rect x="6" y="6" width="2" height="2" fill="#55ffff" />
          <rect x="8" y="8" width="2" height="2" fill="#55ffff" />
          
          {/* Blade Body & Dark Cyan Edge */}
          <rect x="2" y="0" width="2" height="2" fill="#00aaaa" />
          <rect x="0" y="2" width="2" height="2" fill="#00aaaa" />
          <rect x="4" y="2" width="2" height="2" fill="#00ffff" />
          <rect x="2" y="4" width="2" height="2" fill="#00aaaa" />
          <rect x="6" y="4" width="2" height="2" fill="#00ffff" />
          <rect x="4" y="6" width="2" height="2" fill="#00aaaa" />
          <rect x="8" y="6" width="2" height="2" fill="#00ffff" />
          <rect x="6" y="8" width="2" height="2" fill="#00aaaa" />
          
          {/* Crossguard */}
          <rect x="10" y="8" width="2" height="2" fill="#4a5568" />
          <rect x="8" y="10" width="2" height="2" fill="#2d3748" />
          <rect x="6" y="10" width="2" height="2" fill="#4a5568" />
          <rect x="10" y="6" width="2" height="2" fill="#2d3748" />
          
          {/* Hilt / Handle */}
          <rect x="10" y="10" width="2" height="2" fill="#8b4513" />
          <rect x="12" y="12" width="2" height="2" fill="#5c2e0b" />
          
          {/* Pommel Gem */}
          <rect x="14" y="14" width="2" height="2" fill="#00aaaa" />
        </svg>
      </motion.div>
    </div>
  );
};
