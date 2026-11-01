import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[99999]"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, #ff2a2a 0%, #ff6b6b 40%, #ffffff 70%, #ff2a2a 100%)',
          boxShadow: '0 0 10px rgba(255,42,42,0.8), 0 0 30px rgba(255,42,42,0.4)',
        }}
      />
    </motion.div>
  );
}
