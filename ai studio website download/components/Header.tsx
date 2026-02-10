import React, { useState, useEffect, useRef } from 'react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showResourcesDropdown, setShowResourcesDropdown] = useState(false);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimerRef.current) {
        clearTimeout(dropdownTimerRef.current);
    }
    setShowResourcesDropdown(true);
  };

  const handleMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
        setShowResourcesDropdown(false);
    }, 200);
  };

  const navItems = [
    { label: 'How It Works', value: Page.HOW_IT_WORKS },
    { label: 'About', value: Page.ABOUT },
    { label: 'Cost', value: Page.PRICES },
    { label: 'Testimonials', value: Page.TESTIMONIALS },
  ];

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="text-2xl font-serif font-bold text-deep-green cursor-pointer"
          onClick={() => setPage(Page.HOME)}
        >
          George Mastin.
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => setPage(item.value)}
              className={`text-sm font-medium transition-colors hover:text-jungle-teal ${
                currentPage === item.value ? 'text-jungle-teal underline underline-offset-4' : 'text-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          {/* Resources Dropdown */}
          <div 
            className="relative group py-2"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button 
                className={`text-sm font-medium transition-colors hover:text-jungle-teal flex items-center gap-1 ${
                currentPage === Page.RESOURCES ? 'text-jungle-teal' : 'text-gray-600'
            }`}>
              Resources <i className="fas fa-chevron-down text-xs"></i>
            </button>
            
            {showResourcesDropdown && (
              <div className="absolute top-full right-0 pt-2 w-48">
                 <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in-up">
                    <button 
                    onClick={() => { setPage(Page.RESOURCES); setShowResourcesDropdown(false); }}
                    className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-soft-gray transition"
                    >
                    Common Resources
                    </button>
                    <a 
                    href="#" 
                    className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-soft-gray transition border-t border-gray-50"
                    >
                    Documents (GDPR)
                    </a>
                 </div>
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
           <a 
             href="https://cal.com" 
             target="_blank" 
             rel="noreferrer"
             className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-deep-green text-white text-sm font-medium rounded-full hover:bg-jungle-teal transition-all shadow-md transform hover:scale-105"
           >
             Book Now
           </a>

           {/* Mobile Menu Button */}
           <button 
             className="md:hidden text-deep-green text-xl"
             onClick={() => setIsMenuOpen(!isMenuOpen)}
           >
             <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
           </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 p-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                setPage(item.value);
                setIsMenuOpen(false);
              }}
              className="text-left text-lg font-medium text-gray-700"
            >
              {item.label}
            </button>
          ))}
          <button
              onClick={() => {
                setPage(Page.RESOURCES);
                setIsMenuOpen(false);
              }}
              className="text-left text-lg font-medium text-gray-700"
            >
              Resources
            </button>
          <a 
             href="https://cal.com" 
             target="_blank" 
             rel="noreferrer"
             className="block w-full text-center px-6 py-3 bg-deep-green text-white font-medium rounded-full mt-4"
           >
             Book Now
           </a>
        </div>
      )}
    </header>
  );
};

export default Header;