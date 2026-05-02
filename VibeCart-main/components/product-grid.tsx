"use client"

import { ProductCard } from "./product-card"

const forestCampingProducts = [
  {
    id: 1,
    name: "Alpine Thermal Jacket - Forest Green",
    price: 289,
    image: "https://images.unsplash.com/photo-1544923246-77307dd628b1?w=600&h=800&fit=crop",
    brand: "NORTHBOUND",
    vibeMatch: 98,
  },
  {
    id: 2,
    name: "Tactical Expedition Backpack",
    price: 195,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop",
    brand: "SUMMIT GEAR",
    vibeMatch: 95,
  },
  {
    id: 3,
    name: "Matte Black Insulated Thermos",
    price: 68,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=800&fit=crop",
    brand: "STEELCRAFT",
    vibeMatch: 92,
  },
  {
    id: 4,
    name: "Merino Wool Base Layer Set",
    price: 145,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
    brand: "TERRA FIBRES",
    vibeMatch: 91,
  },
  {
    id: 5,
    name: "Carbon Fiber Hiking Poles",
    price: 175,
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=800&fit=crop",
    brand: "TRAILBLAZE",
    vibeMatch: 88,
  },
  {
    id: 6,
    name: "Weatherproof LED Lantern",
    price: 89,
    image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&h=800&fit=crop",
    brand: "LUMINA",
    vibeMatch: 87,
  },
  {
    id: 7,
    name: "Hammock with Rainfly - Moss",
    price: 165,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=800&fit=crop",
    brand: "CANOPY CO",
    vibeMatch: 94,
  },
  {
    id: 8,
    name: "Titanium Cookware Set",
    price: 225,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=800&fit=crop",
    brand: "FIRESIDE",
    vibeMatch: 85,
  },
]

const masonryPattern = [
  "large", "small", "medium",
  "small", "large", "small",
  "medium", "medium"
] as const

export function ProductGrid() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Vibe header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[oklch(0.65_0.25_295_/_0.3)] to-transparent" />
        <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-[oklch(0.12_0.02_280_/_0.8)] backdrop-blur-lg border border-[oklch(0.25_0.03_295_/_0.3)]">
          <div className="w-2 h-2 rounded-full bg-[oklch(0.65_0.25_295)] animate-pulse" />
          <span className="text-sm text-[oklch(0.7_0_0)]">
            Curated for <span className="text-[oklch(0.85_0.15_295)] font-medium">Moody Forest Weekend Camping</span>
          </span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[oklch(0.65_0.25_295_/_0.3)] to-transparent" />
      </div>

      {/* Masonry grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
        {forestCampingProducts.map((product, index) => (
          <div key={product.id} className="break-inside-avoid mb-4">
            <ProductCard 
              product={product} 
              size={masonryPattern[index % masonryPattern.length]}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
