import React from 'react'
import { MessageSquareText } from 'lucide-react'

export default function FloatingChat() {
  return (
    <button className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 h-12 bg-gradient-to-r from-[#ff8c00] to-[#e07b00] hover:from-[#e07b00] hover:to-[#ff8c00] text-white text-xs font-black rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider cursor-pointer">
      <MessageSquareText className="w-5 h-5" />
      Chat CS
    </button>
  )
}
