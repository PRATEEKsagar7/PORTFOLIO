import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Download, Mail, ExternalLink, Award, CheckCircle2, ShieldCheck, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface RecruiterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterOverlay: React.FC<RecruiterOverlayProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            sounds.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-[#08090d]/90 backdrop-blur-xl"
        />

        {/* Recruiter Panel Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="relative w-full max-w-3xl bg-[#121520] rounded-2xl border-2 border-emerald-500/50 shadow-2xl overflow-hidden z-10 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex items-start justify-between border-b border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                <Zap className="w-3.5 h-3.5 fill-emerald-400" />
                <span>30-SECOND RECRUITER EXECUTIVE SNAPSHOT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-syne text-white pt-1">
                {PORTFOLIO_DATA.personal.name}
              </h2>
              <p className="text-sm font-mono text-purple-300">{PORTFOLIO_DATA.personal.role}</p>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Key Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#090a0f] p-4 rounded-xl border border-slate-800 font-mono">
            {PORTFOLIO_DATA.personal.metrics.map((m, idx) => (
              <div key={idx} className="space-y-0.5">
                <div className="text-2xl font-bold font-syne text-emerald-400">{m.value}</div>
                <div className="text-xs font-bold text-slate-200">{m.label}</div>
                <div className="text-[10px] text-slate-500">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Core Strengths & Impact Summary */}
          <div className="space-y-3">
            <h3 className="font-syne font-bold text-white text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              Core Technical Strengths
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#090a0f] border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Distributed Systems & Async Concurrency:</strong> Tokio Rust & Go microservices, lock-free ring buffers, gRPC binary contracts, P99 &lt; 1ms.
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#090a0f] border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Platform & High-Performance UI:</strong> React 18, TypeScript, Framer Motion spring physics, WebAssembly edge caching, 60fps canvas engines.
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#090a0f] border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Cloud Infrastructure & Agentic AI:</strong> Kubernetes, Docker, GCP, LLM agent DAG routers, zero-downtime CI/CD deployment pipelines.
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=Google%20Recruiter%20Interview%20Schedule`}
              onClick={() => sounds.playClick()}
              className="w-full sm:w-auto flex-1 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold font-mono text-xs flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
            >
              <Mail className="w-4 h-4 fill-slate-950" />
              <span>Schedule Technical Interview</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => sounds.playClick()}
              className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono text-xs border border-slate-700 flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4 text-blue-400" />
              <span>Inspect GitHub</span>
            </a>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
