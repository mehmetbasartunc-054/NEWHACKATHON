"use client"

import { ShoppingBag, User, Store } from "lucide-react"
import Link from "next/link"

export function VibeHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute -inset-1 rounded-lg bg-[oklch(0.65_0.25_295)] opacity-50 blur-sm" />
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.45_0.3_280)] flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
          </div>
          <span className="text-xl font-semibold text-[oklch(0.95_0_0)] tracking-tight">
            Vibe<span className="text-[oklch(0.65_0.25_295)]">Cart</span>
          </span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          
          {/* Satıcı Paneli Butonu */}
          <Link href="/auth/login/seller">
            <button className="w-10 h-10 rounded-full bg-[oklch(0.15_0.02_280_/_0.8)] backdrop-blur-lg border border-[oklch(0.25_0.03_280_/_0.5)] flex items-center justify-center text-[oklch(0.7_0_0)] hover:text-[oklch(0.65_0.25_295)] hover:border-[oklch(0.65_0.25_295_/_0.5)] transition-all">
              <Store className="w-5 h-5" />
            </button>
          </Link>

          {/* Kullanıcı Butonu */}
          <Link href="/auth/login/user">
            <button className="w-10 h-10 rounded-full bg-[oklch(0.15_0.02_280_/_0.8)] backdrop-blur-lg border border-[oklch(0.25_0.03_280_/_0.5)] flex items-center justify-center text-[oklch(0.7_0_0)] hover:text-[oklch(0.9_0_0)] hover:border-[oklch(0.65_0.25_295_/_0.5)] transition-all">
              <User className="w-5 h-5" />
            </button>
          </Link>
          
          {/* Sepet Butonu - Checkout sayfasına yönlendirme eklendi */}
          <Link href="/checkout">
            <button className="relative w-10 h-10 rounded-full bg-[oklch(0.15_0.02_280_/_0.8)] backdrop-blur-lg border border-[oklch(0.25_0.03_280_/_0.5)] flex items-center justify-center text-[oklch(0.7_0_0)] hover:text-[oklch(0.9_0_0)] hover:border-[oklch(0.65_0.25_295_/_0.5)] transition-all">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-[oklch(0.65_0.25_295)] to-[oklch(0.5_0.3_280)] flex items-center justify-center text-[10px] font-bold text-white">
                3
              </span>
            </button>
          </Link>
        </div>
      </div>
    </header>
  )
}