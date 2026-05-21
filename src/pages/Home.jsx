import React, { useState } from 'react'
import PromoCarousel from '../components/ui/PromoCarousel' // Mengarah ke folder ui
import CategoryFilter from '../components/ui/CategoryFilter' // Mengarah ke folder ui
import GameGrid from '../components/ui/GameGrid' // Mengarah ke folder ui
import { Flame } from 'lucide-react'

export default function Home({ onSelectGame }) {
  const [activeCategory, setActiveCategory] = useState('Top Up Games')

  return (
    <div className="space-y-10 pb-16 animate-fade-in">
      {/* 1. Banner Reklame (Paling Atas) */}
      <PromoCarousel />

      {/* 2. Section Populer Sekarang (Hanya nampilin MLBB, PUBG, & 3 Joki) */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-accentOrange" />
          <h2 className="text-lg md:text-xl font-black text-white uppercase tracking-wider">
            Populer Sekarang!
          </h2>
        </div>
        {/* Kita kirim prop isPopular={true} ke GameGrid */}
        <GameGrid isPopular={true} onSelectGame={onSelectGame} />
      </div>

      {/* 3. Section Filter Kategori & Isinya (Di posisi bawah) */}
      <div className="space-y-6 border-t border-white/5 pt-8">
        <CategoryFilter active={activeCategory} onSelect={setActiveCategory} />

        {/* GameGrid ini khusus nampilin game sesuai kategori yang sedang diklik */}
        <GameGrid activeCategory={activeCategory} onSelectGame={onSelectGame} />
      </div>
    </div>
  )
}
