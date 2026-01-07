
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const WhyUs: React.FC = () => {
  const points = [
    "Curated by Humans, not just Algorithms",
    "Zero Ads, Zero Interruptions",
    "Global Community Watch Parties",
    "Direct Support for Independent Filmmakers"
  ];

  return (
    <section className="py-32 px-6 bg-[#020202] relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-white/[0.02] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-white/[0.02] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          <div className="flex-1">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-amber-500 font-black uppercase tracking-[0.3em] text-sm"
            >
              BEYOND STREAMING
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mt-4 mb-8 italic leading-[1]">
              WHY THIS <br />
              <span className="text-white/30">PLATFORM?</span>
            </h2>
            <p className="text-xl text-white/50 mb-12 font-medium leading-relaxed max-w-xl">
              While other giants focus on quantity, we obsess over quality. We believe cinema is an art form that deserves a better home.
            </p>

            <div className="space-y-6">
              {points.map((point, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0 shadow-lg"
                  >
                    <CheckCircle2 className="w-5 h-5 text-black" />
                  </motion.div>
                  <span className="text-lg font-bold uppercase tracking-tight italic group-hover:text-white transition-colors">{point}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 flex gap-10 opacity-40">
              <Zap className="w-8 h-8" />
              <ShieldCheck className="w-8 h-8" />
              <div className="w-8 h-8 border-2 border-current rounded-full flex items-center justify-center font-black text-[10px]">8K</div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative group perspective-1000"
          >
            <div className="absolute -inset-4 bg-amber-500/10 blur-3xl rounded-[3rem] group-hover:bg-amber-500/20 transition-all duration-700" />
            <motion.div 
              whileHover={{ rotateY: -10, rotateX: 5, scale: 1.05 }}
              className="relative rounded-[2.5rem] overflow-hidden border border-white/20 aspect-video lg:aspect-square shadow-2xl transition-all duration-500 ease-out"
            >
              <img 
                src="https://picsum.photos/seed/cinema-hd/1000/1000" 
                alt="Cinema Experience" 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
