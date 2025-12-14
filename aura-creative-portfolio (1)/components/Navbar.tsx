/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  // Scrolled state styles
  const navClasses = scrolled 
    ? 'py-4 bg-[#F5F2EB]/80 backdrop-blur-md shadow-sm border-b border-[#D6D1C7]/50' 
    : 'py-8 bg-transparent border-transparent';

  const textClass = (scrolled || mobileMenuOpen) ? 'text-[#2C2A26]' : 'text-[#F5F2EB] mix-blend-difference';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${navClasses}`}>
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, ''); 
            }}
            className={`text-2xl md:text-3xl font-serif font-medium tracking-tight z-50 relative transition-colors duration-500 ${textClass}`}
          >
            {BRAND_NAME}
          </a>
          
          {/* Center Links - Desktop */}
          <div className={`hidden md:flex items-center gap-16 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-500 ${textClass}`}>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover-underline opacity-80 hover:opacity-100">Studio</a>
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover-underline opacity-80 hover:opacity-100">Works</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:underline opacity-80 hover:opacity-100">Journal</a>
          </div>

          {/* Right Actions */}
          <div className={`flex items-center gap-8 z-50 relative transition-colors duration-500 ${textClass}`}>
             <a 
                href="mailto:hello@auracreative.example.com" 
                className="hidden sm:inline-block text-xs font-bold uppercase tracking-[0.15em] border border-current px-6 py-2.5 rounded-full hover:bg-[#2C2A26] hover:text-[#F5F2EB] transition-all duration-300 hover:scale-105"
             >
                Contact
             </a>
            
            <button 
              className="block md:hidden focus:outline-none w-8 h-8 flex flex-col justify-center items-end"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
               <div className="space-y-1.5 cursor-pointer">
                  <span className={`block w-6 h-[1px] bg-current transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`block w-6 h-[1px] bg-current transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`block w-6 h-[1px] bg-current transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
               </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {/* 
         Fixes applied:
         1. Added `md:hidden` to force hide on desktop.
         2. Added `invisible` and `opacity-0` when closed for extra safety on mobile.
         3. Keep translate for effect.
      */}
      <div 
        className={`md:hidden fixed inset-0 bg-[#F5F2EB] z-40 flex flex-col justify-center items-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          mobileMenuOpen 
            ? 'translate-y-0 opacity-100 visible pointer-events-auto' 
            : '-translate-y-full opacity-0 invisible pointer-events-none'
        }`}
      >
          <div className="flex flex-col items-center space-y-10 text-3xl font-serif text-[#2C2A26]">
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:italic transition-all">Studio</a>
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:italic transition-all">Works</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:italic transition-all">Journal</a>
            <a 
                href="mailto:hello@auracreative.example.com" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest font-sans mt-8 border-b border-[#2C2A26] pb-1"
            >
                Contact Us
            </a>
          </div>
      </div>
    </>
  );
};

export default Navbar;