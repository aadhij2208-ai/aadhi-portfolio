import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Loader from './components/ui/Loader';
import CustomCursor from './components/ui/CustomCursor';
import CommandPalette from './components/ui/CommandPalette';
import BackgroundCanvas from './components/3d/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { audioSynth } from './utils/audioSynth';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Initialize Lenis Inertia Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => {
    audioSynth.playClickSound();
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  };

  const toggleSound = () => {
    const muted = audioSynth.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className={`min-h-screen relative overflow-x-hidden ${isDark ? 'dark bg-[#050505] text-white' : 'light bg-slate-50 text-slate-900'}`}>
      
      {/* Glitch Loading Screen */}
      {loading && <Loader onFinish={() => setLoading(false)} />}

      {/* Laser Custom Cursor */}
      <CustomCursor />

      {/* Command Spotlight Modal (Ctrl+K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        toggleTheme={toggleTheme}
        isDark={isDark}
        onToggleSound={toggleSound}
        isMuted={isMuted}
      />

      {/* 3D Particle Galaxy Canvas */}
      <BackgroundCanvas />

      {/* Navigation */}
      <Navbar
        onOpenCommand={() => setCommandPaletteOpen(true)}
        toggleTheme={toggleTheme}
        isDark={isDark}
        isMuted={isMuted}
        onToggleSound={toggleSound}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-12">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Stats />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
