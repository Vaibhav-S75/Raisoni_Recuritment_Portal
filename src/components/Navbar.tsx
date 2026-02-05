import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  setPage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ setPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-[#491474]">RAISONI GROUP</span>
              <span className="text-xs tracking-widest text-gray-500 uppercase">Recruitment Portal</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setPage('home')} className="text-gray-700 hover:text-[#E54715] font-medium transition">Home</button>
            <button onClick={() => setPage('portal')} className="text-gray-700 hover:text-[#E54715] font-medium transition">Current Openings</button>
            <button className="text-gray-700 hover:text-[#E54715] font-medium transition">Life at Campus</button>
            
            {/* UPDATED: Login Button now works */}
            <button 
              onClick={() => setPage('login')}
              className="bg-[#E54715] text-white px-6 py-2 rounded-full font-medium hover:bg-[#c43c12] transition shadow-lg transform hover:-translate-y-0.5"
            >
              Login / Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#491474]">
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => {setPage('home'); setIsMobileMenuOpen(false)}} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-[#E54715] hover:bg-gray-50">Home</button>
            <button onClick={() => {setPage('portal'); setIsMobileMenuOpen(false)}} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-[#E54715] hover:bg-gray-50">Current Openings</button>
            
            {/* UPDATED: Mobile Login Button now works */}
            <button 
              onClick={() => {setPage('login'); setIsMobileMenuOpen(false)}} 
              className="block w-full text-left px-3 py-2 text-base font-bold text-[#E54715] hover:bg-gray-50"
            >
              Login / Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;