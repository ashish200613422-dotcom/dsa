import { motion } from 'framer-motion';
import { Calendar, Briefcase } from 'lucide-react';

const timelineData = [
  {
    role: 'Lead Creative Architect',
    company: 'Orbit Lab Studio',
    period: '2024 - PRESENT',
    description: 'Directing visual architectures, interactive canvas layouts, and next-gen frontend performance strategies for corporate clients.',
  },
  {
    role: 'Senior Frontend Engineer',
    company: 'Cyber Cloud Systems',
    period: '2022 - 2024',
    description: 'Designed core design libraries and micro-frontend structures. Optimized React apps, achieving a 40% loading speed boost.',
  },
  {
    role: 'Fullstack Web Developer',
    company: 'Delta Tech Solutions',
    period: '2020 - 2022',
    description: 'Built scalable backend microservices, REST frameworks, and interactive web layouts. Managed PostgreSQL indexes and cloud databases.',
  },
];

export default function Timeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    },
  };

  return (
    <section id="timeline" className="relative py-28 px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-20 text-center">
          <div className="flex items-center space-x-2 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-3">
            <Briefcase className="w-4 h-4" />
            <span>Path</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-futuristic">
            MY <span className="text-gradient-cyan-purple">TIMELINE</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mt-4 rounded-full" />
        </div>

        {/* Timeline Content */}
        <div className="relative">
          {/* Vertical central line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] timeline-line rounded-full transform -translate-x-1/2" />

          {/* Timeline Cards Container */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  className={`flex flex-col md:flex-row items-stretch w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Card Block */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="glass-panel glass-panel-hover p-6 rounded-2xl relative shadow-lg group">
                      
                      <div className={`absolute top-6 left-[-37px] md:left-auto md:right-[-45px] md:group-hover:scale-125 transition-transform duration-300 w-4 h-4 rounded-full bg-dark-void border-[3px] border-neon-cyan z-20 shadow-[0_0_10px_rgba(0,240,255,0.8)] ${
                        isEven ? 'md:right-auto md:left-[-45px]' : ''
                      }`} />

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                        <span className="text-xs font-black tracking-widest text-neon-cyan uppercase bg-neon-cyan/5 border border-neon-cyan/20 px-2 py-0.5 rounded w-max">
                          {item.period}
                        </span>
                        <span className="text-sm font-bold text-gray-200">{item.company}</span>
                      </div>

                      {/* Role Name */}
                      <h3 className="text-lg font-bold text-white mb-2 font-futuristic group-hover:text-neon-cyan transition-colors duration-300">
                        {item.role}
                      </h3>

                      {/* Body Description */}
                      <p className="text-sm text-gray-400 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Empty Spacer Column for centering */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
