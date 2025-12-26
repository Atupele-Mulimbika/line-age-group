import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Logo, LogoSimple } from './Logo';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = () => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/electronics', label: 'Electronics' },
    { path: '/motors', label: 'Motors' },
    { path: '/farms', label: 'Real Estate' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-3 bg-corporate-navy/95 backdrop-blur-xl border-b border-corporate-sky/10 shadow-elevated' 
        : 'py-5 bg-gradient-to-b from-corporate-navy/95 via-corporate-navy/80 to-transparent'
    }`}>
      <div className="container-premium">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo onClick={handleNavigation} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-display font-medium tracking-wider transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'text-corporate-sky'
                    : 'text-pearl-gray hover:text-white'
                }`}
                onClick={handleNavigation}
              >
                {item.label}
                {location.pathname === item.path && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-corporate-sky to-corporate-teal rounded-full" />
                )}
              </Link>
            ))}
            <Link
              to="/contact"
              className="btn-primary text-sm py-2.5 px-6 ml-4"
              onClick={handleNavigation}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden relative w-10 h-10 rounded-xl transition-all duration-300 flex items-center justify-center ${
              isOpen 
                ? 'bg-corporate-sky/20 text-corporate-sky' 
                : 'bg-white/5 text-pearl-gray hover:bg-white/10 hover:text-white'
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu - CHANGED: Moved outside the z-50 container */}
      </div>

      {/* Mobile Menu - MOVED HERE with higher z-index */}
      {isOpen && (
        <div className="md:hidden">
          {/* Overlay - LOWER z-index */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Mobile Menu Content - HIGHER z-index */}
          <div className="fixed top-24 left-4 right-4 z-50 animate-slide-up">
            <div className="rounded-2xl bg-corporate-navy/95 backdrop-blur-xl border border-corporate-sky/20 shadow-elevated overflow-hidden">
              <div className="p-4">
                {/* Logo in mobile menu */}
                <div className="mb-6 pb-4 border-b border-corporate-sky/20">
                  <LogoSimple onClick={handleNavigation} />
                </div>
                
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex items-center justify-between px-4 py-3 rounded-xl mb-2 transition-all duration-300 ${
                      location.pathname === item.path
                        ? 'bg-corporate-sky/20 text-corporate-sky'
                        : 'text-pearl-gray hover:bg-white/5 hover:text-white'
                    }`}
                    onClick={handleNavigation}
                  >
                    <span className="font-display font-medium">{item.label}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      location.pathname === item.path 
                        ? 'text-corporate-sky' 
                        : 'text-pearl-gray/50 group-hover:text-corporate-sky group-hover:translate-x-1'
                    }`} />
                  </Link>
                ))}
                <Link
                  to="/contact"
                  className="btn-primary w-full mt-4"
                  onClick={handleNavigation}
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}