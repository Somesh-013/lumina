
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Wand2, Download, Maximize, Layout } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

// Removed conflicting manual declaration of aistudio as it is pre-configured in the environment.
// Using type assertion for aistudio calls to ensure compatibility with existing global types.

const PosterGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [imageSize, setImageSize] = useState('1K');
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      // Accessing aistudio from window with type safety through type assertion
      const aistudio = (window as any).aistudio;
      if (aistudio) {
        const selected = await aistudio.hasSelectedApiKey();
        setHasKey(selected);
      }
    };
    checkKey();
  }, []);

  const handleOpenKeyDialog = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      await aistudio.openSelectKey();
      // Race condition mitigation: assume success after triggering dialog
      setHasKey(true);
    }
  };

  const generate = async () => {
    if (!prompt || loading) return;

    // Check key before proceeding as gemini-3-pro-image-preview requires user key
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      const selected = await aistudio.hasSelectedApiKey();
      if (!selected) {
        await handleOpenKeyDialog();
        // Continue after assuming key selection
      }
    }

    setLoading(true);
    try {
      // Create a new GoogleGenAI instance right before making an API call
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: `A professional cinematic movie poster for: ${prompt}. High detail, movie studio lighting, stunning visual.` }] },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any,
            imageSize: imageSize as any
          }
        }
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
            break;
          }
        }
      }
    } catch (err: any) {
      console.error(err);
      // Reset key selection if error indicates key issues
      if (err?.message?.includes("Requested entity was not found") || JSON.stringify(err).includes("NOT_FOUND")) {
        alert("Action Required: Please select a valid paid API key to use high-quality generation.");
        await handleOpenKeyDialog();
      } else {
        alert("Generation failed. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="posters" className="py-32 px-6">
      <div className="max-w-7xl mx-auto glass-card rounded-[3rem] p-12 overflow-hidden border-white/5">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-8">
            <div>
              <span className="text-[#8e8aff] font-black uppercase tracking-[0.3em] text-xs">CREATIVE STUDIO</span>
              <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase mt-4 text-gradient">
                GENERATE YOUR <br /> OWN POSTER.
              </h2>
            </div>
            
            <p className="text-white/40 text-lg">
              Describe a movie idea, and our Nano Banana Pro series AI will visualize the cinematic poster in seconds.
            </p>

            {!hasKey && (
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-between">
                <p className="text-xs font-bold text-blue-300">High-quality generation requires a paid API key.</p>
                <button 
                  onClick={handleOpenKeyDialog}
                  className="px-4 py-2 bg-blue-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-400"
                >
                  Setup Key
                </button>
              </div>
            )}

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/60">Your Vision</label>
              <textarea 
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="A noir cyberpunk thriller set in rainy Tokyo..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 h-32 focus:outline-none focus:border-[#8e8aff]/50 resize-none font-medium text-white placeholder:text-white/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/60 flex items-center gap-2">
                  <Layout className="w-3 h-3" /> Aspect Ratio
                </label>
                <select 
                  value={aspectRatio}
                  onChange={e => setAspectRatio(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs font-bold focus:outline-none text-white cursor-pointer hover:border-white/30"
                >
                  {["1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9", "21:9"].map(r => <option key={r} value={r} className="bg-neutral-900">{r}</option>)}
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/60 flex items-center gap-2">
                  <Maximize className="w-3 h-3" /> Quality
                </label>
                <select 
                  value={imageSize}
                  onChange={e => setImageSize(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs font-bold focus:outline-none text-white cursor-pointer hover:border-white/30"
                >
                  {["1K", "2K", "4K"].map(s => <option key={s} value={s} className="bg-neutral-900">{s}</option>)}
                </select>
              </div>
            </div>

            <button 
              onClick={generate}
              disabled={loading}
              className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] transition-all disabled:opacity-50 accent-glow"
            >
              {loading ? "Visualizing Masterpiece..." : <><Wand2 className="w-5 h-5" /> Create Masterpiece</>}
            </button>
            <p className="text-[10px] text-white/30 text-center font-bold">
              Billing documentation: <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline hover:text-white transition-colors">ai.google.dev/gemini-api/docs/billing</a>
            </p>
          </div>

          <div className="flex-1 min-h-[400px] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[#8e8aff]/5 blur-[100px] rounded-full" />
            {generatedImage ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full group"
              >
                <img src={generatedImage} alt="Generated Poster" className="w-full h-auto rounded-2xl shadow-2xl border border-white/10" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = generatedImage;
                      link.download = 'lumina-poster.png';
                      link.click();
                    }}
                    className="bg-white text-black p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <Download className="w-6 h-6" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="w-full h-full border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-white/20">
                <ImageIcon className="w-16 h-16 mb-4 opacity-10" />
                <p className="font-bold uppercase tracking-widest text-xs">Waiting for vision...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PosterGenerator;
