
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Search, BrainCircuit, FileText } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const VideoAnalyzer: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  const analyzeVideo = async () => {
    if (!videoUrl || loading) return;
    setLoading(true);
    try {
      // In a real scenario, we'd send the actual video bytes. 
      // For this demo landing page, we simulate the analysis of a provided trailer URL.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `I have a video trailer at this URL: ${videoUrl}. Can you simulate a deep cinematic analysis for it? Talk about the possible themes, cinematography style, and emotional core based on its title or description if you can infer it.`,
        config: {
          thinkingConfig: { thinkingBudget: 2000 }
        }
      });
      setAnalysis(response.text || '');
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Please check your URL or API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row-reverse gap-20 items-center">
          <div className="flex-1 space-y-10">
            <div>
              <span className="text-blue-400 font-black uppercase tracking-[0.3em] text-xs">DIRECTOR'S CUT AI</span>
              <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase mt-4 text-gradient">
                DEEP VIDEO <br /> <span className="opacity-30">UNDERSTANDING.</span>
              </h2>
            </div>
            
            <p className="text-white/50 text-xl font-medium leading-relaxed">
              Paste a trailer or clip URL. Our Pro intelligence will dissect every frame to reveal hidden subtexts, color theory, and narrative beats.
            </p>

            <div className="space-y-4">
              <div className="relative group">
                <Video className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-[#8e8aff] transition-colors" />
                <input 
                  value={videoUrl}
                  onChange={e => setVideoUrl(e.target.value)}
                  placeholder="Paste trailer URL (e.g. YouTube/Vimeo)"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-5 text-sm focus:outline-none focus:border-[#8e8aff]/50 transition-all font-bold tracking-tight"
                />
              </div>
              <button 
                onClick={analyzeVideo}
                disabled={loading}
                className="w-full bg-[#8e8aff] text-black py-5 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-2xl disabled:opacity-50"
              >
                {loading ? "Analyzing Beats..." : <><BrainCircuit className="w-5 h-5" /> Analyze Cinematic Core</>}
              </button>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="glass-card rounded-[3rem] p-10 min-h-[500px] border-white/5 relative overflow-hidden">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 blur-[80px] rounded-full" />
              <div className="relative z-10 h-full">
                {analysis ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-[#8e8aff] mb-6">
                      <FileText className="w-6 h-6" />
                      <span className="font-black uppercase italic tracking-tighter text-lg">AI Breakdown</span>
                    </div>
                    <div className="text-white/70 text-sm leading-relaxed whitespace-pre-wrap font-medium h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                      {analysis}
                    </div>
                  </div>
                ) : (
                  <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-6">
                    <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 animate-pulse">
                      <Search className="w-8 h-8 text-white/20" />
                    </div>
                    <p className="text-white/20 text-xs font-black uppercase tracking-[0.3em] max-w-xs leading-relaxed">
                      Enter a trailer URL to start the deep learning analysis.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoAnalyzer;
