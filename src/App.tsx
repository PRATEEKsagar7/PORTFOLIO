import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { TerminalSection } from './components/TerminalSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CustomCursor } from './components/CustomCursor';
import { Magnetic } from './components/Magnetic';
import { BlockReveal } from './components/BlockReveal';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { sounds } from './utils/soundEffects';

export function App() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    sounds.playSuccess();
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const splitAsymmetricText = (text: string) => {
    return text.split('').map((char, idx) => {
      const offsetY = idx % 3 === 0 ? -6 : idx % 2 === 0 ? 8 : -3;
      const rotateDeg = idx % 2 === 0 ? 3.5 : -3.5;
      const animDelay = (idx * 0.12).toFixed(2) + 's';

      return (
        <span 
          key={idx} 
          className="ambient-bobbing"
          style={{ 
            animationDelay: animDelay,
            display: char === ' ' ? 'inline' : 'inline-block',
            marginRight: char === ' ' ? '0.4rem' : '0.02em'
          }}
        >
          <motion.span
            onMouseEnter={() => sounds.playHover()}
            initial={{ y: offsetY, rotate: rotateDeg }}
            whileHover={{
              scale: 1.45,
              y: offsetY - 24,
              rotate: idx % 2 === 0 ? 14 : -14,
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
    <div className="min-h-screen bg-[#05060a] text-slate-100 font-sans selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      {/* Premium magnetic lag cursor follow */}
      <CustomCursor />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Core Competencies */}
      <section className="py-24 px-8 sm:px-16 bg-[#0a0c10] border-b border-white/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="border-b border-slate-800 pb-4 flex justify-between items-end">
            <div>
              <div className="text-xs font-mono text-yellow-400 uppercase tracking-widest">
                SECTION 02 // WHAT I BUILD & CORE COMPETENCIES
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold font-syne text-white uppercase pt-2">
                <BlockReveal boxColor="#f97316" secondBoxColor="#ffd500">
                  {splitAsymmetricText("ENGINEERING FOCUS AREAS")}
                </BlockReveal>
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest hidden sm:inline-block">
              [ SYSTEMS & FULL-STACK ]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {PORTFOLIO_DATA.competencies.map((item, idx) => {
              const offsets = [
                'mt-0 transform -rotate-1',
                'mt-0 md:mt-10 transform rotate-2',
                'mt-0 md:-mt-4 transform -rotate-2'
              ];
              const animDelay = (idx * 0.3).toFixed(2) + 's';
              return (
                <div
                  key={item.code}
                  className="ambient-bobbing w-full"
                  style={{ animationDelay: animDelay }}
                >
                  <motion.div 
                    whileHover={{ y: -12, scale: 1.03, rotate: 0 }}
                    onMouseEnter={() => sounds.playHover()}
                    className={`p-6 bg-[#121520] border-2 border-slate-800 hover:border-yellow-400 space-y-3 font-mono transition-all shadow-2xl ${offsets[idx % 3]}`}
                  >
                    <div className="flex justify-between items-center text-xs font-bold text-yellow-400">
                      <span>AREA [{item.code}]</span>
                    </div>
                    <h3 className="font-syne font-bold text-lg text-white">{item.title}</h3>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed pt-1">{item.desc}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Terminal CLI Zone */}
      <TerminalSection />

      {/* 4. Projects Showcase */}
      <ProjectsSection />

      {/* 5. Work Experience & Internship */}
      <section className="py-24 px-8 sm:px-16 bg-[#05060a] border-b border-white/10 space-y-20">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="border-b border-slate-800 pb-4">
            <div className="text-xs font-mono text-purple-400 uppercase tracking-widest">
              SECTION 05 // WORK EXPERIENCE & INTERNSHIP
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-syne text-white uppercase pt-2">
              <BlockReveal boxColor="#a855f7" secondBoxColor="#ffd500">
                {splitAsymmetricText("WORK & INTERNSHIP EXPERIENCE")}
              </BlockReveal>
            </h2>
          </div>

          <div className="space-y-8">
            {PORTFOLIO_DATA.experiences.map((exp, i) => {
              const offsets = ['ml-0 md:ml-6 transform rotate-1', 'ml-0 md:-ml-4 transform -rotate-1', 'ml-0 md:ml-8 transform rotate-1.5'];
              const animDelay = (i * 0.4).toFixed(2) + 's';
              return (
                <div
                  key={i}
                  className="ambient-bobbing w-full"
                  style={{ animationDelay: animDelay }}
                >
                  <motion.div 
                    whileHover={{ x: 10, scale: 1.01 }}
                    onMouseEnter={() => sounds.playHover()}
                    className={`p-8 bg-[#17101f] border-l-4 border-yellow-400 border-t border-r border-b border-purple-900/60 space-y-3 font-mono shadow-2xl transition-all ${offsets[i % 3]}`}
                  >
                    <div className="flex justify-between items-center text-xs text-yellow-400">
                      <span className="font-bold">{exp.period}</span>
                      <span className="text-slate-400">{exp.location}</span>
                    </div>
                    <h3 className="font-syne font-bold text-2xl text-white">{exp.title}</h3>
                    <div className="text-purple-300 font-bold text-sm">{exp.company}</div>
                    <ul className="text-xs text-slate-300 font-sans leading-relaxed pt-1 space-y-2">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx}>✓ {h}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6. Skills Matrix & Education */}
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Skills */}
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <div className="text-xs font-mono text-yellow-400 uppercase tracking-widest">
                TECHNICAL SKILLS & TOOLING
              </div>
              <h3 className="text-3xl font-bold font-syne text-white uppercase pt-1">
                <BlockReveal boxColor="#f97316" secondBoxColor="#ffd500">
                  {splitAsymmetricText("SKILLS & DEVELOPER STACK")}
                </BlockReveal>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PORTFOLIO_DATA.skills.map((cat, idx) => {
                const slants = ['transform -rotate-1', 'transform rotate-2', 'transform -rotate-1.5'];
                const animDelay = (idx * 0.2).toFixed(2) + 's';
                return (
                  <div
                    key={idx}
                    className="ambient-bobbing w-full"
                    style={{ animationDelay: animDelay }}
                  >
                    <motion.div 
                      whileHover={{ y: -8, scale: 1.03 }}
                      onMouseEnter={() => sounds.playHover()}
                      className={`p-6 bg-[#0e1017] border-2 border-slate-800 hover:border-yellow-400 space-y-4 font-mono transition-all shadow-xl ${slants[idx % 3]}`}
                    >
                      <div className="text-xs font-bold text-yellow-400 uppercase flex justify-between">
                        <span>{cat.category}</span>
                        <span className="text-slate-600 font-normal">[VERIFIED]</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map((item) => (
                          <motion.span 
                            key={item} 
                            whileHover={{ scale: 1.25, rotate: 4, color: '#ffd500' }}
                            className="px-2.5 py-1 bg-white/5 border border-white/10 text-slate-200 text-xs transition-colors cursor-pointer"
                          >
                            {item}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                ACADEMIC BACKGROUND
              </div>
              <h3 className="text-3xl font-bold font-syne text-white uppercase pt-1">
                <BlockReveal boxColor="#3b82f6" secondBoxColor="#ffd500">
                  {splitAsymmetricText("EDUCATION & DEGREE")}
                </BlockReveal>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="ambient-bobbing w-full"
                >
                  <motion.div 
                    whileHover={{ scale: 1.01, x: 6 }}
                    className="p-8 bg-[#0e1017] border-2 border-slate-800 hover:border-yellow-400 space-y-3 font-mono transform rotate-1 shadow-2xl transition-all"
                  >
                    <h3 className="font-syne font-bold text-2xl text-white">{edu.degree}</h3>
                    <div className="text-yellow-400 text-sm font-bold">{edu.institution}</div>
                    <p className="text-xs text-slate-300 font-sans pt-1 leading-relaxed">{edu.detail}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact Command Center */}
      <section id="contact" className="py-24 px-8 sm:px-16 bg-[#05060a] text-center space-y-8 relative overflow-hidden">
        <div className="space-y-4">
          <div className="text-xs font-mono text-yellow-400 uppercase tracking-widest">
            GET IN TOUCH
          </div>
          <h2 className="text-4xl sm:text-7xl font-bold font-syne text-white uppercase">
            <BlockReveal boxColor="#f97316" secondBoxColor="#ffd500">
              {splitAsymmetricText("LET'S CONNECT & WORK TOGETHER")}
            </BlockReveal>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto font-sans pt-2">
            I'm currently looking for full-stack and software engineering opportunities. Feel free to reach out via email or LinkedIn!
          </p>
        </div>

        <div className="ambient-bobbing max-w-xl mx-auto w-full">
          <motion.div 
            whileHover={{ scale: 1.02, rotate: -1 }}
            className="bg-[#0e1017] p-10 border-2 border-yellow-400/80 w-full space-y-6 font-mono shadow-2xl transform rotate-1"
          >
            <div className="text-xl font-bold text-white tracking-wider">{PORTFOLIO_DATA.personal.email}</div>
            <div className="flex justify-center gap-6 text-xs">
              <a href={PORTFOLIO_DATA.personal.githubUrl} target="_blank" rel="noreferrer" className="text-yellow-400 underline font-bold hover:text-yellow-300">
                GitHub Profile →
              </a>
              <a href={PORTFOLIO_DATA.personal.linkedinUrl} target="_blank" rel="noreferrer" className="text-yellow-400 underline font-bold hover:text-yellow-300">
                LinkedIn Profile →
              </a>
            </div>
            <Magnetic>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={copyEmail} 
                className="w-full py-4 bg-yellow-400 text-black font-bold text-xs uppercase tracking-widest hover:bg-yellow-300 shadow-xl cursor-pointer"
              >
                {copied ? '✓ COPIED TO CLIPBOARD' : 'COPY EMAIL ADDRESS'}
              </motion.button>
            </Magnetic>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center font-mono text-xs text-slate-600 border-t border-white/10 uppercase tracking-widest">
        © {new Date().getFullYear()} PRATEEK SAGAR // PORTFOLIO
      </footer>
    </div>
  );
}

export default App;
