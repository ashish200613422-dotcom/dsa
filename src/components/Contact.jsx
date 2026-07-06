import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, MessageSquare, ShieldCheck } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate sending API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1800);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="relative py-28 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="flex items-center space-x-2 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-3">
            <Mail className="w-4 h-4" />
            <span>Connect</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-futuristic">
            CONTACT <span className="text-gradient-cyan-purple">ME</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Card Block */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white font-futuristic">LET'S START A PROJECT</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                Have an idea for a web layout, an interactive application, or need some robust fullstack engineering? Send me a message, and let's craft something premium together.
              </p>
              
              <div className="flex items-center space-x-4 p-4 rounded-xl glass-panel border border-white/5 w-max">
                <div className="p-3 rounded-lg bg-neon-cyan/5 text-neon-cyan border border-neon-cyan/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Direct Email</p>
                  <a href="mailto:hello@antigravity.io" className="text-sm font-semibold text-white hover:text-neon-cyan transition-colors">
                    hello@antigravity.io
                  </a>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="space-y-4">
              <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">Social Channels</p>
              <div className="flex items-center space-x-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3.5 rounded-xl glass-panel text-gray-400 hover:text-white border border-white/5 hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.15)] transition-all duration-300 group"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3.5 rounded-xl glass-panel text-gray-400 hover:text-white border border-white/5 hover:border-neon-purple/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3.5 rounded-xl glass-panel text-gray-400 hover:text-white border border-white/5 hover:border-neon-pink/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.15)] transition-all duration-300 group"
                  aria-label="Twitter / X"
                >
                  <TwitterIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Block */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden shadow-2xl border border-white/5">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.15)] rounded-xl outline-none text-white text-sm transition-all duration-300 placeholder-gray-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.15)] rounded-xl outline-none text-white text-sm transition-all duration-300 placeholder-gray-500"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    placeholder="Describe your project goals"
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.15)] rounded-xl outline-none text-white text-sm transition-all duration-300 placeholder-gray-500 resize-none"
                  />
                </div>

                <div className="relative">
                  <AnimatePresence mode="wait">
                    {isSent ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center space-x-2 text-emerald-400 text-sm font-semibold py-4"
                      >
                        <ShieldCheck className="w-5 h-5" />
                        <span>Message transmitted successfully!</span>
                      </motion.div>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center justify-center space-x-2 w-full px-6 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-void font-bold rounded-xl btn-glow-cyan transition-all duration-300 disabled:opacity-50 hover:scale-[1.02]"
                      >
                        <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                        <Send className="w-4 h-4" />
                      </button>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
