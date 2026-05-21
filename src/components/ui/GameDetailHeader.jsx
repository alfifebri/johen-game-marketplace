import React from 'react'
import { Zap, MessageSquare, ShieldCheck } from 'lucide-react'

const BANNER_MAPS = {
  'mobile-legends':
    'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=1200&auto=format&fit=crop',
  'pubg-mobile':
    'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=1200&auto=format&fit=crop',
  valorant:
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
}

export default function GameDetailHeader({ game }) {
  if (!game) return null

  const bannerImage = BANNER_MAPS[game.id] || game.image

  return (
    <div className="w-full bg-darkBg pb-4">
      <div className="w-full mx-auto">
        {/* 1. Banner Utama dengan Aspek Rasio Aman biar Gak Kepotong Text-nya */}
        <div className="w-full aspect-3/1 md:aspect-4/1 rounded-2xl md:rounded-3xl overflow-hidden relative border border-white/5 bg-[#1a1a1e]">
          <img
            src={bannerImage}
            alt={`Banner ${game.title}`}
            className="w-full h-full object-cover brightness-50"
          />
          {/* Flex container disesuaikan paddingnya agar seimbang */}
          <div className="absolute inset-0 flex flex-col justify-center items-center p-4 md:p-8 text-center select-none">
            <h2 className="text-base sm:text-xl md:text-3xl lg:text-4xl font-black text-white tracking-wider uppercase drop-shadow-xl max-w-4xl leading-tight">
              TOP UP {game.title} KILAT{' '}
              <span className="text-purple-500">PROSES CEPAT!</span>
            </h2>
          </div>
        </div>

        {/* 2. Profil Game Overlap */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 px-4 md:px-8 relative z-10 -mt-10 md:-mt-16">
          {/* Ikon Lingkaran/Kotak Game */}
          <div className="w-24 h-24 md:w-36 md:h-36 rounded-2xl md:rounded-3xl overflow-hidden border-4 border-darkBg shadow-2xl bg-[#1a1a1e] shrink-0">
            <img
              src={game.image}
              alt={game.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Metadata Judul & Developer */}
          <div className="text-center md:text-left space-y-1.5 md:space-y-2 pb-1 w-full">
            <h1 className="text-xl md:text-3xl font-black text-white tracking-wide uppercase">
              {game.title}
            </h1>
            <p className="text-xs text-gray-400 font-medium tracking-wide">
              {game.developer || 'Global Version'}
            </p>

            {/* Badges Info */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1 text-[10px] md:text-xs font-bold">
              <span className="flex items-center gap-1 text-purple-400 bg-purple-400/10 border border-purple-400/20 px-2.5 py-1 rounded-full">
                <Zap className="w-3.5 h-3.5 fill-purple-400" /> Proses Cepat
              </span>
              <span className="flex items-center gap-1 text-blue-400 bg-blue-400/10 border border-blue-400/20 px-2.5 py-1 rounded-full">
                <MessageSquare className="w-3.5 h-3.5" /> Layanan Chat 24/7
              </span>
              <span className="flex items-center gap-1 text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" /> Pembayaran Aman!
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
