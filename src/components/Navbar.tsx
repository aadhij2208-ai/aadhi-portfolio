import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Volume2, VolumeX, Moon, Sun, Menu, X, Command, FileText } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface NavbarProps {
  onOpenCommand: () => void;
  toggleTheme: () => void;
  isDark: boolean;
  isMuted: boolean;
  onToggleSound: () => void;
}

export default function Navbar({
  onOpenCommand,
  toggleTheme,
  isDark,
  isMuted,
  onToggleSound
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: 'hero' },
    { name: 'About', href: 'about' },
    { name: 'Skills', href: 'skills' },
    { name: 'Projects', href: 'projects' },
    { name: 'Experience', href: 'experience' },
    { name: 'Education', href: 'education' },
    { name: 'Certificates', href: 'certificates' },
    { name: 'Contact', href: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section intersection detection
      const sections = navLinks.map((link) => document.getElementById(link.href));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    audioSynth.playClickSound();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-slate-950/70 backdrop-blur-xl border-b border-[#00f0ff]/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* LOGO */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center space-x-2.5 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-[#00f0ff]/40 flex items-center justify-center text-[#00f0ff] group-hover:border-[#00f0ff] group-hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] transition-all">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-extrabold tracking-widest text-white group-hover:text-[#00f0ff] transition-colors">
              AADHI
            </span>
            <span className="text-[9px] font-mono text-cyan-400 tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              CS.ENGINEER
            </span>
          </div>
        </button>

        {/* DESKTOP NAVIGATION MENU */}
        <nav className="hidden lg:flex items-center space-x-1 glass-panel px-4 py-1.5 rounded-full border border-slate-800">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                onMouseEnter={() => audioSynth.playHoverSound()}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-[#00f0ff] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-full bg-cyan-500/15 border border-[#00f0ff]/30 shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            );
          })}
        </nav>

        {/* ACTION BUTTONS */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommand}
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-[#00f0ff]/50 text-slate-300 hover:text-[#00f0ff] text-xs font-mono transition-all"
            title="Open Command Center (Ctrl + K)"
          >
            <Command className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span>CMD</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400">Ctrl+K</kbd>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 text-slate-300 hover:text-purple-400 transition-all"
            title={isMuted ? 'Enable Sci-Fi Audio' : 'Mute Sci-Fi Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-purple-400 animate-pulse" />}
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={toggleTheme}
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 transition-all"
            title={isDark ? 'Light Mode' : 'Cyberpunk Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Resume Download CTA */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => audioSynth.playHoverSound()}
            className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all transform hover:-translate-y-0.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex sm:hidden items-center space-x-2">
          <button
            onClick={onOpenCommand}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#00f0ff]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden glass-panel border-b border-[#00f0ff]/30 px-6 py-6 mt-2 space-y-3"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="w-full text-left py-2 text-sm font-medium text-slate-200 hover:text-[#00f0ff] border-b border-slate-900"
              >
                {link.name}
              </button>
            ))}
            <div className="flex items-center justify-between pt-4">
              <button
                onClick={onToggleSound}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-slate-900 text-xs text-slate-300"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-purple-400" />}
                <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
              </button>
              <button
                onClick={toggleTheme}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-slate-900 text-xs text-slate-300"
              >
                {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
