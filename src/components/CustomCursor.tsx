import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [hovering, setHovering] = useState(false);
  
  // Real mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for the lagging Minecraft Pixel Sword
  const springConfig = { stiffness: 400, damping: 22 };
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
    <>
      {/* 1. Precise Core Pointer Dot (Yellow Glow) */}
      <div className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block">
        <motion.div
          className="w-2.5 h-2.5 -ml-[5px] -mt-[5px] bg-[#ffd500] rounded-full shadow-[0_0_8px_#ffd500]"
          style={{
            x: mouseX,
            y: mouseY,
          }}
        />
      </div>

      {/* 2. Minecraft Diamond Pixel Sword (Spring Physics Trail + Enchantment Glow) */}
      <div className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block">
        <motion.div
          className="w-10 h-10 -ml-2 -mt-8 select-none"
          style={{
            x: swordX,
            y: swordY,
            filter: hovering 
              ? 'drop-shadow(0 0 10px #00f0ff) drop-shadow(0 0 16px #ffd500)' 
              : 'drop-shadow(0 0 6px rgba(0, 240, 255, 0.6))',
          }}
          animate={{
            scale: hovering ? 1.4 : 1,
            rotate: hovering ? [-35, -10, -45] : -35,
          }}
          transition={{
            scale: { type: 'spring', stiffness: 400, damping: 20 },
            rotate: hovering 
              ? { repeat: Infinity, repeatType: 'reverse', duration: 0.25 }
              : { type: 'spring', stiffness: 300, damping: 20 }
          }}
        >
          {/* Authentic Minecraft Diamond Sword Pixel Art Vector */}
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full [image-rendering:pixelated]">
            {/* Blade Tip & Edge Highlights (Minecraft Diamond Cyan) */}
            <rect x="14" y="0" width="2" height="2" fill="#ffffff" />
            <rect x="12" y="2" width="2" height="2" fill="#55ffff" />
            <rect x="10" y="4" width="2" height="2" fill="#55ffff" />
            <rect x="8" y="6" width="2" height="2" fill="#55ffff" />
            <rect x="6" y="8" width="2" height="2" fill="#55ffff" />
            
            {/* Blade Inner Core & Dark Cyan Outline */}
            <rect x="12" y="0" width="2" height="2" fill="#00aaaa" />
            <rect x="14" y="2" width="2" height="2" fill="#00aaaa" />
            <rect x="10" y="2" width="2" height="2" fill="#00ffff" />
            <rect x="12" y="4" width="2" height="2" fill="#00aaaa" />
            <rect x="8" y="4" width="2" height="2" fill="#00ffff" />
            <rect x="10" y="6" width="2" height="2" fill="#00aaaa" />
            <rect x="6" y="6" width="2" height="2" fill="#00ffff" />
            <rect x="8" y="8" width="2" height="2" fill="#00aaaa" />
            
            {/* Crossguard (Iron / Dark Metal) */}
            <rect x="4" y="8" width="2" height="2" fill="#4a5568" />
            <rect x="6" y="10" width="2" height="2" fill="#2d3748" />
            <rect x="8" y="10" width="2" height="2" fill="#4a5568" />
            <rect x="10" y="8" width="2" height="2" fill="#2d3748" />
            
            {/* Handle / Hilt (Oak Wood Brown) */}
            <rect x="4" y="10" width="2" height="2" fill="#8b4513" />
            <rect x="2" y="12" width="2" height="2" fill="#5c2e0b" />
            
            {/* Pommel Gem Base */}
            <rect x="0" y="14" width="2" height="2" fill="#00aaaa" />
          </svg>
        </motion.div>
      </div>
    </>
  );
};
