'use client';

import { useState } from 'react';

export default function VibeSearch({ onAnalysisComplete }: { onAnalysisComplete: (vibe: string) => void }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const analyzeIntent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);

    try {
      // En stabil model olan 1.5-flash'ı kullanıyoruz
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Sen bir e-ticaret stil danışmanısın. Kullanıcı şunu yazdı: "${query}". 
                Bu metne en uygun kategoriyi şu üçünden biri olarak seç: 'hiking', 'beach', veya 'business'. 
                Cevap olarak SADECE seçtiğin kelimeyi ver.`
              }]
            }]
          })
        }
      );

      const data = await res.json();
      
      // API hatası varsa anında B planına geç
      if (data.error) {
        console.error("API Hatası:", data.error.message);
        onAnalysisComplete('hiking');
        return;
      }

      // Havalı bekleme hissi için 2.5 saniyelik yapay gecikme
      await new Promise(resolve => setTimeout(resolve, 2500));

      if (data.candidates && data.candidates[0]) {
        // Gelen veriyi küçük harfe çevirip temizliyoruz
        const rawVibe = data.candidates[0].content.parts[0].text.trim().toLowerCase();
        
        // GÜVENLİ EŞLEŞTİRME: İçinde geçiyorsa kabul et (Siyah ekranı çözer)
        if (rawVibe.includes('hiking')) onAnalysisComplete('hiking');
        else if (rawVibe.includes('beach')) onAnalysisComplete('beach');
        else if (rawVibe.includes('business')) onAnalysisComplete('business');
        else onAnalysisComplete('hiking'); // Ne olduğu belirsizse doğaya gönder
        
      } else {
        onAnalysisComplete('hiking');
      }
      
    } catch (error) {
      console.error("Bağlantı Hatası:", error);
      onAnalysisComplete('hiking'); 
    } finally {
      setLoading(false);
      setQuery(''); // Aramadan sonra kutuyu şık bir şekilde temizler
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 relative z-10">
      <form onSubmit={analyzeIntent} className="flex flex-col gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Bugün nasıl hissediyorsun? Stilini hayal edelim..."
          className="w-full p-5 rounded-2xl border border-zinc-800 bg-black/60 text-white backdrop-blur-xl focus:border-zinc-500 transition-all outline-none text-center text-lg"
        />
        
        <button 
          type="submit" 
          disabled={loading} 
          className="relative group overflow-hidden px-6 py-4 bg-white text-black font-bold rounded-2xl transition-all active:scale-95 disabled:opacity-50"
        >
          <span className="relative z-10">{loading ? "Stil Analiz Ediliyor..." : "Kişisel Stilimi Yarat ✨"}</span>
        </button>

        {/* HAVALI YÜKLEME EKRANI (fixed inset-0 eklendi, tüm ekranı kaplar) */}
        {loading && (
          <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-500">
            <div className="relative">
              {/* Dönen Neon Halka */}
              <div className="w-24 h-24 rounded-full border-t-2 border-b-2 border-white animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-l-2 border-r-2 border-zinc-500 animate-spin-reverse"></div>
              </div>
            </div>
            <h2 className="mt-8 text-2xl font-light tracking-widest text-white animate-pulse">
              AI STİLİNİ ANALİZ EDİYOR
            </h2>
            <p className="mt-2 text-zinc-500 text-sm italic">Sana en uygun ürünler küratize ediliyor...</p>
          </div>
        )}
      </form>
    </div>
  );
}