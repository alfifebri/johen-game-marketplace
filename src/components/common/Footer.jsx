import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-[#0b0b12] border-t border-white/5 py-8 mt-20 text-xs text-gray-500">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>
          &copy; 2026{' '}
          <span className="text-gray-300 font-bold">JohenStore</span>. All
          rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-300 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
