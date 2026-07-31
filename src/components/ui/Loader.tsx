import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [statusLog, setStatusLog] = useState('INITIALIZING CYBERSPACE MATRIX...');

  useEffect(() => {
    const logs = [
      'INITIALIZING CYBERSPACE MATRIX...',
      'LOADING 3D PARTICLE ENGINE...',
      'COMPILING HIGH-PERFORMANCE REACT MODULES...',
      'CONNECTING AADHI RAJ J CORE ARCHITECTURE...',
      'SYSTEM READY 100%'
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onFinish(), 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        const currentLogIndex = Math.min(Math.floor((next / 100) * logs.length), logs.length - 1);
        setStatusLog(logs[currentLogIndex]);
        return Math.min(next, 100);
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center font-mono select-none"
      >
        <div className="relative flex flex-col items-center">
          {/* Glowing Ambient Backdrop */}
          <div className="absolute w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none"></div>

          {/* Glitch Brand Logo */}
          <h1 className="text-6xl md:text-8xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 animate-glitch relative">
            AADHI
            <span className="absolute -top-1 left-1 text-cyan-400 opacity-70 blur-[1px] animate-pulse">AADHI</span>
            <span className="absolute top-1 -left-1 text-purple-500 opacity-70 blur-[1px] animate-pulse">AADHI</span>
          </h1>

          <div className="mt-2 text-cyan-400 text-xs tracking-[0.3em] uppercase font-bold">
            // COMPUTER SCIENCE ENGINEER
          </div>

          {/* Cyber Progress Bar */}
          <div className="w-72 md:w-96 mt-10 p-1 bg-slate-950 border border-[#00f0ff]/30 rounded-lg relative overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.2)]">
            <motion.div
              className="h-2.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Percentage & Diagnostic Text */}
          <div className="w-72 md:w-96 mt-3 flex justify-between items-center text-xs">
            <span className="text-slate-400 truncate max-w-[220px]">{statusLog}</span>
            <span className="text-cyan-400 font-bold text-sm">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
