import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioSynth } from '../utils/audioSynth';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    audioSynth.playClickSound();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Trigger Confetti Blast!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#a855f7', '#38bdf8']
      });

      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-[#00f0ff]/30 text-xs font-mono text-cyan-400">
            <Mail className="w-3.5 h-3.5" />
            <span>TRANSMIT A SIGNAL</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans">
            Interested in collaboration, internship opportunities, or building innovative projects together?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* CONTACT FORM GLASS CARD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel border border-[#00f0ff]/30 rounded-3xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.6)] relative overflow-hidden"
          >
            {submitted ? (
              <div className="py-16 text-center space-y-4 font-mono">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.5)]">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">TRANSMISSION RECEIVED!</h3>
                <p className="text-slate-400 text-sm font-sans max-w-md mx-auto">
                  Thank you for reaching out to Aadhi Raj J. Your message has been logged.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-slate-500 font-sans focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-slate-500 font-sans focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type your message or project requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white placeholder-slate-500 font-sans focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00f0ff] to-purple-600 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.7)] transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span className="font-mono text-xs animate-pulse">TRANSMITTING MESSAGE...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* SOCIAL & DIRECT CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-panel border border-slate-800 rounded-3xl p-8 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-wide">Direct Connectivity</h3>
              <p className="text-slate-400 text-sm font-sans leading-relaxed">
                Reach out via email or connect through professional developer channels.
              </p>

              <div className="space-y-4">
                {/* Email Item */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-[#00f0ff]/50 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-slate-950 text-[#00f0ff] group-hover:shadow-[0_0_15px_#00f0ff]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Primary Email</span>
                    <p className="text-sm font-semibold text-white group-hover:text-cyan-300">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                {/* Location Item */}
                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="p-3 rounded-xl bg-slate-950 text-purple-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Location</span>
                    <p className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="space-y-3 pt-6 border-t border-slate-800">
              <span className="text-xs font-mono text-slate-400">Connect On Networks:</span>
              <div className="flex space-x-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="flex-1 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-white text-white font-mono text-xs flex items-center justify-center space-x-2 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => audioSynth.playHoverSound()}
                  className="flex-1 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#00f0ff] text-cyan-400 font-mono text-xs flex items-center justify-center space-x-2 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
