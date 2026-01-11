import React, { useState } from 'react';
import { Menu, X, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const elementId = href.replace('#', '');
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-[#F3F2ED]/90 backdrop-blur-sm transition-all duration-300">
      {/* Logo */}
      <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="text-3xl font-black tracking-tighter">W</span>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-8 bg-[#1A1A1A] text-white px-8 py-3 rounded-full shadow-lg">
        {NAV_LINKS.map((link) => (
          <button
            key={link.label}
            onClick={() => handleNavClick(link.href)}
            className="text-sm font-medium hover:opacity-60 transition-opacity focus:outline-none"
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => { const el = document.getElementById('featured'); el?.scrollIntoView({ behavior: 'smooth' }); }}
          className="hidden md:flex items-center gap-2 bg-[#1A1A1A] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-black transition-colors"
        >
          shop <ArrowUpRight size={16} />
        </button>
        <button className="p-2 md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F3F2ED] border-b border-gray-200 p-6 md:hidden flex flex-col gap-4 shadow-xl">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              className="text-lg font-medium text-left focus:outline-none"
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};