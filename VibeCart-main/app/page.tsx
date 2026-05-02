import { AmbientBackground } from "@/components/ambient-background"
import { VibeHeader } from "@/components/vibe-header"
import { VibeInput } from "@/components/vibe-input"
import { ProductGrid } from "@/components/product-grid"
import Link from "next/link"

export default function VibeCartPage() {
  return (
    <main className="relative min-h-screen">
      <AmbientBackground />
      <VibeHeader />
      
      {/* Main content */}
      <div className="relative pt-32 pb-20 px-4">
        {/* Hero section with input */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[oklch(0.95_0_0)] mb-4 tracking-tight">
            <span className="text-balance">Shop your</span>{" "}
            <span className="bg-gradient-to-r from-[oklch(0.65_0.25_295)] via-[oklch(0.7_0.2_280)] to-[oklch(0.65_0.25_295)] bg-clip-text text-transparent">
              vibe
            </span>
          </h1>
          <p className="text-[oklch(0.55_0_0)] text-lg md:text-xl mb-10 max-w-xl mx-auto">
            No categories. No filters. Just tell us what you&apos;re feeling.
          </p>
          
          <VibeInput />

          {/* Satıcı Yönlendirme Alanı */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-[oklch(0.55_0_0)] text-sm">
              Kendi vibe&apos;ınızı mı satmak istiyorsunuz?
            </p>
            <Link 
              href="/auth/login/seller"
              className="group relative px-6 py-3 rounded-full bg-[oklch(0.15_0.02_280_/_0.5)] border border-[oklch(0.25_0.03_280_/_0.5)] text-[oklch(0.95_0_0)] hover:border-[oklch(0.65_0.25_295_/_0.5)] transition-all duration-300 flex items-center gap-2"
            >
              <span className="text-sm font-medium">Satıcı Paneline Git</span>
              <div className="w-2 h-2 rounded-full bg-[oklch(0.65_0.25_295)] shadow-[0_0_8px_oklch(0.65_0.25_295)] group-hover:scale-125 transition-transform" />
            </Link>
          </div>
        </section>
        
        {/* Product grid */}
        <ProductGrid />
      </div>
      
      {/* Bottom fade */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[oklch(0.06_0.015_280)] to-transparent pointer-events-none" />
    </main>
  )
}