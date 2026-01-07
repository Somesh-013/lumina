
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';

const PricingCard = ({ title, price, description, features, highlighted, period, yOffset }: any) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const background = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      rgba(142, 138, 255, 0.15),
      transparent 80%
    )
  `;

  return (
    <motion.div
      style={{ y: yOffset }}
      onMouseMove={handleMouseMove}
      whileHover={{ scale: 1.02, y: highlighted ? -20 : -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`group relative flex flex-col p-12 rounded-[3rem] border transition-colors duration-500 overflow-hidden ${
        highlighted 
          ? 'glass-card border-[#8e8aff] bg-white text-black z-10 shadow-2xl' 
          : 'glass-card border-white/10 bg-black/40 text-white hover:border-white/20'
      }`}
    >
      {/* Mouse Follow Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background }}
      />

      {highlighted && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#8e8aff] text-black text-[10px] font-black uppercase tracking-[0.2em] px-5 py-2 rounded-full shadow-xl z-20">
          Most Exclusive
        </div>
      )}
      
      <div className="relative z-10 flex flex-col h-full">
        <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">{title}</h3>
        <p className={`text-[10px] mb-10 font-black uppercase tracking-widest ${highlighted ? 'text-black/40' : 'text-white/40'}`}>{description}</p>
        
        <div className="flex items-baseline gap-1 mb-12">
          <span className="text-6xl font-black italic tracking-tighter">₹{price}</span>
          <span className={`text-xs font-bold uppercase tracking-widest ${highlighted ? 'text-black/40' : 'text-white/40'}`}>/{period}</span>
        </div>

        <div className="space-y-5 mb-12 flex-grow">
          {features.map((feature: string, i: number) => (
            <div key={i} className="flex items-start gap-4">
              <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${highlighted ? 'text-black' : 'text-[#8e8aff]'}`} />
              <span className={`text-xs font-bold uppercase tracking-widest leading-tight ${highlighted ? 'text-black/80' : 'text-white/60'}`}>{feature}</span>
            </div>
          ))}
        </div>

        <button className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all active:scale-95 shadow-xl ${highlighted ? 'bg-black text-white hover:bg-neutral-900' : 'bg-white text-black hover:bg-neutral-200'}`}>
          Join Plan
        </button>
      </div>
    </motion.div>
  );
};

const Pricing: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 0]); // Middle card stays steady
  const y3 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const smoothY1 = useSpring(y1, { stiffness: 100, damping: 30 });
  const smoothY2 = useSpring(y2, { stiffness: 100, damping: 30 });
  const smoothY3 = useSpring(y3, { stiffness: 100, damping: 30 });

  return (
    <section id="pricing" className="py-32 px-6" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-[#8e8aff] font-black uppercase tracking-[0.3em] text-xs">INVESTMENT</span>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mt-4 italic">
            THE LUMINA <span className="opacity-30">ACCESS.</span>
          </h2>
          <div className="mt-10 inline-flex items-center gap-3 px-5 py-2.5 glass-card rounded-full border-white/5">
            <ShieldCheck className="w-4 h-4 text-[#8e8aff]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40 italic">30-Day Luxury Guarantee</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch perspective-1000">
          <PricingCard 
            title="Essentials"
            description="Pure streaming perfection"
            price="299"
            period="mo"
            yOffset={smoothY1}
            features={[
              "1 Personal Device",
              "Full HD Streaming",
              "Lumina Original Access",
              "Ad-Free Excellence"
            ]}
          />
          <PricingCard 
            highlighted
            title="Collector"
            description="The complete experience"
            price="599"
            period="mo"
            yOffset={smoothY2}
            features={[
              "4 Concurrent Screens",
              "8K Ultra HD + HDR10+",
              "Neural Curation Access",
              "Lossless Downloads",
              "Dolby Atmos Integration",
              "AI Poster Studio Access"
            ]}
          />
          <PricingCard 
            title="Patron"
            description="For the ultimate cinéphile"
            price="1299"
            period="yr"
            yOffset={smoothY3}
            features={[
              "All Collector Features",
              "Physical Poster Prints",
              "Director Cut Analysis Tool",
              "Invitation to IRL Screenings",
              "First-Look Private Beta",
              "Priority AI Concierge"
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default Pricing;
