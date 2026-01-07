
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Background3D: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Parallax effects for different layers
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const particleY = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const driftY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden bg-[#020202]">
      
      {/* 1. Ambient Glows */}
      <motion.div style={{ y: driftY }} className="absolute inset-0">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] rounded-full bg-violet-900/10 blur-[180px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-amber-900/5 blur-[180px]" />
        <div className="absolute top-[30%] left-[40%] w-[60%] h-[60%] rounded-full bg-[#8e8aff]/5 blur-[200px]" />
      </motion.div>

      {/* 2. Rotating 3D Gradient Rings */}
      <motion.div style={{ y: ringY }} className="absolute inset-0 flex items-center justify-center opacity-20">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
            className="absolute border border-white/5 rounded-full"
            style={{
              width: `${(i + 1) * 40}vw`,
              height: `${(i + 1) * 40}vw`,
              borderWidth: '1px',
              borderStyle: 'dashed',
              borderColor: i === 1 ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255, 255, 255, 0.05)',
            }}
          />
        ))}
      </motion.div>

      {/* 3. Perspective Grid */}
      <motion.div 
        style={{ y: gridY }}
        className="absolute inset-0 flex items-center justify-center z-10"
      >
        <div 
          className="absolute bottom-[-30%] w-[250%] h-[150%] origin-bottom"
          style={{ 
            perspective: '1500px',
            transform: 'rotateX(75deg)',
          }}
        >
          <div 
            className="w-full h-full"
            style={{ 
              backgroundImage: `
                linear-gradient(to right, rgba(142, 138, 255, 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(142, 138, 255, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)',
            }}
          />
        </div>
      </motion.div>

      {/* 4. Golden Orbs & Particle Systems */}
      <motion.div style={{ y: particleY }} className="absolute inset-0 z-20">
        {/* Golden Orbs */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              opacity: 0,
            }}
            animate={{
              opacity: [0, 0.4, 0],
              y: ['0%', '-20%'],
              x: ['0%', `${(Math.random() - 0.5) * 10}%`],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-32 h-32 rounded-full blur-[60px]"
            style={{
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
            }}
          />
        ))}

        {/* Small Particles */}
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={`part-${i}`}
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{
              y: [null, `${Math.random() * 20 - 10}%`],
              x: [null, `${Math.random() * 20 - 10}%`],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut'
            }}
            className={`absolute rounded-full ${i % 3 === 0 ? 'bg-amber-500 w-1.5 h-1.5' : 'bg-white w-1 h-1'} opacity-20`}
            style={{
              boxShadow: i % 3 === 0 ? '0 0 10px rgba(245, 158, 11, 0.5)' : 'none',
            }}
          />
        ))}
      </motion.div>

      {/* 5. Overlay Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80 z-30" />
      
    </div>
  );
};

export default Background3D;
