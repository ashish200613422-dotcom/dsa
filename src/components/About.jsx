import { motion } from 'framer-motion';
import { User, Code, Layers, Cpu } from 'lucide-react';

const metrics = [
  { label: 'Years Experience', value: '4+', icon: Cpu, color: 'text-neon-cyan' },
  { label: 'Completed Projects', value: '25+', icon: Code, color: 'text-neon-purple' },
  { label: 'Open Source', value: '10+', icon: Layers, color: 'text-neon-pink' },
];

export default function About() {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="relative py-28 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="flex items-center space-x-2 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-3">
            <User className="w-4 h-4" />
            <span>Identity</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-futuristic">
            ABOUT <span className="text-gradient-cyan-purple">ME</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mt-4 rounded-full" />
        </div>

        {/* Section Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio Column */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInVariants}
            className="lg:col-span-7 space-y-6 text-gray-300"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Defying typical design limits with creative frontend and robust backend code.
            </h3>
            
            <p className="leading-relaxed">
              Hello! I'm a developer who loves building interfaces that feel interactive, fast, and weightless. I focus on bridging the gap between artistic visual aesthetics and bulletproof software engineering. 
            </p>
            
            <p className="leading-relaxed">
              My engineering journey is driven by curiosity and a commitment to high-performance layouts. Whether it is canvas-driven particle systems, 3D math transformations, or reactive microservices, I build to exceed expectation.
            </p>

            <div className="pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-400">
              <div>
                <span className="text-white font-semibold">Specialization:</span> Interactive Frontend & Fullstack Architecture
              </div>
              <div>
                <span className="text-white font-semibold">Location:</span> Planet Earth (Remote)
              </div>
              <div>
                <span className="text-white font-semibold">Interests:</span> Physics simulations, WebGL, Generative Art, Space
              </div>
              <div>
                <span className="text-white font-semibold">Design philosophy:</span> Performance first, details matter, stay curious.
              </div>
            </div>
          </motion.div>

          {/* Metrics Column */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInVariants}
            className="lg:col-span-5 flex flex-col space-y-6"
          >
            {metrics.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={index} 
                  className="glass-panel glass-panel-hover p-6 rounded-2xl flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">{item.label}</p>
                    <p className="text-3xl font-extrabold text-white font-futuristic">{item.value}</p>
                  </div>
                  <div className={`p-4 rounded-xl bg-white/5 border border-white/5 ${item.color} group-hover:scale-110 transition-transform duration-300 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
