import React from 'react';
import { Sparkles, Terminal, Cpu, Layers, Briefcase, Mail, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05060a] border-t border-slate-800/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 font-sans text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-[1px]">
            <div className="w-full h-full bg-[#090a0f] rounded-[7px] flex items-center justify-center font-bold text-sm font-syne text-white">
              PS
            </div>
          </div>
          <div>
            <p className="text-white font-syne font-bold">Prateek Sagar</p>
            <p className="text-[11px] font-mono text-slate-500">Google-Tier Systems & Full-Stack Engineer</p>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap justify-center gap-6 font-mono text-[11px]">
          {['hero', 'terminal', 'blueprint', 'projects', 'experience', 'contact'].map((id) => (
            <button
              key={id}
              onClick={() => {
                sounds.playClick();
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-blue-400 capitalize transition-colors"
            >
              {id}
            </button>
          ))}
        </div>

        {/* Right Status */}
        <div className="text-center md:text-right space-y-1 font-mono text-[11px]">
          <p className="text-emerald-400">🟢 100% High-Performance Production Grade</p>
          <p className="text-slate-500">© {new Date().getFullYear()} Prateek Sagar. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};
