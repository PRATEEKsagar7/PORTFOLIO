import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Cpu, Layers, CheckCircle2, Copy, Check } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'code'>('overview');
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(project.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
          className="fixed inset-0 bg-[#08090d]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          layoutId={`project-card-${project.id}`}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="relative w-full max-w-4xl bg-[#121520] rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-slate-800 flex items-start justify-between bg-[#0e1017]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <span>{project.category}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-syne text-white pt-1">
                {project.title}
              </h2>
              <p className="text-sm text-slate-400 font-sans">{project.tagline}</p>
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

          {/* Modal Tabs Bar */}
          <div className="flex items-center gap-2 px-6 py-3 bg-[#090a0f] border-b border-slate-800 text-xs font-mono">
            <button
              onClick={() => {
                sounds.playClick();
                setActiveTab('overview');
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'overview' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overview & Impact
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                setActiveTab('architecture');
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'architecture' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              System Architecture
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                setActiveTab('code');
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'code' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Live Code Snippet
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200 font-sans text-sm">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-syne font-bold text-white text-base mb-2">Technical Description</h3>
                  <p className="text-slate-300 leading-relaxed">{project.description}</p>
                </div>

                {/* Metrics Highlight Grid */}
                <div>
                  <h3 className="font-syne font-bold text-white text-base mb-3">Key Telemetry Metrics</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="bg-[#090a0f] p-4 rounded-xl border border-slate-800">
                        <div className="text-xs font-mono text-slate-400">{m.label}</div>
                        <div className="text-2xl font-bold font-syne text-amber-400 pt-1">{m.value}</div>
                        <div className="text-[11px] text-slate-500 font-mono pt-1">{m.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <h3 className="font-syne font-bold text-white text-base mb-2">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-lg bg-[#090a0f] border border-slate-700 text-xs font-mono text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-4">
                <h3 className="font-syne font-bold text-white text-base">Pipeline & Architecture Breakdown</h3>
                <div className="space-y-3">
                  {project.architecture.map((step, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#090a0f] border border-slate-800 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500 text-amber-400 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-syne font-bold text-white text-base">Core Source Module</h3>
                  <button
                    onClick={handleCopyCode}
                    className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-amber-300 flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-[#08090d] border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Modal Footer Links */}
          <div className="p-6 bg-[#090a0f] border-t border-slate-800 flex items-center justify-between">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => sounds.playClick()}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs border border-slate-700 flex items-center gap-2 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Inspect Source Code</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold font-mono text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
              >
                <span>Live Deployment</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
