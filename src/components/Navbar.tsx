import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[800px]">
      {/* Main Pill Navbar */}
      <div className="flex items-center justify-between bg-white/95 backdrop-blur-md rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-white/20 pl-5 pr-2 py-1.5 w-full">
        {/* Left: Logo & Brand */}
        <a href="/" className="flex items-center gap-2 group select-none">
          <svg className="w-5 h-5 text-black transition-transform duration-300 group-hover:rotate-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6H8L12 12L16 6H20L15 15L12 11L9 15L4 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
            <circle cx="12" cy="18" r="2" fill="currentColor"/>
          </svg>
          <span className="text-[15px] font-bold text-black tracking-tight">Metary</span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          <a href="#features" className="text-[13px] text-gray-700 font-medium hover:text-black transition-colors duration-200">Features</a>
          <a href="#pricing" className="text-[13px] text-gray-700 font-medium hover:text-black transition-colors duration-200">Pricing</a>
          <a href="#docs" className="text-[13px] text-gray-700 font-medium hover:text-black transition-colors duration-200">Docs</a>
          <a href="#community" className="text-[13px] text-gray-700 font-medium hover:text-black transition-colors duration-200">Community</a>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Desktop Log in */}
          <a href="/login" className="hidden md:inline-block text-[13px] text-gray-700 font-medium hover:text-black px-3 py-2 transition-colors duration-200">
            Log in
          </a>
          {/* Sign up (Visible on both) */}
          <a href="/signup" className="bg-[#111111] hover:bg-[#222222] active:scale-95 text-white px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200">
            Sign up
          </a>
          {/* Mobile Hamburguer Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden flex items-center justify-center p-2 text-gray-700 hover:text-black focus:outline-none transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div 
        className={`absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-black/5 transition-all duration-300 origin-top md:hidden ${
          isOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-3">
          <a href="#features" onClick={() => setIsOpen(false)} className="text-[14px] text-gray-700 font-medium hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            Features
          </a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-[14px] text-gray-700 font-medium hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            Pricing
          </a>
          <a href="#docs" onClick={() => setIsOpen(false)} className="text-[14px] text-gray-700 font-medium hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            Docs
          </a>
          <a href="#community" onClick={() => setIsOpen(false)} className="text-[14px] text-gray-700 font-medium hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            Community
          </a>
          <hr className="border-gray-100 my-1" />
          <a href="/login" onClick={() => setIsOpen(false)} className="text-[14px] text-gray-700 font-medium hover:text-black hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            Log in
          </a>
        </div>
      </div>
    </nav>
  );
}
