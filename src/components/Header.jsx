import React from 'react'
import { Search } from 'lucide-react'
import Logo from './common/Logo' // Mengarah ke src/components/common/Logo.jsx

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 lg:px-8 bg-[#07070d] border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center gap-6">
        <Logo />
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari Game atau Voucher..."
            className="w-full h-12 pl-12 pr-6 bg-[#101018] border border-white/5 rounded-full text-sm text-white focus:outline-none focus:border-[#ff8c00]/40"
          />
        </div>
      </div>
    </header>
  )
}
