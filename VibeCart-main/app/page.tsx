import { AmbientBackground } from "@/components/ambient-background"
import { VibeHeader } from "@/components/vibe-header"
import { VibeInput } from "@/components/vibe-input"
import { ProductGrid } from "@/components/product-grid"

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
        </section>
        
        {/* Product grid */}
        <ProductGrid />
      </div>
      
      {/* Bottom fade */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[oklch(0.06_0.015_280)] to-transparent pointer-events-none" />
    </main>
  )
}
