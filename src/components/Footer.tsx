import { useState, useEffect } from 'react';
import { ArrowUp, Mail, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioSynth } from '../utils/audioSynth';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    audioSynth.playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
          <div className="w-8 h-8 rounded-lg bg-slate-900 border border-[#00f0ff]/40 flex items-center justify-center text-[#00f0ff]">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-bold text-white tracking-wide">
              {PERSONAL_INFO.name} <span className="text-slate-500">//</span> 2035 PORTFOLIO
            </p>
            <p className="text-xs text-slate-400 font-mono">
              Designed & Engineered with React, Three.js & Tailwind CSS
            </p>
          </div>
        </div>

        {/* Live System Time */}
        <div className="px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>SYS.TIME: {time || '00:00:00'} IST</span>
        </div>

        {/* Social Icons & Back To Top */}
        <div className="flex items-center space-x-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-400 transition-all"
            title="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-all"
            title="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-purple-400 hover:border-purple-400 transition-all"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-bold hover:shadow-[0_0_15px_#00f0ff] transition-all cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
