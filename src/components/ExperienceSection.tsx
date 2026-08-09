import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp, Cpu, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section 
      id="experience"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#100b14] border-b border-purple-950 text-slate-100 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-purple-900/50 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded bg-purple-950 border border-purple-800 text-purple-400 mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>SECTION 05 // CAREER TIMELINE & SKILL MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-syne text-white tracking-tight">
              Engineering Impact & Telemetry
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md">
            Quantifiable leadership, architectural milestones, and proficiency benchmarks across distributed engineering domains.
          </p>
        </div>

        {/* 1. Career Experience Timeline */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold font-syne text-white flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Career Journey & Achievements
          </h3>

          <div className="relative border-l-2 border-purple-900/80 ml-4 sm:ml-6 pl-6 sm:pl-10 space-y-12">
            {PORTFOLIO_DATA.experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 350, damping: 28, delay: idx * 0.1 }}
                className="relative space-y-4 bg-[#17101f] p-6 sm:p-8 rounded-2xl border border-purple-900/60 shadow-xl"
              >
                {/* Timeline Pin Dot */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-7 w-5 h-5 rounded-full bg-purple-500 border-4 border-[#100b14] shadow-lg shadow-purple-500/50" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-900/60 pb-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold font-syne text-white">
                      {exp.role}
                    </h4>
                    <div className="text-purple-300 font-mono text-sm font-semibold pt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#0b080f] border border-purple-900 text-purple-300">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#0b080f] border border-purple-900 text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-2.5">
                  {exp.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>

                {/* Impact Metric Banner */}
                <div className="p-3.5 rounded-xl bg-purple-950/60 border border-purple-800 text-xs font-mono text-purple-200 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>KEY METRIC IMPACT:</strong> {exp.metrics}</span>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.techUsed.map((tech) => (
                    <span key={tech} className="text-xs font-mono px-2.5 py-1 rounded bg-[#0b080f] text-slate-300 border border-purple-900">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Skills Telemetry Matrix */}
        <div className="space-y-8 pt-8">
          <h3 className="text-2xl font-bold font-syne text-white flex items-center gap-3">
            <Cpu className="w-5 h-5 text-purple-400" />
            Skills Proficiency Gauges
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PORTFOLIO_DATA.skillCategories.map((cat, idx) => (
              <div key={idx} className="bg-[#17101f] p-6 rounded-2xl border border-purple-900/60 space-y-6 shadow-xl">
                <div>
                  <h4 className="font-syne font-bold text-white text-lg">{cat.title}</h4>
                  <p className="text-xs text-slate-400 font-sans pt-1">{cat.description}</p>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-200 font-bold">{skill.name}</span>
                        <span className="text-purple-300">{skill.years} ({skill.level}%)</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#0b080f] overflow-hidden p-0.5 border border-purple-900">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
