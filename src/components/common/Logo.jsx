import React from 'react'
import { Gamepad2 } from 'lucide-react'

export default function Logo() {
  return (
    <div className="flex items-center gap-2 cursor-pointer select-none">
      <div className="p-2 bg-linear-to-br from-accentPurple to-[#6d28d9] rounded-xl shadow-lg shadow-purple-500/20">
        <Gamepad2 className="text-white w-5 h-5" />
      </div>
      <span className="text-xl font-black tracking-wider text-white uppercase">
        JOHEN<span className="text-accentOrange">STORE</span>
      </span>
    </div>
  )
}
