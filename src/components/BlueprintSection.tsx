import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sounds } from '../utils/soundEffects';

export const BlueprintSection: React.FC = () => {
  const [activeNode, setActiveNode] = useState('sockets');

  const nodes = [
    { id: 'sockets', code: '01 TCP SOCKETS', role: 'Threaded Socket Listeners', protocol: 'TCP/IP IPv4', security: 'PBKDF2 SHA-256', status: 'ACTIVE' },
    { id: 'protocol', code: '02 JSON MESSAGING', role: 'Length-Prefixed Framing', protocol: 'JSON Payload UTF-8', security: '16-Byte Salts', status: 'ACTIVE' },
    { id: 'nlu', code: '03 NLU INTENT ENGINE', role: 'Pattern Matching Rules', protocol: 'Free-form Dictation', security: 'In-Memory Stream', status: 'ACTIVE' },
    { id: 'entropy', code: '04 ENTROPY CALCULATOR', role: 'Shannon Mathematical Analysis', protocol: 'Secrets System RNG', security: 'Fisher-Yates Shuffle', status: 'ACTIVE' },
    { id: 'db', code: '05 SQLITE PERSISTENCE', role: 'ACID Message Caching', protocol: 'SQLite3 Storage', security: 'Hashed Credentials', status: 'ACTIVE' }
  ];

  const current = nodes.find(n => n.id === activeNode) || nodes[0];

  return (
    <section id="blueprint" className="py-28 px-8 sm:px-16 bg-[#f7f5f0] text-slate-900 border-b border-slate-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Asymmetric Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b-2 border-slate-900 pb-6 gap-6">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-blue-800">
              SECTION 04 // SOFTWARE ARCHITECTURE BLUEPRINT
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold font-syne text-slate-950 uppercase tracking-tight">
              Software Systems Blueprint Node Graph
            </h2>
          </div>
          <p className="text-slate-700 text-sm max-w-md font-sans leading-relaxed">
            Click system architecture nodes below to inspect Prateek's TCP socket message framing, Shannon entropy math, and SQLite security hashing implementations.
          </p>
        </div>

        {/* Node Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center font-mono">
          {nodes.map((n) => (
            <motion.button
              key={n.id}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                sounds.playClick();
                setActiveNode(n.id);
              }}
              onMouseEnter={() => sounds.playHover()}
              className={`p-6 border-2 transition-all text-left uppercase cursor-pointer ${
                activeNode === n.id 
                  ? 'bg-[#0a1931] text-white border-[#0a1931] shadow-2xl scale-105' 
                  : 'bg-white border-slate-300 text-slate-800 hover:border-slate-500 shadow-md'
              }`}
            >
              <div className="text-xs font-bold text-amber-500">{n.code}</div>
              <div className="text-[11px] font-sans text-slate-400 pt-1">{n.role}</div>
            </motion.button>
          ))}
        </div>

        {/* Detailed Inspection Panel */}
        <motion.div 
          key={activeNode}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[#0a1931] text-white p-8 sm:p-10 border-2 border-slate-900 font-mono space-y-6 shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-700 pb-4 gap-2">
            <div className="text-yellow-400 font-bold text-sm tracking-widest uppercase">
              NODE ARCHITECTURE INSPECTOR // {current.code}
            </div>
            <div className="text-emerald-400 text-xs font-bold px-3 py-1 bg-emerald-950 border border-emerald-800">
              STATUS: {current.status}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="space-y-1 bg-slate-900/60 p-4 border border-slate-700">
              <div className="text-slate-400 text-xs">SYSTEM ROLE</div>
              <div className="text-white font-bold text-base">{current.role}</div>
            </div>
            <div className="space-y-1 bg-slate-900/60 p-4 border border-slate-700">
              <div className="text-slate-400 text-xs">PROTOCOL / PAYLOAD</div>
              <div className="text-emerald-400 font-bold text-base">{current.protocol}</div>
            </div>
            <div className="space-y-1 bg-slate-900/60 p-4 border border-slate-700">
              <div className="text-slate-400 text-xs">SECURITY PROTOCOL</div>
              <div className="text-yellow-400 font-bold text-base">{current.security}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
