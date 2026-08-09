import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';
import { BlockReveal } from './BlockReveal';

export const ProjectsSection: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    sounds.playClick();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const splitAsymmetricText = (text: string) => {
    return text.split('').map((char, idx) => {
      const offsetY = idx % 2 === 0 ? -4 : 6;
      const rotateDeg = idx % 2 === 0 ? 2 : -2;
      const animDelay = (idx * 0.12).toFixed(2) + 's';
      return (
        <span
          key={idx}
          className="ambient-bobbing"
          style={{
            animationDelay: animDelay,
            display: char === ' ' ? 'inline' : 'inline-block',
            marginRight: char === ' ' ? '0.5rem' : '0.02em'
          }}
        >
          <motion.span
            onMouseEnter={() => sounds.playHover()}
            initial={{ y: offsetY, rotate: rotateDeg }}
            whileHover={{
              scale: 1.45,
              y: offsetY - 20,
              rotate: idx % 2 === 0 ? 12 : -12,
              color: '#facc15'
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
    <section id="projects" className="py-24 px-8 sm:px-16 bg-[#0e1017] border-b border-white/10 relative overflow-hidden">
      {/* Grid Lines */}
      <div className="pointer-events-none absolute inset-0 flex justify-between px-16 opacity-10">
        <div className="w-[1px] h-full bg-white"></div>
        <div className="w-[1px] h-full bg-white"></div>
        <div className="w-[1px] h-full bg-white"></div>
      </div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Asymmetric Section Header */}
        <div className="border-b border-slate-800 pb-6">
          <div className="space-y-3">
            <div className="text-xs font-mono text-yellow-400 tracking-widest uppercase">
              SECTION 04 // SHIPPED PROJECTS SHOWCASE
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold font-syne text-white uppercase tracking-tight">
              <BlockReveal boxColor="#f97316" secondBoxColor="#ffd500">
                {splitAsymmetricText("FEATURED SOFTWARE CASE STUDIES")}
              </BlockReveal>
            </h2>
          </div>
        </div>

        {/* 3D Flipping Card Grid with Asymmetrical Slant offsets & ambient bobbing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PORTFOLIO_DATA.projects.map((p, idx) => {
            const isFlipped = flippedCards[p.id];
            const offsets = [
              'mt-0 transform -rotate-1',
              'mt-0 md:mt-10 transform rotate-1',
              'mt-0 md:-mt-4 transform -rotate-1',
              'mt-0 md:mt-6 transform rotate-2'
            ];
            const floatDelay = (idx * 0.3).toFixed(2) + 's';
            return (
              <div 
                key={p.id}
                onClick={() => toggleCard(p.id)}
                onMouseEnter={() => sounds.playHover()}
                className={`group flip-card-container cursor-pointer min-h-[460px] w-full ambient-bobbing ${offsets[idx % 4]} ${isFlipped ? 'is-flipped' : ''}`}
                style={{ animationDelay: floatDelay }}
              >
                <div className="flip-card-inner w-full h-full">
                  
                  {/* Front Side */}
                  <div className="flip-card-front bg-[#121520] border-2 border-slate-800 group-hover:border-yellow-400 p-6 flex flex-col justify-between shadow-2xl transition-colors w-full h-full">
                    <div>
                      <div className="flex justify-between font-mono text-xs text-yellow-400 pb-3 border-b border-slate-800">
                        <span>{p.code}</span>
                        <span className="truncate max-w-[140px]">{p.category}</span>
                      </div>

                      <div className="py-6 text-center space-y-3">
                        <div className="text-5xl font-bold font-syne text-white group-hover:scale-110 transition-transform">
                          {p.symbol}
                        </div>
                        <h3 className="text-lg font-bold font-syne text-white tracking-wide leading-snug">
                          {p.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-sans leading-relaxed pt-1">
                          {p.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="p-2 bg-black font-mono text-xs text-yellow-400 font-bold border border-slate-800 text-center uppercase tracking-wider truncate">
                        {p.metrics[0].value} | {p.metrics[1].value}
                      </div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                        {p.techStack.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/10 text-slate-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="flip-card-back bg-black border-2 border-yellow-400 p-6 flex flex-col justify-between shadow-2xl w-full h-full">
                    <div>
                      <div className="flex justify-between font-mono text-xs text-yellow-400 pb-2 border-b border-slate-800">
                        <span>{p.code} ARCHITECTURE</span>
                        <span>PYTHON / TS</span>
                      </div>
                      <p className="text-xs text-slate-300 font-sans pt-3 leading-relaxed">
                        {p.description}
                      </p>
                      <pre className="p-3 bg-[#0a0c10] border border-slate-800 text-[10px] font-mono text-emerald-400 my-3 overflow-x-auto max-h-36">
                        <code>{p.codeSnippet}</code>
                      </pre>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex justify-between items-center z-30">
                      <a 
                        href={p.githubUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        onClick={(e) => e.stopPropagation()} 
                        className="text-xs font-mono text-yellow-400 underline font-bold hover:text-yellow-300 pointer-events-auto"
                      >
                        VIEW GITHUB REPO →
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
