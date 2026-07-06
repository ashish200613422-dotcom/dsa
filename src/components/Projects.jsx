import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ExternalLink, Sparkles } from 'lucide-react';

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

const categories = ['All', 'Frontend', 'Backend', 'Design'];

const projectsData = [
  {
    id: 1,
    title: 'Gravity Anomalies Dashboard',
    description: 'A WebGL physics-simulated dashboard visualizing real-time orbital fluctuations and magnetic spikes.',
    category: 'Frontend',
    tags: ['React', 'Three.js', 'Framer Motion', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://github.com',
  },
  {
    id: 2,
    title: 'Void API Core Gateway',
    description: 'Ultra high-throughput proxy server with custom rate-limiting middleware, cached memory states, and automated telemetry logs.',
    category: 'Backend',
    tags: ['Node.js', 'Redis', 'gRPC', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://github.com',
  },
  {
    id: 3,
    title: 'Lumina Web3 NFT Marketplace',
    description: 'Frictionless and decentralized digital gallery integrating smart contracts, metamask logins, and IPFS assets caching.',
    category: 'Design',
    tags: ['Next.js', 'Ethers.js', 'Solidity', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://github.com',
  },
  {
    id: 4,
    title: 'Stellar Shader Engine',
    description: 'Custom GLSL shaders canvas painting mathematical structures, fractal galaxies, and noise animations based on user interaction.',
    category: 'Frontend',
    tags: ['HTML5 Canvas', 'GLSL', 'Vite', 'CSS3'],
    github: 'https://github.com',
    live: 'https://github.com',
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === 'All') return true;
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="relative py-28 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center space-x-2 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-3">
            <Layers className="w-4 h-4" />
            <span>Showcase</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-futuristic">
            PROJECTS
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mt-4 rounded-full" />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center space-x-2 mb-12 flex-wrap gap-y-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full border transition-all duration-300 ${
                  isActive 
                    ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/5 shadow-[0_0_15px_rgba(0,240,255,0.15)]' 
                    : 'border-white/5 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    className="absolute inset-0 rounded-full bg-neon-cyan/5 border border-neon-cyan/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col justify-between min-h-[250px] relative overflow-hidden group shadow-[0_15px_30px_rgba(0,0,0,0.4)] border border-white/5"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-neon-cyan px-2 py-0.5 rounded border border-neon-cyan/30 bg-neon-cyan/5">
                      {project.category}
                    </span>
                    <div className="flex items-center space-x-3 text-gray-400">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="hover:text-neon-cyan transition-colors duration-200"
                        aria-label="GitHub Repository"
                      >
                        <GithubIcon className="w-5 h-5" />
                      </a>
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="hover:text-neon-purple transition-colors duration-200"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 font-futuristic group-hover:text-neon-cyan transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="text-[11px] font-semibold text-gray-400 px-3 py-1 rounded-full bg-white/5 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
