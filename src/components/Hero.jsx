import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center space-y-6"
        >
          {/* Status Badge */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-neon-cyan/20 text-xs font-semibold text-neon-cyan tracking-wider uppercase shadow-[0_0_15px_rgba(0,240,255,0.05)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for Hire</span>
          </motion.div>

          {/* Title */}
          <motion.div variants={itemVariants} className="space-y-4 max-w-4xl">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none text-white font-futuristic">
              <span className="block text-gradient-cyan-purple drop-shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                ANTIGRAVITY
              </span>
              <span className="block text-2xl sm:text-4xl md:text-5xl mt-3 font-sans text-gray-200 font-medium">
                Creative Developer & UX Architect
              </span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Defying the gravity of traditional layouts. We craft immersive, high-performance web experiences using custom graphics, interactive canvases, and pixel-perfect responsiveness.
          </motion.p>

          {/* Interactive CTA buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-dark-void font-bold rounded-xl btn-glow-cyan transition-transform duration-300 hover:scale-105"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 glass-panel text-white hover:text-neon-cyan border border-white/10 hover:border-neon-cyan/50 rounded-xl transition-all duration-300 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
            >
              <Terminal className="w-4 h-4" />
              <span>Let's Connect</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Hero bottom fade mask */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-dark-void to-transparent pointer-events-none" />
    </section>
  );
}
