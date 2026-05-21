import React, { useState, useEffect } from 'react'

// 1. IMPORT GAMBAR DARI ASSETS (Pastikan gambarnya udah lo simpen di folder ini ya bro)
import mlbbBanner from '../../assets/banners/mlbb-banner.jpg'
import pubgBanner from '../../assets/banners/pubg-banner.jpg'
import valorantBanner from '../../assets/banners/valorant-banner.jpg'

// 2. GANTI LINK UNSPLASH JADI VARIABEL GAMBAR ASSETS
const PROMO_SLIDES = [
  {
    id: 1,
    image: mlbbBanner, // Gambar Miya MLBB
    tag: 'Event Spesifik',
    title: 'PROMO MEI DISKON UP TO 5K',
  },
  {
    id: 2,
    image: pubgBanner, // Gambar Karakter Helm PUBG
    tag: 'Layanan Instan',
    title: 'TOP UP KILAT 24 JAM AUTO MASUK',
  },
  {
    id: 3,
    image: valorantBanner, // Gambar Agen Valorant
    tag: 'TopUp Points terpecaya? JohenStore Aja!',
    title: 'Langsung masuk tanpa ribet, aman, dan cepat!',
  },
]

export default function PromoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Logika efek auto-slide (pindah otomatis tiap 4 detik)
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % PROMO_SLIDES.length)
    }, 4000)

    // Bersihkan interval pas komponen dilepas biar gak memori bocor
    return () => clearInterval(slideInterval)
  }, [])

  return (
    <div className="w-full aspect-21/9 md:aspect-25/9 rounded-3xl overflow-hidden border border-white/5 relative group bg-darkCard">
      {/* Container Slides */}
      {PROMO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentIndex
              ? 'opacity-100 z-10'
              : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          {/* Efek Gradasi Gelap Di Bawah Tulisan */}
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
            <span className="text-xs font-bold uppercase tracking-widest text-accentOrange mb-2">
              {slide.tag}
            </span>
            <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
              {slide.title}
            </h1>
          </div>
        </div>
      ))}

      {/* Navigasi Titik Indikator / Dots (Biar makin mirip Oura Store) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {PROMO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'w-6 bg-accentOrange'
                : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
