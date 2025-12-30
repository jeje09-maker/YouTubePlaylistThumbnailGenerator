
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import ImageCard from './components/ImageCard';
import ImageModal from './components/ImageModal';
import { generatePlaylistThumbnails } from './services/geminiService';
import { GeneratedImage, GenerationState, GeneratorInputs } from './types';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<GeneratorInputs>({
    lyrics: '',
    prompt: '',
    backgroundText: '',
    aspectRatio: '1:1',
    referenceImages: [],
  });

  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    images: [],
    error: null,
  });

  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!inputs.lyrics && !inputs.prompt && !inputs.backgroundText && inputs.referenceImages.length === 0) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null, images: [] }));
    
    try {
      const results = await generatePlaylistThumbnails(inputs);
      setState(prev => ({
        ...prev,
        images: results,
        isGenerating: false,
      }));
    } catch (err) {
      console.error("Generation failed:", err);
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: "Failed to generate images. Please check your connection and try again."
      }));
    }
  }, [inputs]);

  const placeholderCount = inputs.backgroundText.trim() ? 8 : 4;

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500/30 selection:text-white">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
                Visualize Your <span className="gradient-text">Soundscape.</span>
              </h2>
              <p className="text-white/50 text-lg max-w-md leading-relaxed">
                Professional playlist covers with strict character consistency and atmospheric focus.
              </p>
            </div>
            
            <InputSection 
              inputs={inputs} 
              setInputs={setInputs} 
              onGenerate={handleGenerate} 
              isGenerating={state.isGenerating}
            />

            {state.error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium">{state.error}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {state.isGenerating ? (
              <div className="grid grid-cols-2 gap-4 h-full">
                {Array.from({ length: placeholderCount }).map((_, i) => (
                  <div key={i} className="aspect-square glass-panel rounded-2xl animate-shimmer overflow-hidden">
                    <div className="w-full h-full bg-white/5" />
                  </div>
                ))}
              </div>
            ) : state.images.length > 0 ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Latest Generations</h3>
                  <span className="text-xs text-white/20">{state.images.length} variations ready</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {state.images.map((img) => (
                    <ImageCard key={img.id} image={img} onSelect={setSelectedImage} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="aspect-square lg:aspect-auto lg:h-[600px] flex flex-col items-center justify-center glass-panel rounded-3xl border-dashed border-white/10">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white/60">Your Artwork Awaits</h3>
                <p className="text-white/30 text-center max-w-xs mt-2 text-sm leading-relaxed px-6">
                  Add lyrics, background text, and style references on the left to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="py-12 px-8 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/20 text-xs font-medium tracking-widest uppercase">
            © 2024 LYRICLENS AI. BUILT FOR CREATORS.
          </div>
          <div className="flex gap-8 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      <ImageModal 
        image={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
};

export default App;
