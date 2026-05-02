'use client';

import { useState } from "react";
import { AmbientBackground } from "@/components/ambient-background";
import { VibeHeader } from "@/components/vibe-header";
import VibeSearch from "@/components/VibeSearch";
import ProductGrid from "@/components/product-grid";
import { mockProducts } from "@/lib/mockProducts";
import { ParticleBackground } from "@/components/particle-background"; 

const vibeThemes = {
  hiking: {
    bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80",
    title: "DOĞANIN KALBİNE YOLCULUK",
  },
  beach: {
    bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80",
    title: "DENİZİN ÖZGÜRLÜĞÜ",
  },
  business: {
    bg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80",
    title: "PROFESYONEL DÜNYA",
  }
};

export default function VibeCartPage() {
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [currentVibe, setCurrentVibe] = useState<keyof typeof vibeThemes | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);
  const [startZoom, setStartZoom] = useState(false);

  const handleVibeMatch = (selectedVibe: string) => {
    const validVibe = (Object.keys(vibeThemes).includes(selectedVibe) ? selectedVibe : 'hiking') as keyof typeof vibeThemes;

    setCurrentVibe(validVibe);
    setIsRevealing(true); 
    setStartZoom(false); 

    setTimeout(() => {
      setStartZoom(true);
    }, 50);

    setTimeout(() => {
      const match = mockProducts.filter(p => p.vibe && p.vibe.includes(validVibe));
      setFilteredProducts(match);
      setIsRevealing(false);
    }, 5000);
  };

  const handleReset = () => {
    setFilteredProducts([]);
    setCurrentVibe(null);
    setStartZoom(false);
  };

  return (
    <main className="relative min-h-screen bg-[#09090b] overflow-x-hidden flex flex-col">
      
      {/* İNTERAKTİF DİNAMİK BALONCUK AĞI (En alt katmanda) */}
      <ParticleBackground />

      {/* Arka Plan Yumuşak Işık Efektleri */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-25%] left-[-15%] w-[60%] h-[60%] bg-white/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-[-25%] right-[-15%] w-[60%] h-[60%] bg-white/[0.02] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-0">
        <AmbientBackground />
      </div>
      
      <div className="relative z-10 w-full">
        <VibeHeader />
      </div>

      {/* --- SİNEMATİK GÖRSEL GEÇİŞ EKRANI --- */}
      {isRevealing && currentVibe && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#09090b] animate-in fade-in duration-300">
          <div 
            className={`absolute inset-0 w-full h-full bg-cover bg-center opacity-40 transition-transform duration-[5000ms] ease-out ${
              startZoom ? 'scale-100' : 'scale-[2]'
            }`}
            style={{ backgroundImage: `url(${vibeThemes[currentVibe].bg})` }}
          />

          <div className="relative z-10 text-center px-4 animate-in slide-in-from-bottom-12 fade-in duration-1000 ease-out">
            <h2 className="text-5xl md:text-8xl font-black text-white tracking-[0.2em] uppercase drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              {vibeThemes[currentVibe].title}
            </h2>
            <div className="w-24 h-[1px] bg-white/30 mx-auto mt-8 mb-4" />
            <p className="text-zinc-400 text-sm md:text-lg tracking-[0.5em] font-light uppercase">
              AI Koleksiyonun Hazırlanıyor
            </p>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b] opacity-80" />
        </div>
      )}

      {/* 1. EKRAN: ARAMA EKRANI (TAM ORTADA) */}
      {filteredProducts.length === 0 && !isRevealing && (
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 -mt-20 animate-in fade-in duration-1000">
          <div className="text-center mb-8 w-full">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter drop-shadow-2xl">
              Shop your <span className="italic text-zinc-500">vibe</span>
            </h1>
            <VibeSearch onAnalysisComplete={handleVibeMatch} />
          </div>
        </div>
      )}

      {/* 2. EKRAN: ÜRÜNLER VE GERİ DÖN BUTONU */}
      {filteredProducts.length > 0 && !isRevealing && currentVibe && (
        <div className="relative z-10 w-full max-w-6xl mx-auto pt-10 pb-20 px-4 animate-in slide-in-from-bottom-10 fade-in duration-1000 ease-out">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 border-b border-white/5 pb-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-emerald-500" />
                <p className="text-emerald-500 tracking-[0.4em] text-[10px] font-bold uppercase">AI Kürasyonu Tamamlandı</p>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none">
                {vibeThemes[currentVibe].title}
              </h2>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => alert('Vibe\'ın tüm parçaları sepetine eklendi! Şıklığın hazır. ✨')}
                className="px-8 py-4 rounded-2xl bg-emerald-500 text-black font-black uppercase tracking-widest text-xs hover:bg-emerald-400 hover:scale-105 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)]"
              >
                Tüm Vibe'a Sahip Ol (Bundle)
              </button>

              <button 
                onClick={handleReset}
                className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all"
              >
                Yeni Analiz
              </button>
            </div>
          </div>

          <ProductGrid products={filteredProducts} />
        </div>
      )}
      
    </main>
  );
}