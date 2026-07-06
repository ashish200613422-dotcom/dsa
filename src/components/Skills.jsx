import { motion } from 'framer-motion';
import { Cpu, Layout, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'TypeScript / JS', level: 88 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    title: 'Backend Engineering',
    icon: Database,
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'GraphQL / REST APIs', level: 82 },
      { name: 'PostgreSQL / MongoDB', level: 80 },
      { name: 'Python / Flask', level: 75 },
    ],
  },
  {
    title: 'DevOps & Tooling',
    icon: Cpu,
    skills: [
      { name: 'Git / GitHub CI-CD', level: 88 },
      { name: 'Docker Containers', level: 72 },
      { name: 'AWS / Vercel Deploy', level: 80 },
      { name: 'Vite / Webpack build', level: 85 },
    ],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    },
  };

  return (
    <section id="skills" className="relative py-28 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="flex items-center space-x-2 text-neon-purple text-xs font-semibold uppercase tracking-widest mb-3">
            <Cpu className="w-4 h-4" />
            <span>Abilities</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-futuristic">
            MY <span className="text-gradient-purple-pink">SKILLS</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-neon-purple to-neon-pink mt-4 rounded-full" />
        </div>

        {/* Skill Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div 
                key={idx}
                variants={cardVariants}
                className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col justify-between shadow-[0_0_20px_rgba(0,0,0,0.3)] relative overflow-hidden group"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-neon-purple">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-wide">{cat.title}</h3>
                  </div>

                  <div className="space-y-5">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-gray-300">
                          <span>{skill.name}</span>
                          <span className="text-gray-400">{skill.level}%</span>
                        </div>
                        {/* Progress Bar Container */}
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                            className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-pink shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
