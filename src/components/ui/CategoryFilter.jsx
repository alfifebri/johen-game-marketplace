import React from 'react'
import { CATEGORY_FILTERS } from '../../data/mockData'

export default function CategoryFilter({ active, onSelect }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
      {CATEGORY_FILTERS.map((cat) => {
        const isActive = active === cat
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`h-11 px-6 rounded-full text-xs font-bold transition-all duration-200 whitespace-nowrap ${
              isActive
                ? 'bg-linear-to-r from-accentPurple to-[#6d28d9] text-white shadow-md shadow-purple-500/20'
                : 'bg-darkCard border border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
