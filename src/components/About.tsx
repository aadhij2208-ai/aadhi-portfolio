import { motion } from 'framer-motion';
import { User, GraduationCap, Flame, Target, Calendar, CheckCircle2, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioSynth } from '../utils/audioSynth';

export default function About() {
  const milestones = [
    { year: '2025', title: 'Admitted to B.E Computer Science Engineering', desc: 'Began my journey at Mailam Engineering College, Villupuram !' },
    { year: '2025(nov-dec)', title: 'Exploring Technical Communities', desc: 'Mastered C, C++ , Web Development and Participated in technical events, workshops, and college competitions..' },
    { year: '2026', title: 'Built tnVoting – Project Innovation', desc: 'Built tnVoting with my team and secured 2nd Prize in the College Project Contest.' },
    { year: 'Present', title: 'Continuous Learning & Self Growth', desc: 'Participated in more technical events to enhance practical development skills and Learning' }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-[#00f0ff]/30 text-xs font-mono text-cyan-400">
            <User className="w-3.5 h-3.5" />
            <span>DISCOVER THE DEVELOPER</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Bridging theoretical computer science principles with cutting-edge web technologies.
          </p>
        </div>

        {/* Main Grid: Glass Profile Card & Interactive Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* GLASS PROFILE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 glass-panel border border-[#00f0ff]/30 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between shadow-[0_0_40px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[90px] pointer-events-none" />

            <div className="space-y-6">
              {/* Photo & Quick Title Header */}
              <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-800">
                {/* Cyberpunk Photo Frame */}
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-600 opacity-75 blur group-hover:opacity-100 transition duration-300"></div>
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.name}
                    className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-2 border-slate-950 shadow-2xl"
                  />
                  <div className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-slate-950 border border-cyan-400 text-[#00f0ff] shadow-md">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-2xl font-bold text-white tracking-wide">{PERSONAL_INFO.name}</h3>
                  <div className="text-cyan-400 text-xs font-mono font-medium flex items-center justify-center sm:justify-start gap-1">
                    <GraduationCap className="w-4 h-4 text-purple-400" />
                    <span>{PERSONAL_INFO.degree}</span>
                  </div>
                  <span className="inline-block mt-2 px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-mono">
                    Anna University Affiliated
                  </span>
                </div>
              </div>

              {/* Information Detail Blocks */}
              <div className="grid grid-cols-1 gap-4 font-sans">
                {/* Passion Box */}
                <div
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-400/40 transition-all space-y-1.5"
                >
                  <div className="flex items-center space-x-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <span>Passion</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {PERSONAL_INFO.passion}
                  </p>
                </div>

                {/* Mission Box */}
                <div
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-400/40 transition-all space-y-1.5"
                >
                  <div className="flex items-center space-x-2 text-purple-400 text-xs font-mono font-bold uppercase tracking-wider">
                    <Target className="w-4 h-4 text-purple-400" />
                    <span>Mission</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {PERSONAL_INFO.mission}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Footer */}
            <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>LOCATION: {PERSONAL_INFO.location}</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> AVAILABLE FOR HIRE
              </span>
            </div>
          </motion.div>

          {/* ANIMATED TIMELINE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 glass-panel border border-slate-800 rounded-3xl p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-8 pb-4 border-b border-slate-800">
                <Calendar className="w-5 h-5 text-[#00f0ff]" />
                <h3 className="text-xl font-bold text-white tracking-wide">Academic & Tech Growth Timeline</h3>
              </div>

              <div className="relative pl-6 space-y-8 border-l-2 border-slate-800">
                {milestones.map((m, idx) => (
                  <div key={idx} className="relative group">
                    {/* Glowing Node */}
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-950 border-2 border-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:shadow-[0_0_12px_#00f0ff] transition-all" />

                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                        {m.year}
                      </span>
                      <h4 className="text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {m.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
