import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';
import { BlockReveal } from './BlockReveal';
import { Magnetic } from './Magnetic';

export const HeroSection: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 400], [0, -30]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMousePos({ x, y });
  };

  const scrollTo = (id: string) => {
    sounds.playClick();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const splitAsymmetricText = (text: string, baseOffset = 0) => {
    return text.split('').map((char, idx) => {
      const offsetY = (idx % 3 === 0 ? -10 : idx % 2 === 0 ? 12 : -5) + baseOffset;
      const rotateDeg = idx % 2 === 0 ? 3.5 : -3.5;
      const animDelay = (idx * 0.15).toFixed(2) + 's';

      return (
        <span 
          key={idx} 
          className="ambient-bobbing"
          style={{ 
            animationDelay: animDelay,
            display: char === ' ' ? 'inline' : 'inline-block',
            marginRight: char === ' ' ? '0.75rem' : '0.04em'
          }}
        >
          <motion.span
            onMouseEnter={() => sounds.playHover()}
            initial={{ y: offsetY, rotate: rotateDeg }}
            whileHover={{
              scale: 1.5,
              y: offsetY - 28,
              rotate: idx % 2 === 0 ? 16 : -16,
              color: '#ffd500'
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }}
            className="inline-block cursor-pointer select-none transition-colors"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      );
    });
  };

  return (
    <section 
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-12 pb-24 px-8 sm:px-16 bg-[#05060a] text-white border-b border-white/10 flex flex-col justify-between overflow-hidden"
    >
      {/* Background Grid Lines */}
      <div className="pointer-events-none absolute inset-0 flex justify-between px-16 opacity-10">
        <div className="w-[1px] h-full bg-white transform -rotate-1"></div>
        <div className="w-[1px] h-full bg-white transform rotate-1"></div>
        <div className="w-[1px] h-full bg-white transform -rotate-2"></div>
        <div className="w-[1px] h-full bg-white transform rotate-2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-12">
        {/* Top Header Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-6 gap-4">
          <div className="flex items-center gap-3">
            <span className="font-syne font-bold text-white text-xl tracking-tight">
              PORTFOLIO // {PORTFOLIO_DATA.personal.name}
            </span>
            <span className="px-3 py-1 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded transform -rotate-2">
              {PORTFOLIO_DATA.personal.availability}
            </span>
          </div>
          <div className="text-slate-400 font-bold transform rotate-1">
            📍 {PORTFOLIO_DATA.personal.location}
          </div>
        </div>

        {/* Hero Title & Welcome Copy */}
        <motion.div 
          style={{
            rotateX: mousePos.y,
            rotateY: -mousePos.x,
            transformStyle: 'preserve-3d'
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-8 space-y-8">
            <motion.div style={{ y: titleY }} className="py-2 space-y-2">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold font-syne tracking-tighter leading-none uppercase text-white drop-shadow-2xl">
                <div className="pb-4">
                  <BlockReveal delay={0.1}>
                    {splitAsymmetricText("FULL-STACK &", 0)}
                  </BlockReveal>
                </div>
                <div className="text-yellow-400 pt-2">
                  <BlockReveal delay={0.25}>
                    {splitAsymmetricText("SOFTWARE DEVELOPER", 8)}
                  </BlockReveal>
                </div>
              </h1>
            </motion.div>

            <div className="space-y-4 pt-2 border-l-2 border-yellow-400/40 pl-6 transform -rotate-1">
              <BlockReveal delay={0.4}>
                <p className="text-slate-200 text-lg sm:text-xl font-sans leading-relaxed max-w-2xl">
                  {PORTFOLIO_DATA.personal.welcomeMessage}
                </p>
              </BlockReveal>
            </div>

            {/* Action Buttons with Magnetic Pull effect */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <Magnetic>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollTo('projects')}
                  className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-black font-bold font-mono text-xs uppercase tracking-widest shadow-2xl transition-colors cursor-pointer z-30 flex items-center gap-3"
                >
                  <span>SEE ALL PROJECTS & DETAILS</span>
                  <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>→</motion.span>
                </motion.button>
              </Magnetic>

              <Magnetic>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollTo('contact')}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 text-slate-200 font-mono text-xs uppercase tracking-widest border border-white/20 transition-colors cursor-pointer z-30"
                >
                  GET IN TOUCH WITH PRATEEK
                </motion.button>
              </Magnetic>
            </div>
          </div>

          {/* Quick Summary Card */}
          <div className="lg:col-span-4 font-mono text-xs space-y-4 bg-[#0e1017] p-6 border-2 border-yellow-400/60 shadow-2xl transform lg:rotate-2">
            <div className="text-yellow-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
              [ DEVELOPER OVERVIEW ]
            </div>

            <div className="space-y-2.5 text-slate-300">
              <div className="flex justify-between">
                <span>DEGREE:</span>
                <span className="text-white font-bold">BCA (DPG ITM)</span>
              </div>
              <div className="flex justify-between">
                <span>GRADUATION:</span>
                <span className="text-yellow-400 font-bold">Expected 2028</span>
              </div>
              <div className="flex justify-between">
                <span>INTERNSHIPS:</span>
                <span className="text-white font-bold">Zidio & Auspify & OIBSIP</span>
              </div>
              <div className="flex justify-between">
                <span>LOCATION:</span>
                <span className="text-slate-300 font-bold">Delhi NCR, India</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
