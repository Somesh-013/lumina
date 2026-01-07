
import React from 'react';
import { Instagram, Twitter, Youtube, Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 bg-black border-t border-white/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[30vw] h-[30vw] bg-[#8e8aff]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 bg-white flex items-center justify-center rounded-xl shadow-lg">
                <div className="w-5 h-5 bg-black rounded-lg transform rotate-45" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic text-gradient">Lumina</span>
            </div>
            <p className="text-white/40 text-sm font-medium leading-relaxed mb-10 max-w-xs">
              The gold standard of cinema. Curated experiences for the world's most discerning cinephiles.
            </p>
            
            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-4">Connect with us</p>
              <div className="flex flex-wrap gap-4">
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://instagram.com" 
                  target="_blank"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#8e8aff] hover:text-black hover:border-transparent transition-all group"
                >
                  <Instagram className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://twitter.com" 
                  target="_blank"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#8e8aff] hover:text-black hover:border-transparent transition-all group"
                >
                  <Twitter className="w-5 h-5 group-hover:-rotate-6 transition-transform" />
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://youtube.com" 
                  target="_blank"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#8e8aff] hover:text-black hover:border-transparent transition-all group"
                >
                  <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </motion.a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest mb-10 text-white italic flex items-center gap-2">
              <span className="w-1 h-1 bg-[#8e8aff] rounded-full" />
              Ecosystem
            </h4>
            <ul className="space-y-4 text-white/40 font-bold uppercase text-[10px] tracking-[0.2em]">
              <li><a href="#" className="hover:text-[#8e8aff] transition-colors flex items-center gap-2">Experience <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100" /></a></li>
              <li><a href="#trending" className="hover:text-[#8e8aff] transition-colors">Global Feed</a></li>
              <li><a href="#posters" className="hover:text-[#8e8aff] transition-colors">Studio Alpha</a></li>
              <li><a href="#pricing" className="hover:text-[#8e8aff] transition-colors">Membership</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest mb-10 text-white italic flex items-center gap-2">
              <span className="w-1 h-1 bg-[#8e8aff] rounded-full" />
              Support
            </h4>
            <ul className="space-y-4 text-white/40 font-bold uppercase text-[10px] tracking-[0.2em]">
              <li><a href="#" className="hover:text-[#8e8aff] transition-colors">Cinema Concierge</a></li>
              <li><a href="#" className="hover:text-[#8e8aff] transition-colors">Quality Standard</a></li>
              <li><a href="#" className="hover:text-[#8e8aff] transition-colors">Privacy Vault</a></li>
              <li><a href="#" className="hover:text-[#8e8aff] transition-colors">Billing & Keys</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest mb-10 text-white italic flex items-center gap-2">
              <span className="w-1 h-1 bg-[#8e8aff] rounded-full" />
              The Dispatch
            </h4>
            <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest mb-8 leading-relaxed">
              Weekly curated cinematic intelligence, straight to your neural feed.
            </p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-5 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-[#8e8aff]/50 transition-all placeholder:text-white/10"
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#8e8aff] transition-colors group-hover:scale-95">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 italic">
            © 2024 LUMINA ENTERTAINMENT & CINEMA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-10 text-[9px] font-black uppercase tracking-[0.4em] text-white/20 italic">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
