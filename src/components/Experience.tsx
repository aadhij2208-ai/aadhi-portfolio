import { motion } from 'framer-motion';
import { Briefcase, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-mono text-blue-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER PATHWAY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Practical <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Internships, tech leadership, and open-source software contributions.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00f0ff] via-purple-500 to-transparent sm:-translate-x-1/2" />

          <div className="space-y-12">
            {EXPERIENCE_TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Glowing Center Node Indicator */}
                  <div className="absolute left-4 sm:left-1/2 top-0 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-950 border-2 border-[#00f0ff] shadow-[0_0_15px_#00f0ff] z-20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
                  </div>

                  {/* Card Content */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0">
                    <div className="glass-panel border border-slate-800 hover:border-[#00f0ff]/40 rounded-3xl p-6 space-y-4 transition-all shadow-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                          {item.year}
                        </span>
                        <div className="flex items-center space-x-1 text-slate-400 text-xs font-mono">
                          <Building2 className="w-3.5 h-3.5 text-purple-400" />
                          <span>{item.organization}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-white tracking-wide">{item.title}</h3>
                        <p className="text-xs text-purple-400 font-mono font-semibold">{item.subtitle}</p>
                      </div>

                      {/* Bullet points */}
                      <ul className="space-y-2 text-xs text-slate-300 font-sans">
                        {item.description.map((bullet, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00f0ff] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
