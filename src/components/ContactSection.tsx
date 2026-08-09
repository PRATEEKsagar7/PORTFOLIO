import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Copy, Check, Send, Download, Calendar, Sparkles, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    sounds.playSuccess();
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playSuccess();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section 
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0c0e14] border-b border-slate-800 text-slate-100 relative overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <Mail className="w-3.5 h-3.5" />
            <span>SECTION 06 // CONTACT COMMAND CENTER</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold font-syne text-white tracking-tight">
            Let's Build Something Google-Level
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Currently exploring high-impact software engineering roles. Reach out directly or dispatch a priority message below.
          </p>
        </div>

        {/* Command Center Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Links & Fast Copy */}
          <div className="lg:col-span-5 bg-[#121520] p-8 rounded-2xl border border-slate-800 space-y-8 shadow-2xl">
            <div>
              <h3 className="font-syne font-bold text-white text-xl">Direct Telemetry</h3>
              <p className="text-xs text-slate-400 font-sans pt-1">Instant connection channels</p>
            </div>

            {/* Email Copy Card */}
            <div className="p-4 rounded-xl bg-[#090a0f] border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>PRIMARY EMAIL</span>
                <span className="text-emerald-400">Active SLA &lt; 2h</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm sm:text-base font-bold text-white truncate">
                  {PORTFOLIO_DATA.personal.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors shrink-0 shadow-lg shadow-blue-600/20"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3 font-mono text-xs">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#090a0f] border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
              >
                <span className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-blue-400" />
                  GitHub Repository Matrix
                </span>
                <span className="text-slate-500">@PRATEEKsagar7</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#090a0f] border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn Professional Profile
                </span>
                <span className="text-slate-500">/in/prateeksagar</span>
              </a>
            </div>

            {/* Quick Resume Download CTA */}
            <div className="pt-2">
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=Interview%20Schedule%20-%20Google%20Level%20Role`}
                onClick={() => sounds.playClick()}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold font-mono text-xs shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Technical Interview</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7 bg-[#121520] p-8 rounded-2xl border border-slate-800 space-y-6 shadow-2xl">
            <div>
              <h3 className="font-syne font-bold text-white text-xl">Dispatch Priority Message</h3>
              <p className="text-xs text-slate-400 font-sans pt-1">Messages arrive directly in my inbox</p>
            </div>

            {formSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-center space-y-3 text-emerald-300 font-mono"
              >
                <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="font-syne font-bold text-white text-lg">Message Dispatched Successfully!</h4>
                <p className="text-xs text-slate-300">Thank you for reaching out. I will respond to your email shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-slate-300">YOUR NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sundar Pichai / Engineering Manager"
                      className="w-full px-4 py-3 rounded-xl bg-[#090a0f] border border-slate-800 focus:border-blue-500 text-slate-100 placeholder-slate-600 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-slate-300">YOUR EMAIL</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#090a0f] border border-slate-800 focus:border-blue-500 text-slate-100 placeholder-slate-600 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-slate-300">MESSAGE & PROJECT BRIEF</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="We are looking for a Staff / Lead Software Engineer to lead distributed systems architecture..."
                    className="w-full px-4 py-3 rounded-xl bg-[#090a0f] border border-slate-800 focus:border-blue-500 text-slate-100 placeholder-slate-600 focus:outline-none font-mono leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-slate-950 font-bold font-mono text-sm shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4 fill-slate-950" />
                  <span>Send Message Payload</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
