
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Eye, Bot, Download, Star, Tv, Zap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => {
  const cardRef = useRef(null);
  
  // Track individual card scroll progress for independent parallax
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Transform scroll progress to a subtle y-offset
  // Moving from negative to positive makes the icon move slower than the scroll
  const iconParallax = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const smoothIconY = useSpring(iconParallax, { stiffness: 100, damping: 30 });

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group glass-card p-10 rounded-[2.5rem] border-white/5 hover:border-[#8e8aff]/30 transition-all hover:bg-white/5"
    >
      <motion.div 
        style={{ y: smoothIconY }}
        whileHover={{ 
          scale: 1.1,
        }}
        className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-[#8e8aff] group-hover:text-black transition-colors duration-500 relative overflow-hidden"
      >
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-[#8e8aff]/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
        />
        <motion.div
          className="relative z-10"
          whileHover={{
            scale: 1.1,
          }}
        >
          <Icon className="w-6 h-6" />
        </motion.div>
      </motion.div>
      <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter text-gradient">{title}</h3>
      <p className="text-white/40 font-medium leading-relaxed text-sm">
        {description}
      </p>
    </motion.div>
  );
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="text-[#8e8aff] font-black uppercase tracking-[0.3em] text-xs">THE ECOSYSTEM</span>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mt-4 italic">
            DEFINING THE <span className="opacity-30">STANDARD.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Eye} 
            title="8K Ultra Reality" 
            description="True 8K resolution at 60FPS. Experience the texture of cinema as the director intended."
            delay={0.1}
          />
          <FeatureCard 
            icon={Bot} 
            title="Neural Curation" 
            description="Our Pro-tier AI predicts your mood and suggests the perfect visual journey."
            delay={0.2}
          />
          <FeatureCard 
            icon={Download} 
            title="Lossless Offline" 
            description="Download bit-for-bit copies of your favorite films for disconnected viewing."
            delay={0.3}
          />
          <FeatureCard 
            icon={Star} 
            title="Global Premieres" 
            description="Access exclusive festival winners and indie premieres before anywhere else."
            delay={0.4}
          />
          <FeatureCard 
            icon={Tv} 
            title="Ecosystem Sync" 
            description="Handoff seamlessly between your Vision Pro, TV, and mobile devices."
            delay={0.5}
          />
          <FeatureCard 
            icon={Zap} 
            title="Instant Light" 
            description="No buffering. No latency. Just pure cinematic immersion from the first tap."
            delay={0.6}
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
