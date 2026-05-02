"use client"

import { useState } from "react"
import { Heart, Plus } from "lucide-react"
import Image from "next/image"

interface ProductCardProps {
  product: {
    id: number
    name: string
    price: number
    image: string
    brand: string
    vibeMatch: number
  }
  size?: "small" | "medium" | "large"
}

export function ProductCard({ product, size = "medium" }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const heights = {
    small: "h-48",
    medium: "h-64",
    large: "h-80",
  }

  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover glow effect */}
      <div
        className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-[oklch(0.65_0.25_295)] to-[oklch(0.45_0.2_280)] transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />
      
      {/* Card content */}
      <div className="relative rounded-2xl bg-[oklch(0.12_0.02_280_/_0.9)] backdrop-blur-lg border border-[oklch(0.25_0.03_280_/_0.5)] overflow-hidden">
        {/* Image container */}
        <div className={`relative ${heights[size]} overflow-hidden`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover transition-transform duration-700 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.02_280)] via-transparent to-transparent" />
          
          {/* Vibe match badge */}
          <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-[oklch(0.1_0.02_280_/_0.8)] backdrop-blur-md border border-[oklch(0.65_0.25_295_/_0.4)]">
            <span className="text-xs font-medium text-[oklch(0.8_0.2_295)]">
              {product.vibeMatch}% match
            </span>
          </div>
          
          {/* Like button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsLiked(!isLiked)
            }}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              isLiked
                ? "bg-[oklch(0.65_0.25_295)] text-white"
                : "bg-[oklch(0.1_0.02_280_/_0.8)] backdrop-blur-md text-[oklch(0.7_0_0)] hover:text-white hover:bg-[oklch(0.65_0.25_295)]"
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
          </button>
          
          {/* Quick add button */}
          <div
            className={`absolute bottom-3 right-3 transition-all duration-300 ${
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.5_0.3_280)] flex items-center justify-center text-white hover:scale-110 transition-transform">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Product info */}
        <div className="p-4">
          <p className="text-xs text-[oklch(0.5_0_0)] uppercase tracking-wider mb-1">
            {product.brand}
          </p>
          <h3 className="text-[oklch(0.9_0_0)] font-medium mb-2 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-[oklch(0.7_0.15_295)] font-semibold">
            ${product.price}
          </p>
        </div>
      </div>
    </div>
  )
}
