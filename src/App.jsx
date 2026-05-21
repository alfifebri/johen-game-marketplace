import React, { useState, useEffect } from 'react'
// 1. GANTI IMPORT HEADER JADI NAVBAR DARI FOLDER COMMON
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import FloatingChat from './components/common/FloatingChat'
import Modal from './components/common/Modal'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import GameDetailHeader from './components/ui/GameDetailHeader'
import { Mail } from 'lucide-react'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedGame, setSelectedGame] = useState(null)

  useEffect(() => {
    setIsModalOpen(true)
  }, [])

  return (
    <div className="min-h-screen bg-darkBg text-gray-100 font-sans antialiased selection:bg-accentPurple/30 selection:text-white">
      {/* 2. PANGGIL <Navbar /> DI SINI */}
      <Navbar />

      {/* Konten Utama */}
      {/* TIPS: Karena Navbar sekarang 2 baris (lebih tinggi), kalau kontennya agak ketutup, tinggal naikin pt-28 jadi pt-32 atau pt-36 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        {selectedGame ? (
          <div className="animate-fade-in space-y-6">
            <div className="flex justify-start">
              <button
                onClick={() => setSelectedGame(null)}
                className="text-xs md:text-sm text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/5 cursor-pointer font-medium"
              >
                ← Kembali ke Beranda
              </button>
            </div>

            <GameDetailHeader game={selectedGame} />

            <ProductDetail
              game={selectedGame}
              onBack={() => setSelectedGame(null)}
            />
          </div>
        ) : (
          <Home onSelectGame={(game) => setSelectedGame(game)} />
        )}
      </main>

      <FloatingChat />
      <Footer />

      {/* Modal Popup */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Follow Channel WA & IG Johen Store"
      >
        <div className="space-y-6 text-xs md:text-sm text-gray-400">
          <p className="text-white font-bold text-center">1/1</p>
          <div className="space-y-3">
            <button className="w-full h-12 flex items-center justify-center gap-3 bg-darkBg border border-white/5 rounded-xl text-white font-bold hover:bg-white/5 transition-all cursor-pointer">
              <Mail className="w-5 h-5 text-purple-400" />
              Follow Channel WHATSAPP
            </button>
            <button className="w-full h-12 flex items-center justify-center bg-darkBg border border-white/5 rounded-xl text-white font-bold hover:bg-white/5 transition-all cursor-pointer">
              {/* Icon Instagram di-remove sementara biar ga ngetrigger error cache */}
              Follow Channel INSTAGRAM
            </button>
          </div>
          <p className="leading-relaxed text-gray-400 text-center text-xs">
            Info promo, diskon kilat, bonus, mabar, dll ada di sini semua.
            Follow dulu yuk, kali aja berguna nantinya :D
          </p>
          <div className="flex items-center gap-2 text-xs pt-2 border-t border-white/5">
            <input
              type="checkbox"
              id="dontShowAgain"
              className="w-4 h-4 bg-darkBg border-white/5 rounded accent-accentPurple"
            />
            <label
              htmlFor="dontShowAgain"
              className="cursor-pointer select-none text-gray-500"
            >
              Jangan tampilkan lagi
            </label>
          </div>
        </div>
      </Modal>
    </div>
  )
}
