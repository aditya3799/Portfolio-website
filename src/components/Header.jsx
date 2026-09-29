import React from 'react';
import { Eye } from 'lucide-react';
import VisitorBadge from './VisitorBadge';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#0B0F19]/80 border-b border-gray-800">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        
        <div className="font-bold text-3xl tracking-tighter text-white">
          AK.
        </div>

        <nav className="hidden md:flex items-center gap-8 font-sans font-medium text-base text-slate-400 ml-auto mr-8">
          <a href="#skills" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Skills</a>
          <a href="#experience" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Experience</a>
          <a href="#research" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Research</a>
          <a href="#education" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Education</a>
          <a href="#engineering" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300">Engineering</a>
        </nav>

        <div className="flex items-center gap-4">
          <VisitorBadge />
        </div>
        
      </div>
    </header>
  );
};

export default Header;
