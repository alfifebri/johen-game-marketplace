import React from 'react'
import {
  Search,
  LogIn,
  UserPlus,
  Gamepad2,
  Receipt,
  Trophy,
  Calculator,
} from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="w-full bg-[#121214] border-b border-white/5 sticky top-0 z-50">
      {/* BARIS UTAMA: Logo, Search Bar, & Flag */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer shrink-0">
          <div className="w-8 h-8 bg-accentOrange rounded-xl flex items-center justify-center font-black text-black">
            J
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase">
            JOHEN<span className="text-accentOrange">STORE</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari Game atau Voucher..."
            className="w-full bg-[#1a1a1e] border border-white/5 rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accentOrange/50 transition-all"
          />
        </div>

        {/* Dropdown Negara / Kurs ID/IDR */}
        <div className="flex items-center gap-2 bg-[#1a1a1e] border border-white/5 rounded-full px-3 py-1.5 cursor-pointer hover:bg-white/5 transition-all shrink-0">
          <img
            src="https://flagcdn.com/w20/id.png"
            alt="Indonesia Flag"
            className="w-5 h-3.5 object-cover rounded-xs"
          />
          <span className="text-xs font-bold text-white tracking-wide">
            ID / IDR
          </span>
        </div>
      </div>

      {/* PEMBATAS HORIZONTAL FULL SCREEN */}
      <div className="border-t border-white/5 w-full" />

      {/* BARIS KEDUA: Sub-Navigasi Menu & Auth Button */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between text-xs md:text-sm overflow-x-auto no-scrollbar gap-4">
        {/* Menu Navigasi Kiri */}
        <div className="flex items-center gap-5 md:gap-7 text-gray-400 font-medium shrink-0">
          <a
            href="#"
            className="flex items-center gap-1.5 text-white border-b-2 border-accentOrange pb-1 font-bold"
          >
            <Gamepad2 className="w-4 h-4 text-accentOrange" /> Topup
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 hover:text-white transition-colors pb-1"
          >
            <Receipt className="w-4 h-4" /> Cek Transaksi
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 hover:text-white transition-colors pb-1"
          >
            <Trophy className="w-4 h-4" /> Leaderboard
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 hover:text-white transition-colors pb-1"
          >
            <Calculator className="w-4 h-4" /> Kalkulator
          </a>
        </div>

        {/* Tombol Masuk & Daftar Kanan (Clean style ala OuraStore) */}
        <div className="flex items-center gap-5 text-gray-400 font-medium shrink-0 pb-1">
          <button className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer focus:outline-none">
            <LogIn className="w-4 h-4" /> Masuk
          </button>
          <button className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer focus:outline-none">
            <UserPlus className="w-4 h-4" /> Daftar
          </button>
        </div>
      </div>
    </nav>
  )
}
