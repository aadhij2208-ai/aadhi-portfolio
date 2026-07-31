import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../data/portfolioData';
import { Zap, Code, Clock, Award } from 'lucide-react';

const STAT_ICONS = [Code, Zap, Clock, Award];

function CounterNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = Math.ceil(value / (duration / 50));
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel border border-[#00f0ff]/30 rounded-3xl p-8 sm:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            {STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx] || Zap;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center p-4 first:pt-0 pt-6 lg:pt-4"
                >
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-[#00f0ff] mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight text-glow-blue">
                    <CounterNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <span className="mt-2 text-xs sm:text-sm font-medium text-slate-400 font-sans uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
