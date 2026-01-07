
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp, ExternalLink, FastForward } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const TrendingInsights: React.FC = () => {
  const [insights, setInsights] = useState<string>('');
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [fastFact, setFastFact] = useState<string>('');

  const fetchTrending = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "What are the top 3 most trending movies or shows globally right now? Provide a brief expert summary for each and mention why they are trending.",
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      setInsights(response.text || '');
      setSources(response.candidates?.[0]?.groundingMetadata?.groundingChunks || []);
      
      // Correct model name for gemini flash lite per instructions
      const fastAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const fastRes = await fastAi.models.generateContent({
        model: 'gemini-flash-lite-latest',
        contents: "Give me one weird, fast movie trivia fact about a current blockbuster."
      });
      setFastFact(fastRes.text || '');
    } catch (err: any) {
      console.error("Trending fetch error:", err);
      if (err?.message?.includes("Requested entity was not found")) {
        setInsights("Our trending data system is being updated. Please try again in a few minutes.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrending();
  }, []);

  return (
    <section id="trending" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-left">
            <span className="text-[#8e8aff] font-black uppercase tracking-[0.3em] text-xs">LIVE DATA GROUNDING</span>
            <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase mt-4 text-gradient leading-tight">
              TRENDING <span className="opacity-30">NOW.</span>
            </h2>
          </div>
          <button 
            onClick={fetchTrending}
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass-card border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all active:scale-95"
          >
            <Globe className="w-4 h-4" /> Refresh Global Feed
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-card rounded-3xl p-10 relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp className="w-32 h-32" />
            </div>
            {loading ? (
              <div className="space-y-6 animate-pulse">
                <div className="h-4 bg-white/10 rounded w-3/4" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-5/6" />
                <div className="h-32 bg-white/5 rounded-2xl w-full" />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="prose prose-invert max-w-none text-white/70 leading-relaxed whitespace-pre-wrap font-medium">
                  {insights || "Connecting to global film database..."}
                </div>
                {sources.length > 0 && (
                  <div className="pt-6 border-t border-white/5">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4">Verified Sources</p>
                    <div className="flex flex-wrap gap-3">
                      {sources.map((s, i) => (
                        s.web && (
                          <a key={i} href={s.web.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white/50 hover:text-white hover:border-[#8e8aff]/50 transition-all">
                            {s.web.title} <ExternalLink className="w-3 h-3" />
                          </a>
                        )
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="glass-card rounded-3xl p-10 bg-[#8e8aff]/5 border-[#8e8aff]/20 flex flex-col justify-between text-left">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#8e8aff] text-black flex items-center justify-center mb-6">
                <FastForward className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black italic uppercase tracking-tight mb-4 text-[#8e8aff]">Quick Flash Fact</h3>
              <p className="text-white/60 text-sm leading-relaxed font-medium">
                {loading ? "Lightning fast thinking..." : fastFact || "Real-time trivia pending."}
              </p>
            </div>
            <div className="mt-12 p-4 rounded-2xl bg-black/40 border border-white/5 text-[10px] font-black uppercase tracking-widest text-center text-white/30">
              Powered by Gemini Flash Lite
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingInsights;
