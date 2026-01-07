
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Users, Clock, Star, Volume2 } from 'lucide-react';

const Hero: React.FC = () => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 overflow-hidden">
      
      {/* Decorative Mesh Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-[#8e8aff]/10 rounded-full blur-[120px] animate-mesh" />
        <div className="absolute bottom-[20%] right-[10%] w-[50vw] h-[50vw] bg-amber-500/5 rounded-full blur-[140px] animate-mesh" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Floating Golden 3D Orbs */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[25%] right-[15%] w-24 h-24 rounded-full glass-card border-white/20 flex items-center justify-center gold-glow z-0 opacity-40 md:opacity-100"
      >
        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full shadow-inner opacity-80" />
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[25%] left-[15%] w-16 h-16 rounded-full glass-card border-white/20 flex items-center justify-center gold-glow z-0 opacity-40 md:opacity-100"
      >
        <div className="w-10 h-10 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full shadow-inner opacity-80" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-card text-[10px] font-black uppercase tracking-[0.3em] mb-12 border-white/20 shadow-xl"
        >
          <span className="text-amber-500 animate-pulse">●</span> The Gold Standard of Streaming
        </motion.div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[110px] font-black leading-[1] tracking-tighter mb-10 text-gradient perspective-1000">
          CINEMA IN ITS <br />
          <span className="italic opacity-50 block mt-2">PUREST FORM.</span>
        </h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-16 font-medium leading-relaxed"
        >
          Not just another platform. A curated sanctuary of 8K masterpieces, 
          unreleased indies, and AI-driven cinematic intelligence.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24 relative"
        >
          <button className="w-full sm:w-auto group relative bg-white text-black px-12 py-5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-110 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.2)] active:scale-95">
            Start Your Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="relative w-full sm:w-auto">
            <button 
              onMouseEnter={() => setShowPreview(true)}
              onMouseLeave={() => setShowPreview(false)}
              className="w-full sm:w-auto px-12 py-5 rounded-2xl glass-card border-white/20 font-black text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              Watch Trailer
            </button>

            <AnimatePresence>
              {showPreview && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8, rotateX: -10 }}
                  animate={{ opacity: 1, y: -20, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8, rotateX: -10 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 h-36 rounded-2xl overflow-hidden glass-card border-white/30 shadow-[0_32px_64px_rgba(0,0,0,0.8)] z-50 pointer-events-none perspective-1000"
                >
                  <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="w-full h-full object-cover scale-110"
                  >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-view-of-a-futuristic-city-at-night-41315-large.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-white/80">Preview: Lumina Origins</span>
                  </div>
                  <Volume2 className="absolute top-3 right-3 w-3 h-3 text-white/40" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 pt-16 border-t border-white/5">
          <motion.div 
            whileHover={{ y: -10 }}
            className="flex flex-col items-center transition-transform"
          >
            <div className="flex items-center gap-2 text-white mb-2">
              <Users className="w-4 h-4 text-amber-500" />
              <span className="text-3xl sm:text-4xl font-black italic tracking-tighter">500K+</span>
            </div>
            <p className="text-white/20 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em]">Cinephiles Active</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10 }}
            className="flex flex-col items-center transition-transform"
          >
            <div className="flex items-center gap-2 text-white mb-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span className="text-3xl sm:text-4xl font-black italic tracking-tighter">10M+</span>
            </div>
            <p className="text-white/20 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em]">Hours of Artistry</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10 }}
            className="col-span-2 lg:col-span-1 flex flex-col items-center border-t sm:border-t-0 sm:pt-0 pt-6 border-white/5 lg:border-t-0 transition-transform"
          >
            <div className="flex items-center gap-2 text-white mb-2">
              <Star className="w-4 h-4 text-amber-500" />
              <span className="text-3xl sm:text-4xl font-black italic tracking-tighter">4.9/5</span>
            </div>
            <p className="text-white/20 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em]">User Rating</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
