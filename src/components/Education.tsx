import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, CheckCircle } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Education & <span className="gradient-text">Academics</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Formal Computer Science & Engineering degree coursework and foundational studies.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-panel border border-slate-800 hover:border-purple-500/50 rounded-3xl p-8 space-y-6 relative overflow-hidden group shadow-xl hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition-all"
            >
              {/* Floating Academic Icon */}
              <div className="absolute top-6 right-6 p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-110 transition-transform">
                {idx === 0 ? <GraduationCap className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {item.year}
                </span>
                <h3 className="text-2xl font-extrabold text-white pt-2">{item.title}</h3>
                <p className="text-cyan-400 font-mono text-sm font-semibold">{item.subtitle}</p>
                <p className="text-xs text-slate-400 font-mono">{item.organization}</p>
              </div>

              {/* Bullet Descriptions */}
              <div className="space-y-2.5 pt-2 border-t border-slate-800">
                {item.description.map((desc, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-slate-300 font-sans">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                    <span>{desc}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
