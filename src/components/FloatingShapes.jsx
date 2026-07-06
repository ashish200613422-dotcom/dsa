import { motion } from 'framer-motion';

export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Aurora Radial Highlights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full aurora-cyan blur-[120px] opacity-40 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full aurora-purple blur-[120px] opacity-40 animate-pulse-slow" />
      <div className="absolute top-[30%] right-[15%] w-[35%] h-[35%] rounded-full aurora-pink blur-[100px] opacity-25" />

      {/* Floating Glassmorphic Shapes */}
      {/* Circle 1 */}
      <motion.div
        className="absolute top-[20%] left-[10%] w-24 h-24 rounded-full border border-white/10 bg-white/5 backdrop-blur-[3px] shadow-[0_0_15px_rgba(0,240,255,0.15)]"
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Donut/Ring 1 */}
      <motion.div
        className="absolute top-[60%] left-[5%] w-32 h-32 rounded-full border-8 border-purple-500/10 bg-transparent backdrop-blur-[1px] shadow-[0_0_20px_rgba(168,85,247,0.1)]"
        animate={{
          y: [0, 40, 0],
          x: [0, -20, 0],
          rotate: [0, -360],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Hexagon/Square 1 */}
      <motion.div
        className="absolute top-[15%] right-[10%] w-20 h-20 border border-cyan-500/20 bg-cyan-500/5 backdrop-blur-[2px] rounded-[20%] shadow-[0_0_15px_rgba(0,240,255,0.1)]"
        animate={{
          y: [0, 35, 0],
          x: [0, -25, 0],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Circle 2 */}
      <motion.div
        className="absolute bottom-[20%] left-[25%] w-16 h-16 rounded-full border border-white/10 bg-white/5 backdrop-blur-[4px] shadow-[0_0_10px_rgba(255,255,255,0.05)]"
        animate={{
          y: [0, -25, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Triangle/Abstract 2 */}
      <motion.div
        className="absolute bottom-[15%] right-[20%] w-28 h-28 border border-purple-500/20 bg-purple-500/5 backdrop-blur-[2px] rounded-[30%] shadow-[0_0_25px_rgba(168,85,247,0.15)]"
        animate={{
          y: [0, -45, 0],
          x: [0, 30, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Small floating dots */}
      <div className="absolute top-[45%] left-[50%] w-2 h-2 rounded-full bg-cyan-400 opacity-60 animate-ping" />
      <div className="absolute top-[75%] left-[80%] w-3 h-3 rounded-full bg-purple-400 opacity-55 animate-pulse" />
    </div>
  );
}
