import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, Terminal, Code2 } from 'lucide-react';
import HeroCanvas from './3d/HeroCanvas';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioSynth } from '../utils/audioSynth';

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = PERSONAL_INFO.roles;
    const currentRole = roles[currentRoleIndex];

    const typeSpeed = isDeleting ? 40 : 90;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  const scrollToSection = (id: string) => {
    audioSynth.playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Light Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN: TYPOGRAPHY & BIO */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#00f0ff]/30 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <Sparkles className="w-4 h-4 text-[#00f0ff] animate-spin-slow" />
            <span>WELCOME TO THE FUTURE OF WEB DEV</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>

          {/* Heading */}
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-mono text-slate-400 tracking-wide">
              Hi, I'm
            </h2>
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-tight">
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </h1>
          </div>

          {/* Subtitles & Animated Typewriter */}
          <div className="space-y-2">
            <p className="text-lg sm:text-xl font-medium text-slate-300 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-purple-400 shrink-0" />
              <span>Computer Science Engineering Student</span>
            </p>

            {/* Typewriter Line */}
            <div className="h-9 flex items-center font-mono text-xl sm:text-2xl text-[#00f0ff] font-semibold">
              <Code2 className="w-6 h-6 mr-2.5 text-cyan-400" />
              <span>{displayText}</span>
              <span className="w-0.5 h-6 bg-[#00f0ff] ml-1 animate-pulse"></span>
            </div>
          </div>

          {/* Bio Description */}
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl font-sans">
            {PERSONAL_INFO.bio}
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap gap-4 items-center">
            {/* View Projects Button */}
            <button
              onClick={() => scrollToSection('projects')}
              onMouseEnter={() => audioSynth.playHoverSound()}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00f0ff] to-blue-600 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 group cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Download Resume Button */}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => audioSynth.playHoverSound()}
              className="px-6 py-3.5 rounded-xl glass-panel border border-[#00f0ff]/40 text-cyan-300 hover:text-white font-semibold text-sm hover:border-[#00f0ff] shadow-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </a>

            {/* Contact Me Button */}
            <button
              onClick={() => scrollToSection('contact')}
              onMouseEnter={() => audioSynth.playHoverSound()}
              className="px-6 py-3.5 rounded-xl glass-panel border border-purple-500/40 text-purple-300 hover:text-white font-semibold text-sm hover:border-purple-500 shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-purple-400" />
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: 3D INTERACTIVE LAPTOP CANVAS */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="w-full relative">
            <HeroCanvas />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
