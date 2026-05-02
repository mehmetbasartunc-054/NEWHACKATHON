"use client"

import { useState } from "react"
import { Sparkles, ArrowRight } from "lucide-react"

export function VibeInput() {
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Outer glow effect */}
      <div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-[oklch(0.55_0.25_295)] via-[oklch(0.65_0.3_280)] to-[oklch(0.55_0.25_295)] opacity-75 blur-xl transition-all duration-500 ${
          isFocused ? "opacity-100 scale-105" : "opacity-50"
        }`}
      />
      
      {/* Inner glow ring */}
      <div
        className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-[oklch(0.65_0.25_295)] to-[oklch(0.55_0.3_280)] transition-opacity duration-300 ${
          isFocused ? "opacity-100" : "opacity-60"
        }`}
      />
      
      {/* Glass container */}
      <div className="relative flex items-center gap-4 rounded-2xl bg-[oklch(0.1_0.02_280_/_0.8)] backdrop-blur-xl border border-[oklch(0.3_0.05_295_/_0.3)] p-2">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.5_0.3_280)]">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Describe your vibe or weekend plan..."
          className="flex-1 bg-transparent text-lg text-[oklch(0.95_0_0)] placeholder:text-[oklch(0.5_0_0)] focus:outline-none py-3"
        />
        
        <button
          className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ${
            query
              ? "bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.5_0.3_280)] hover:scale-105"
              : "bg-[oklch(0.2_0.02_280)] cursor-not-allowed"
          }`}
          disabled={!query}
        >
          <ArrowRight className={`w-5 h-5 ${query ? "text-white" : "text-[oklch(0.4_0_0)]"}`} />
        </button>
      </div>
    </div>
  )
}
