import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { audioSynth } from '../utils/audioSynth';

export default function Certificates() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    audioSynth.playClickSound();
    setCurrentIndex((prev) => (prev === 0 ? CERTIFICATES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    audioSynth.playClickSound();
    setCurrentIndex((prev) => (prev === CERTIFICATES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="certificates" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-400">
            <Award className="w-3.5 h-3.5" />
            <span>VERIFIED CREDENTIALS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Certifications & <span className="gradient-text">Badges</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Industry recognized certifications in Full Stack Development, Data Structures, and Python.
          </p>
        </div>

        {/* CAROUSEL CONTAINER */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Main Active Card */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-panel border border-[#00f0ff]/40 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_0_40px_rgba(0,240,255,0.2)]"
          >
            {/* Certificate Image */}
            <div className="md:col-span-5 relative h-64 md:h-auto overflow-hidden bg-slate-950">
              <img
                src={CERTIFICATES[currentIndex].image}
                alt={CERTIFICATES[currentIndex].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute top-4 left-4 p-2 rounded-xl bg-slate-950/80 border border-amber-400 text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            {/* Certificate Metadata Details */}
            <div className="md:col-span-7 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    Issued {CERTIFICATES[currentIndex].date}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    ID: {CERTIFICATES[currentIndex].credentialId}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-wide">
                  {CERTIFICATES[currentIndex].title}
                </h3>
                <p className="text-sm font-mono text-[#00f0ff]">
                  Issuer: {CERTIFICATES[currentIndex].issuer}
                </p>

                {/* Covered Skills */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono text-slate-400">Validated Skills:</span>
                  <div className="flex flex-wrap gap-2">
                    {CERTIFICATES[currentIndex].skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verify Link */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <a
                  href={CERTIFICATES[currentIndex].verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <span className="text-xs font-mono text-slate-500">
                  {currentIndex + 1} of {CERTIFICATES.length}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Carousel Navigation Arrows */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={prevSlide}
              onMouseEnter={() => audioSynth.playHoverSound()}
              className="p-3 rounded-full glass-panel border border-slate-800 hover:border-[#00f0ff] text-slate-300 hover:text-[#00f0ff] transition-all shadow-md cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex space-x-2">
              {CERTIFICATES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    audioSynth.playClickSound();
                    setCurrentIndex(idx);
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentIndex === idx
                      ? 'bg-[#00f0ff] w-8 shadow-[0_0_10px_#00f0ff]'
                      : 'bg-slate-800 hover:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              onMouseEnter={() => audioSynth.playHoverSound()}
              className="p-3 rounded-full glass-panel border border-slate-800 hover:border-[#00f0ff] text-slate-300 hover:text-[#00f0ff] transition-all shadow-md cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
