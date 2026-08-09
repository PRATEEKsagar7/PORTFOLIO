import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';
import { BlockReveal } from './BlockReveal';

interface HistoryItem {
  cmd: string;
  text: string;
  isComplete?: boolean;
}

export const TerminalSection: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      cmd: 'system_init',
      text: 'SYSTEM INITIALIZATION SUCCESSFUL.\nPRATEEK SAGAR DEVELOPER CONSOLE WORKSTATION v1.2\nType "help" to list available system commands.',
      isComplete: true
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimer = useRef<NodeJS.Timeout | null>(null);
  const consoleContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll only the terminal console scrollbar, NOT the browser window
  useEffect(() => {
    if (consoleContainerRef.current) {
      consoleContainerRef.current.scrollTop = consoleContainerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    if (isTyping) return; // Prevent input while typing
    sounds.playClick();
    const clean = cmdStr.trim().toLowerCase();
    if (!clean) return;

    if (clean === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    let fullResponse = '';

    switch (clean) {
      case 'help':
        fullResponse = `=== AVAILABLE WORKSTATION COMMANDS ===\n> about     - Display personal profile & location\n> skills    - List verified engineering languages & frameworks\n> projects  - Show shipped production software case studies\n> keystone  - Inspect Zidio Java Spring Boot enterprise platform\n> aurachat  - Inspect TCP socket messenger project details\n> auravoice - Inspect weather & voice assistant project details\n> github    - Open active developer codebase repository\n> hire      - Dispatch instant contact credentials\n> clear     - Flush console command history buffer`;
        break;
      case 'about':
        fullResponse = `=== DEVELOPER IDENTIFICATION ===\nNAME:         Prateek Sagar\nROLE:         Full-Stack & Software Developer\nLOCATION:     Delhi NCR, India\nGRADUATION:   Bachelor of Computer Applications (BCA) - 2028\nCOLLEGE:      DPG Institute of Technology & Management\nBIO:          Building enterprise Java Spring Boot services, threaded network software, and premium React 18 interfaces.`;
        break;
      case 'skills':
        fullResponse = `=== TECH STACK MATRIX ===\nLANGUAGES:   Java 21, Python 3.11+, TypeScript, JavaScript (ES6+), C++, SQL\nFRAMEWORKS:  Spring Boot 3, Spring Security, React 18, Tailwind CSS, Framer Motion\nSYSTEMS:     PostgreSQL, Flyway, JWT Auth, TCP Sockets, SQLite3, JSON persistence\nTOOLS:       Git, GitHub, VS Code, PowerShell, Docker`;
        break;
      case 'projects':
        fullResponse = `=== SHIPPED & ACTIVE CASE STUDIES ===\n01. PORTFOLIO  - React 18 & Vite layout with spring animations.\n02. KEYSTONE   - Java 21 & Spring Boot 3 Field Service Platform (IN DEV).\n03. AURACHAT   - Multi-room concurrent TCP socket chat platform.\n04. AURAVOICE  - Python voice assistant with animated sine canvas.\n\nType any project name (e.g. "keystone") to inspect system architecture.`;
        break;
      case 'portfolio':
        fullResponse = `=== PROJECT 01: DEVELOPER PORTFOLIO ===\nDESCRIPTION: Interactive React 18 portfolio showcasing motion designs.\nFEATURES:    Asymmetric spring pop-up typography, perspective-aware 3D card flips, and custom console utilities.\nSTACK:       TypeScript, React, Framer Motion, Tailwind CSS, Vite.`;
        break;
      case 'keystone':
      case 'zidio':
        fullResponse = `=== PROJECT 02: PROJECT KEYSTONE (ZIDIO DEV) ===\nSTATUS:      IN ACTIVE DEVELOPMENT\nCLIENT:      Meridian Facilities Management (4-Week Build)\nDESCRIPTION: Enterprise field-service platform governing work-order lifecycles & technician dispatching.\nSTACK:       Java 21, Spring Boot 3, React + TypeScript, PostgreSQL, Flyway, Spring Security JWT.`;
        break;
      case 'aurachat':
        fullResponse = `=== PROJECT 03: AURACHAT MESSENGER ===\nDESCRIPTION: Multi-client TCP socket server supporting parallel room lobbies.\nFEATURES:    Length-prefixed JSON frames, concurrent socket threads, and PBKDF2-HMAC-SHA256 user authentication.\nDATABASE:    SQLite3 schema storing chat message cache history.`;
        break;
      case 'auravoice':
        fullResponse = `=== PROJECT 04: AURAVOICE ASSISTANT ===\nDESCRIPTION: Voice-controlled desktop assistant using SpeechRecognition & pyttsx3.\nFEATURES:    Animated live sine-wave canvas, weather lookup API integration, and system automation scripts.`;
        break;
      case 'github':
        fullResponse = `=== GITHUB HUB ===\nREDIRECT LINK: ${PORTFOLIO_DATA.personal.githubUrl}\nCode repositories for active desktop software, networks, and web builds are open-source.`;
        break;
      case 'sudo hire':
      case 'hire':
        sounds.playSuccess();
        fullResponse = `=== DIRECT RECRUITMENT INTERFACE ===\nACCESS STATUS: GRANTED (SUDO ACCESS LEVEL)\nEMAIL:         prateeksagar640@gmail.com\nLINKEDIN:      linkedin.com/in/prateek-sagar-4561ab38b\nGITHUB:        github.com/PRATEEKsagar7\n\nDispatched recruitment ping. Let's build something great!`;
        break;
      default:
        fullResponse = `UNKNOWN COMMAND: "${clean}". Type "help" to view valid commands.`;
    }

    // Insert command immediately and prepare typing stream
    setHistory((prev) => [...prev, { cmd: cmdStr, text: '' }]);
    setInputVal('');
    setIsTyping(true);

    let charIdx = 0;
    if (typingTimer.current) clearInterval(typingTimer.current);

    typingTimer.current = setInterval(() => {
      setHistory((prev) => {
        if (prev.length === 0) return prev;
        const next = [...prev];
        const last = next[next.length - 1];
        last.text = fullResponse.slice(0, charIdx + 1);
        if (charIdx >= fullResponse.length - 1) {
          last.isComplete = true;
          setIsTyping(false);
          if (typingTimer.current) clearInterval(typingTimer.current);
        }
        return next;
      });
      charIdx++;
    }, 12);
  };

  const splitAsymmetricText = (text: string) => {
    return text.split('').map((char, idx) => {
      const offsetY = idx % 2 === 0 ? -4 : 6;
      const rotateDeg = idx % 2 === 0 ? 3 : -3;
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
              color: '#000000'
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
    <section id="terminal" className="py-28 px-8 sm:px-16 bg-[#ffd500] text-black border-b border-black/20 relative overflow-hidden">
      {/* Slanted Background Lines */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="w-full h-[1px] bg-black transform rotate-2 my-12"></div>
        <div className="w-full h-[1px] bg-black transform -rotate-2 my-24"></div>
      </div>

      <div className="max-w-6xl mx-auto space-y-10 relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b-2 border-black pb-6 gap-4">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-black/70">
              SECTION 03 // REAL DEVELOPER CLI ZONE
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold font-syne tracking-tight text-black uppercase">
              <BlockReveal boxColor="#000000" secondBoxColor="#ffffff">
                {splitAsymmetricText("INTERACTIVE SYSTEMS TERMINAL")}
              </BlockReveal>
            </h2>
          </div>
          <p className="text-xs font-mono font-semibold max-w-xs text-black/80 transform rotate-1">
            Execute real CLI commands to inspect Prateek's software projects, socket protocols, and technical background.
          </p>
        </div>

        {/* Stark Black Retro Console */}
        <motion.div 
          whileHover={{ scale: 1.01, rotate: -0.5 }}
          className="bg-black text-emerald-400 p-8 border-2 border-black font-mono text-sm space-y-6 shadow-2xl transform -rotate-1"
        >
          <div className="flex items-center justify-between border-b border-emerald-900 pb-3 text-xs">
            <span className="text-yellow-400 font-bold">prateeksagar@dev-workstation:~</span>
            <span className="text-slate-500">BASH 5.2 (SPRING BOOT / PYTHON / TS)</span>
          </div>

          <div 
            ref={consoleContainerRef}
            className="space-y-4 max-h-[350px] overflow-y-auto pr-2 scroll-smooth"
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.cmd !== 'system_init' && (
                  <div className="text-yellow-400 font-bold">
                    prateek@dev:~$ <span className="text-white">{item.cmd}</span>
                  </div>
                )}
                <div className="pl-4 text-emerald-300 whitespace-pre-line leading-relaxed">
                  {item.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-3 border-t border-emerald-900">
            <span className="text-yellow-400 font-bold">prateek@dev:~$</span>
            <input 
              type="text" 
              value={inputVal}
              disabled={isTyping}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCommand(inputVal)}
              placeholder={isTyping ? "Streaming output..." : "Type 'help', 'keystone', or 'sudo hire'..."}
              className="flex-1 bg-transparent text-white placeholder-emerald-800 focus:outline-none font-mono text-sm disabled:opacity-50"
            />
            <button 
              onClick={() => handleCommand(inputVal)} 
              disabled={isTyping || !inputVal.trim()}
              className="px-4 py-1.5 bg-[#ffd500] text-black font-bold text-xs uppercase tracking-wider cursor-pointer hover:bg-yellow-300 disabled:opacity-40"
            >
              EXECUTE
            </button>
          </div>
        </motion.div>

        {/* Command triggers */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs pt-2">
          <span className="font-bold uppercase text-black/80">Quick Commands:</span>
          {['help', 'about', 'skills', 'projects', 'keystone', 'aurachat', 'auravoice', 'github', 'sudo hire'].map((cmd, idx) => (
            <motion.button
              key={cmd}
              disabled={isTyping}
              whileHover={isTyping ? {} : { scale: 1.1, rotate: idx % 2 === 0 ? 3 : -3 }}
              whileTap={isTyping ? {} : { scale: 0.95 }}
              onClick={() => handleCommand(cmd)}
              className="px-3 py-1.5 bg-black text-yellow-400 font-bold hover:bg-slate-900 transition-all uppercase cursor-pointer shadow-md disabled:opacity-40"
            >
              ${cmd}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
