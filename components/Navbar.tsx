
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500 rounded-3xl ${
        scrolled 
          ? 'py-4 glass-nav border border-white/10 shadow-2xl' 
          : 'py-6 bg-transparent backdrop-blur-none border-transparent'
      }`}
    >
      <div className="px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white flex items-center justify-center rounded-xl shadow-lg">
            <div className="w-5 h-5 bg-black rounded-lg transform rotate-45" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic text-gradient">Lumina</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
          <a href="#" className="hover:text-white transition-colors">Experience</a>
          <a href="#trending" className="hover:text-white transition-colors">Trending</a>
          <a href="#posters" className="hover:text-white transition-colors">Create</a>
          <a href="#pricing" className="hover:text-white transition-colors">Access</a>
        </div>

        <div>
          <button className="bg-white text-black px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform active:scale-95 shadow-xl">
            Join Lumina
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
