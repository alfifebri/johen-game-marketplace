import React from 'react'

export default function GameCard({ game }) {
  return (
    <div className="group bg-darkCard border border-white/5 rounded-2xl overflow-hidden hover:border-accentOrange/30 transition-all duration-300 flex flex-col cursor-pointer select-none">
      {/* Area Gambar Asymmetric / Glass-cut Style */}
      <div className="w-full aspect-4/5 overflow-hidden relative bg-darkBg">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-darkCard via-transparent to-transparent opacity-60" />
      </div>

      {/* Deskripsi Teks */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-gray-200 line-clamp-2 group-hover:text-white transition-colors">
            {game.title}
          </h4>
          <p className="text-[11px] text-gray-500 mt-1 font-medium">
            {game.category}
          </p>
        </div>

        {/* Badge Instan / Label */}
        <div className="flex items-center">
          <span className="text-[10px] px-2 py-0.5 bg-orange-500/10 border border-orange-500/20 text-accentOrange font-bold rounded">
            ⚡ INSTAN
          </span>
        </div>
      </div>
    </div>
  )
}
