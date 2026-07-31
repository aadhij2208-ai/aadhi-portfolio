import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Code, User, Briefcase, Award, Mail, Terminal, Volume2, Moon, Sun, X, FileText } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  toggleTheme: () => void;
  isDark: boolean;
  onToggleSound: () => void;
  isMuted: boolean;
}

export default function CommandPalette({
  isOpen,
  onClose,
  toggleTheme,
  isDark,
  onToggleSound,
  isMuted
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          audioSynth.playClickSound();
          // Reset query when opening
          setQuery('');
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const actions = [
    { id: 'home', title: 'Navigate to Home', category: 'Navigation', icon: Terminal, action: () => scrollToSection('hero') },
    { id: 'about', title: 'Navigate to About Me', category: 'Navigation', icon: User, action: () => scrollToSection('about') },
    { id: 'skills', title: 'Navigate to Holographic Skills', category: 'Navigation', icon: Code, action: () => scrollToSection('skills') },
    { id: 'projects', title: 'Navigate to 3D Projects', category: 'Navigation', icon: Briefcase, action: () => scrollToSection('projects') },
    { id: 'experience', title: 'Navigate to Experience', category: 'Navigation', icon: Briefcase, action: () => scrollToSection('experience') },
    { id: 'certificates', title: 'Navigate to Certificates', category: 'Navigation', icon: Award, action: () => scrollToSection('certificates') },
    { id: 'contact', title: 'Navigate to Contact', category: 'Navigation', icon: Mail, action: () => scrollToSection('contact') },
    {
      id: 'sound',
      title: isMuted ? 'Enable Ambient Sci-Fi Audio' : 'Mute Ambient Audio',
      category: 'Preferences',
      icon: Volume2,
      action: () => {
        onToggleSound();
        onClose();
      }
    },
    {
      id: 'theme',
      title: isDark ? 'Switch to Light Mode' : 'Switch to Cyberpunk Dark Mode',
      category: 'Preferences',
      icon: isDark ? Sun : Moon,
      action: () => {
        toggleTheme();
        onClose();
      }
    },
    {
      id: 'resume',
      title: 'Download Aadhi Raj J Resume',
      category: 'Actions',
      icon: FileText,
      action: () => {
        window.open('/resume.pdf', '_blank');
        onClose();
      }
    }
  ];

  const scrollToSection = (id: string) => {
    audioSynth.playClickSound();
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredActions = actions.filter((act) =>
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-start justify-center pt-20 px-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl glass-panel border border-[#00f0ff]/40 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.25)] overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-[#00f0ff]/20 bg-slate-950/60">
              <Search className="w-5 h-5 text-[#00f0ff] mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or section name... (e.g. Projects, Skills, Resume)"
                className="w-full bg-transparent text-white placeholder-slate-400 font-mono text-sm focus:outline-none"
                autoFocus
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredActions.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-sm font-mono">
                  No matching cyber commands found.
                </div>
              ) : (
                filteredActions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      onMouseEnter={() => audioSynth.playHoverSound()}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-cyan-500/10 border border-transparent hover:border-[#00f0ff]/30 text-left transition-all group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-400/50 text-[#00f0ff]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300">
                          {item.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                        {item.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <div className="flex items-center space-x-3">
                <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">ESC</kbd> to exit</span>
              </div>
              <span className="text-[#00f0ff]">AADHI.CMD v2035</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
