
import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import WhyUs from './components/WhyUs';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import PosterGenerator from './components/PosterGenerator';
import TrendingInsights from './components/TrendingInsights';
import VideoAnalyzer from './components/VideoAnalyzer';
import Background3D from './components/Background3D';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#8e8aff] selection:text-black">
      <Background3D />

      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#8e8aff] z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main className="space-y-32 relative z-10">
        <Hero />
        <TrendingInsights />
        <PosterGenerator />
        <VideoAnalyzer />
        <Features />
        <WhyUs />
        <Pricing />
        <FAQ />
      </main>
      
      <AIAssistant />
      <Footer />
    </div>
  );
};

export default App;
