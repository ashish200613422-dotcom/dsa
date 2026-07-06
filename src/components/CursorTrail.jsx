import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorTrail() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for cursor trail delay (lag effect)
  const trailX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const trailY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  // Fast springs for the immediate dot
  const dotX = useSpring(mouseX, { stiffness: 350, damping: 25 });
  const dotY = useSpring(mouseY, { stiffness: 350, damping: 25 });

  useEffect(() => {
    // Check if device is desktop
    const checkDevice = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      // Scale cursor up when hovering interactive elements
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.getAttribute('role') === 'button' ||
        target.classList.contains('interactive-hover');

      setIsHovering(isInteractive);
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseover', handleMouseOver);
    }

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile, mouseX, mouseY]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer Glowing Cursor Aura */}
      <motion.div
        className="cursor-glow"
        style={{
          left: trailX,
          top: trailY,
        }}
      />
      {/* Inner Neon Dot */}
      <motion.div
        className="cursor-dot"
        style={{
          left: dotX,
          top: dotY,
        }}
        animate={{
          scale: isHovering ? 2.5 : 1,
          backgroundColor: isHovering ? '#a855f7' : '#00f0ff', // Cyan normal, purple on hover
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
