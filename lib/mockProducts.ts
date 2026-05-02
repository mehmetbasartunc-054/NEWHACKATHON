import { Video } from "lucide-react";

export const vibeThemes = {
  hhiking: {
  video: "https://cdn.pixabay.com/video/2023/10/21/185943-877209787_large.mp4",
  title: "DOĞANIN KALBİNE YOLCULUK",
  color: "rgba(20, 40, 20, 0.8)"
},
  beach: {
    // Şimdilik test için aynı videoyu koydum. 
    // İnternetten 5 saniyelik bir sahil .mp4'ü indirip adını 'beach.mp4' yapıp public klasörüne atarsan burayı "/beach.mp4" yapabilirsin.
    video: "/doga.mp4", 
    title: "DENİZİN ÖZGÜRLÜĞÜ",
    color: "rgba(20, 30, 50, 0.8)"
  },
  business: {
    // Şimdilik test için aynı videoyu koydum. (Bunu da indirip public klasörüne atıp /business.mp4 yapabilirsin)
    video: "/doga.mp4", 
    title: "PROFESYONEL DÜNYA",
    color: "rgba(10, 10, 10, 0.8)"
  }
};

export const mockProducts = [
  // --- DOĞA YÜRÜYÜŞÜ (HIKING) ---
  {
    id: "h1",
    name: "Profesyonel Trekking Botu",
    price: 3200,
    image: "https://images.unsplash.com/photo-1520639889410-d65c3b0df03e?w=800",
    vibe: "hiking",
    description: "En zorlu parkurlarda bile maksimum tutuş ve konfor sağlar."
  },
  {
    id: "h2",
    name: "Su Geçirmez Taktik Sırt Çantası",
    price: 1850,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    vibe: "hiking",
    description: "Tüm ekipmanların için ergonomik ve dayanıklı bölmeler."
  },
  // --- SAHİL (BEACH) ---
  {
    id: "s1",
    name: "Retro Polarize Güneş Gözlüğü",
    price: 950,
    image: "https://images.unsplash.com/photo-1511499767390-90342f16b1e7?w=800",
    vibe: "beach",
    description: "UV korumalı, stil sahibi ve hafif çerçeve tasarımı."
  },
  {
    id: "s2",
    name: "Hızlı Kuruyan Premium Şort",
    price: 750,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
    vibe: "beach",
    description: "Hem denizde hem sahilde konforlu kullanım sunan özel kumaş."
  },
  // --- İŞ GÖRÜŞMESİ (BUSINESS) ---
  {
    id: "b1",
    name: "Slim-Fit İtalyan Kesim Ceket",
    price: 5400,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
    vibe: "business",
    description: "İlk izlenimde profesyonelliğini ve özgüvenini yansıt."
  },
  {
    id: "b2",
    name: "Minimalist Akıllı Deri Saat",
    price: 2800,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
    vibe: "business",
    description: "Zamansız bir tasarım, modern fonksiyonlarla buluştu."
  }
];