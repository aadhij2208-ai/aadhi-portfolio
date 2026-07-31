import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, Eye } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { audioSynth } from '../utils/audioSynth';
import { GithubIcon } from './ui/SocialIcons';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'Frontend', 'AI & Python', 'Systems'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-[#00f0ff]/30 text-xs font-mono text-cyan-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>FEATURED WORK & REPOSITORIES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Innovative web applications, AI integration tools, and high-performance algorithms.
          </p>
        </div>

        {/* Filter Categories */}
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10, rotateX: 3, rotateY: 3 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20 }}
              onMouseEnter={() => audioSynth.playHoverSound()}
              className="glass-panel border border-slate-800 hover:border-[#00f0ff]/50 rounded-3xl overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-[0_15px_35px_rgba(0,240,255,0.25)] transition-all"
            >
              {/* Card Thumbnail */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 border border-[#00f0ff]/40 text-[#00f0ff] backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Inspect Button overlay */}
                <button
                  onClick={() => {
                    audioSynth.playClickSound();
                    setSelectedProject(project);
                  }}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 cursor-pointer"
                >
                  <div className="px-4 py-2 rounded-full bg-[#00f0ff] text-slate-950 font-bold text-xs flex items-center space-x-2 shadow-lg shadow-cyan-400/50">
                    <Eye className="w-4 h-4" />
                    <span>Quick View</span>
                  </div>
                </button>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00f0ff] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    onMouseEnter={() => audioSynth.playHoverSound()}
                    className="flex items-center space-x-1.5 text-xs font-mono font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Code</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    onMouseEnter={() => audioSynth.playHoverSound()}
                    className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#00f0ff] hover:text-cyan-300 transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
}
