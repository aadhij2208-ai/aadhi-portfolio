import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Terminal, Zap, Globe, Palette, Atom, Wind, Server, GitBranch, Code, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { audioSynth } from '../utils/audioSynth';
import { GithubIcon } from './ui/SocialIcons';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Cpu,
  Terminal,
  Zap,
  Globe,
  Palette,
  Atom,
  Wind,
  Server,
  GitBranch,
  Github: GithubIcon,
  Code,
  Wrench
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

  const displayedCategories = activeCategory === 'All'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter((c) => c.title === activeCategory);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Holographic <span className="gradient-text">Skill Matrix</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Core programming languages, frameworks, backend engines, and developer tools.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  audioSynth.playClickSound();
                  setActiveCategory(cat);
                }}
                className={`px-5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#00f0ff] to-purple-600 text-slate-950 shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                    : 'glass-panel text-slate-400 hover:text-white border-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Holographic Cards Grid */}
        <div className="space-y-12">
          {displayedCategories.map((category) => {
            const CatIcon = ICON_MAP[category.icon] || Code2;

            return (
              <div key={category.title} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                  <div
                    className="p-2 rounded-xl border border-slate-800"
                    style={{ color: category.color, backgroundColor: `${category.color}10` }}
                  >
                    <CatIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">{category.title}</h3>
                </div>

                {/* Skills Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.skills.map((skill) => {
                    const SkillIcon = ICON_MAP[skill.icon] || Code2;

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -8, scale: 1.02, rotateX: 5, rotateY: 5 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        onMouseEnter={() => audioSynth.playHoverSound()}
                        className="glass-panel border border-slate-800/80 hover:border-[#00f0ff]/50 rounded-2xl p-6 relative group overflow-hidden shadow-lg transition-all"
                      >
                        {/* Glowing Background Hover Effect */}
                        <div
                          className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-40 pointer-events-none"
                          style={{ backgroundColor: category.color }}
                        />

                        {/* Card Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-cyan-400/50 transition-colors"
                            style={{ color: category.color }}
                          >
                            <SkillIcon className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-cyan-300">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Skill Name */}
                        <h4 className="text-lg font-bold text-white group-hover:text-[#00f0ff] transition-colors">
                          {skill.name}
                        </h4>

                        {/* Skill Description */}
                        <p className="mt-1 text-xs text-slate-400 leading-relaxed font-sans min-h-[36px]">
                          {skill.description}
                        </p>

                        {/* Holographic Level Bar */}
                        <div className="mt-4 w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${category.color}, #00f0ff)`
                            }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
