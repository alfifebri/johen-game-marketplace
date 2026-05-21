import React from 'react'
import GameCard from './GameCard' // Karena satu folder di dalam ui/
import { GAMES_DATA } from '../../data/mockData' // Naik dua tingkat ke src/data/mockData

export default function GameGrid({ activeCategory, isPopular, onSelectGame }) {
  // Jalankan logika filter berdasarkan prop yang dikirim dari Home.jsx
  const filteredGames = GAMES_DATA
    ? GAMES_DATA.filter((game) => {
        if (isPopular) {
          return game.isPopular === true // Jika dipanggil untuk section 'Populer Sekarang'
        }
        return game.category === activeCategory // Jika dipanggil untuk section filter kategori bawah
      })
    : []

  if (filteredGames.length === 0) {
    return (
      <div className="py-20 text-center border border-dashed border-white/5 rounded-3xl bg-darkCard/50">
        <p className="text-xs md:text-sm text-gray-500">
          {isPopular
            ? 'Belum ada produk populer saat ini.'
            : 'Produk belum tersedia untuk kategori ini. silahkan pilih kategori lain atau cek kembali nanti.'}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {filteredGames.map((game) => (
        <div
          key={game.id}
          onClick={() => onSelectGame(game)}
          className="cursor-pointer"
        >
          <GameCard game={game} />
        </div>
      ))}
    </div>
  )
}
