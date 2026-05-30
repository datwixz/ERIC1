"use client";
import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Info, Briefcase, Mail } from 'lucide-react';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Logică pentru Auto-Hide la scroll
  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        // Dacă dăm scroll în jos, ascundem nav-ul. Dacă dăm în sus, îl arătăm.
        if (window.scrollY > lastScrollY && window.scrollY > 80) { 
          setIsVisible(false);
          setIsOpen(false); // Închidem și meniul de mobil dacă e deschis
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const navLinks = [
    { name: 'Acasă', href: '#', icon: <Home size={18} /> },
    { name: 'Servicii', href: '#', icon: <Briefcase size={18} /> },
    { name: 'Despre Noi', href: '#', icon: <Info size={18} /> },
    { name: 'Contact', href: '#', icon: <Mail size={18} /> },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent cursor-pointer">
              BranduTău
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                {link.icon}
                {link.name}
              </a>
            ))}
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95">
              Începe Acum
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute w-full bg-white border-b border-gray-100 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
              onClick={() => setIsOpen(false)}
            >
              <span className="text-blue-500">{link.icon}</span>
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-md">
              Cont Nou
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
