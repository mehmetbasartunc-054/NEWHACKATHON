"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, ShieldCheck, Truck, Lock, ShoppingBag } from "lucide-react";

export default function CheckoutPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Ödeme işlemi başlatıldı");
  };

  return (
    <div className="relative min-h-screen bg-[oklch(0.06_0.015_280)] overflow-hidden">
      
      {/* SOL ÜST LOGO - Navigasyon */}
      <nav className="fixed top-0 left-0 w-full p-8 z-[100] pointer-events-none">
        <Link 
          href="/" 
          className="group inline-flex items-center gap-3 pointer-events-auto transition-transform hover:scale-[1.02]"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.45_0.3_280)] flex items-center justify-center shadow-lg shadow-[oklch(0.65_0.25_295_/_0.3)]">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <span className="text-xl font-bold text-[oklch(0.95_0_0)] tracking-tight">
            Vibe<span className="text-[oklch(0.65_0.25_295)]">Cart</span>
          </span>
        </Link>
      </nav>

      {/* ARKA PLAN IŞIKLARI */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-[oklch(0.65_0.25_295)] rounded-full blur-[200px] opacity-10"></div>
        <div className="absolute bottom-0 -left-20 w-[600px] h-[600px] bg-[oklch(0.45_0.3_280)] rounded-full blur-[200px] opacity-10"></div>
      </div>

      <main className="relative z-10 max-w-6xl mx-auto pt-32 pb-20 px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* SOL TARAF: FORM BİLGİLERİ */}
          <div className="flex-1 space-y-8">
            <header className="space-y-2">
              <Link href="/" className="flex items-center gap-2 text-[oklch(0.55_0_0)] hover:text-white transition-colors mb-4 text-sm group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Alışverişe Devam Et
              </Link>
              <h1 className="text-4xl font-bold text-white tracking-tight">Ödeme Detayları</h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Teslimat Bilgileri */}
              <section className="p-8 rounded-3xl bg-[oklch(0.15_0.02_280_/_0.3)] backdrop-blur-xl border border-[oklch(0.25_0.03_280_/_0.5)] space-y-6">
                <div className="flex items-center gap-3 border-b border-[oklch(0.25_0.03_280_/_0.5)] pb-4 text-[oklch(0.65_0.25_295)]">
                  <Truck className="w-5 h-5" />
                  <h2 className="font-semibold text-lg text-white">Teslimat Adresi</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Adınız" className="h-12 px-4 rounded-xl bg-[oklch(0.1_0.01_280_/_0.4)] border border-[oklch(0.2_0.02_280_/_0.5)] text-white focus:ring-2 focus:ring-[oklch(0.65_0.25_295)] outline-none transition-all placeholder:text-[oklch(0.4_0_0)]" />
                  <input type="text" placeholder="Soyadınız" className="h-12 px-4 rounded-xl bg-[oklch(0.1_0.01_280_/_0.4)] border border-[oklch(0.2_0.02_280_/_0.5)] text-white focus:ring-2 focus:ring-[oklch(0.65_0.25_295)] outline-none transition-all placeholder:text-[oklch(0.4_0_0)]" />
                  <input type="text" placeholder="Adresiniz" className="md:col-span-2 h-12 px-4 rounded-xl bg-[oklch(0.1_0.01_280_/_0.4)] border border-[oklch(0.2_0.02_280_/_0.5)] text-white focus:ring-2 focus:ring-[oklch(0.65_0.25_295)] outline-none transition-all placeholder:text-[oklch(0.4_0_0)]" />
                </div>
              </section>

              {/* Kart Bilgileri */}
              <section className="p-8 rounded-3xl bg-[oklch(0.15_0.02_280_/_0.3)] backdrop-blur-xl border border-[oklch(0.25_0.03_280_/_0.5)] space-y-6">
                <div className="flex items-center gap-3 border-b border-[oklch(0.25_0.03_280_/_0.5)] pb-4 text-[oklch(0.65_0.25_295)]">
                  <CreditCard className="w-5 h-5" />
                  <h2 className="font-semibold text-lg text-white">Kart Bilgileri</h2>
                </div>
                <div className="space-y-4">
                  <input type="text" placeholder="Kart Üzerindeki İsim" className="w-full h-12 px-4 rounded-xl bg-[oklch(0.1_0.01_280_/_0.4)] border border-[oklch(0.2_0.02_280_/_0.5)] text-white focus:ring-2 focus:ring-[oklch(0.65_0.25_295)] outline-none transition-all" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="AA/YY" className="h-12 px-4 rounded-xl bg-[oklch(0.1_0.01_280_/_0.4)] border border-[oklch(0.2_0.02_280_/_0.5)] text-white focus:ring-2 focus:ring-[oklch(0.65_0.25_295)] outline-none transition-all" />
                    <input type="text" placeholder="CVC" className="h-12 px-4 rounded-xl bg-[oklch(0.1_0.01_280_/_0.4)] border border-[oklch(0.2_0.02_280_/_0.5)] text-white focus:ring-2 focus:ring-[oklch(0.65_0.25_295)] outline-none transition-all" />
                  </div>
                </div>
              </section>
            </form>
          </div>

          {/* SAĞ TARAF: SİPARİŞ ÖZETİ */}
          <div className="lg:w-[400px]">
            <div className="sticky top-32 p-8 rounded-3xl bg-[oklch(0.15_0.02_280_/_0.3)] backdrop-blur-xl border border-[oklch(0.65_0.25_295_/_0.3)] shadow-[0_0_40px_oklch(0.65_0.25_295_/_0.1)] space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" /> Sipariş Özeti
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[oklch(0.7_0_0)]">Cyber Vibe Headphones</span>
                  <span className="text-white">₺2.499,00</span>
                </div>
                <div className="flex justify-between border-t border-[oklch(0.25_0.03_280_/_0.5)] pt-4">
                  <span className="text-lg font-bold text-white">Toplam</span>
                  <span className="text-2xl font-bold text-[oklch(0.65_0.25_295)]">₺2.499,00</span>
                </div>
              </div>

              <button className="w-full h-14 bg-gradient-to-r from-[oklch(0.65_0.25_295)] to-[oklch(0.5_0.3_280)] text-white rounded-2xl font-bold text-lg hover:opacity-90 transform transition-all active:scale-[0.98] shadow-lg shadow-[oklch(0.65_0.25_295_/_0.3)] flex items-center justify-center gap-3">
                <Lock className="w-5 h-5" /> Ödemeyi Tamamla
              </button>

              <div className="flex items-center justify-center gap-3 opacity-50 grayscale hover:grayscale-0 transition-all">
                <ShieldCheck className="w-5 h-5 text-[oklch(0.65_0.25_295)]" />
                <span className="text-[10px] uppercase tracking-widest text-white">256-bit SSL Secure</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}