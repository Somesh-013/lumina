
import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
  {
    name: "Aryan Kapoor",
    handle: "@aryancine",
    text: "I cancelled my other 3 subscriptions after finding CineVerse. The curation is insane. It's like having a friend who knows exactly what I want to watch.",
    image: "https://i.pravatar.cc/150?u=aryan"
  },
  {
    name: "Sneha Reddy",
    handle: "@sneha_vids",
    text: "The 4K quality is actually real 4K, unlike other platforms where it feels compressed. Best ₹499 I spend every month.",
    image: "https://i.pravatar.cc/150?u=sneha"
  },
  {
    name: "David Miller",
    handle: "@miller_time",
    text: "Finally, a platform that respects indie filmmakers. Found some of the most beautiful films here that I'd never seen elsewhere.",
    image: "https://i.pravatar.cc/150?u=david"
  },
  {
    name: "Priya Sharma",
    handle: "@priya_watches",
    text: "AI recommendations are actually scary good. Every single pick has been a hit so far.",
    image: "https://i.pravatar.cc/150?u=priya"
  },
  {
    name: "Rahul Bose",
    handle: "@bose_cinema",
    text: "The community watch parties are a game changer. Watching a thriller with 1000 others and reacting together is a vibe.",
    image: "https://i.pravatar.cc/150?u=rahul"
  },
  {
    name: "Zoe Chen",
    handle: "@zoe_films",
    text: "Offline downloads are super fast. I literally downloaded a whole season during my 15-min lunch break.",
    image: "https://i.pravatar.cc/150?u=zoe"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-blue-500 font-black uppercase tracking-[0.3em] text-sm">SOCIAL PROOF</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mt-4 italic">
            WALL OF <span className="text-white/30">LOVE</span>
          </h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid bg-[#111] p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all hover:bg-[#161616]"
            >
              <div className="flex items-center gap-4 mb-6">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-[#c6ff00]/30" />
                <div>
                  <p className="font-black italic uppercase text-sm tracking-tight">{review.name}</p>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{review.handle}</p>
                </div>
              </div>
              <p className="text-white/70 font-medium leading-relaxed italic">
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
