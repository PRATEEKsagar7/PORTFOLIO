import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Volume2, VolumeX, Briefcase, Sparkles, Layers, Cpu, Mail, Zap } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  recruiterMode: boolean;
  setRecruiterMode: (val: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  recruiterMode,
  setRecruiterMode,
  soundEnabled,
  setSoundEnabled
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Overview', icon: Sparkles },
    { id: 'terminal', label: 'CLI Zone', icon: Terminal },
    { id: 'blueprint', label: 'Architecture', icon: Cpu },
    { id: 'projects', label: 'Projects', icon: Layers },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    sounds.playClick();
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleSound = () => {
    const nextState = !soundEnabled;
    sounds.setEnabled(nextState);
    setSoundEnabled(nextState);
    if (nextState) sounds.playClick();
  };

  const toggleRecruiter = () => {
    sounds.playSuccess();
    setRecruiterMode(!recruiterMode);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#08090d]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Badge */}
        <div 
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 p-[1px] shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-[#090a0f] rounded-[11px] flex items-center justify-center font-bold text-lg font-syne text-white">
              PS
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#08090d] rounded-full animate-pulse" />
          </div>
          <div className="hidden sm:block">
            <div className="font-syne font-bold text-white text-base tracking-wide flex items-center gap-2">
              Prateek Sagar
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Google-Tier
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">Systems & Full-Stack Eng</p>
          </div>
        </div>

        {/* Center Nav Pills */}
        <nav className="hidden md:flex items-center gap-1 bg-[#121520]/80 p-1.5 rounded-full border border-slate-800/90 backdrop-blur-md shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => sounds.playHover()}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-2 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-blue-500/90 rounded-full shadow-lg shadow-blue-500/25"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 relative z-10 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={soundEnabled ? "Disable UI Sound Effects" : "Enable UI Sound Effects"}
            className={`p-2.5 rounded-xl border transition-all duration-200 ${
              soundEnabled
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Recruiter Fast-Track Switch */}
          <button
            onClick={toggleRecruiter}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all duration-200 flex items-center gap-2 border shadow-lg ${
              recruiterMode
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-400 shadow-emerald-500/20 animate-pulse'
                : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700/80 text-amber-400 hover:border-amber-500/40'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${recruiterMode ? 'fill-slate-950' : 'text-amber-400'}`} />
            <span>{recruiterMode ? 'Recruiter Mode: ON' : '30-Sec Recruiter View'}</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
};
