import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Menu, X, Phone, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onQuoteClick: () => void;
}

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Interactive Estimator', href: '#estimator' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of navbar approx
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-stone-50/95 backdrop-blur-md shadow-sm border-b border-stone-200/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => handleLinkClick(e, '#')}
              className="flex items-center space-x-2.5 group"
            >
              <div className="w-8 h-8 rounded-full bg-forest-900 flex items-center justify-center text-forest-400 shadow-sm transition-transform group-hover:scale-105">
                <Sprout className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-extrabold text-sm text-forest-900 tracking-wider uppercase leading-none">
                  Medamidula
                </span>
                <span className="text-[9.5px] font-bold tracking-widest text-wood-500 uppercase leading-none mt-1">
                  Gardening
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm font-medium text-forest-900 hover:text-forest-400 transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:5551234455"
                className="flex items-center space-x-1.5 text-xs font-semibold text-forest-900 bg-stone-100 hover:bg-stone-200/50 px-4 py-2.5 rounded-full transition-colors border border-stone-200"
              >
                <Phone className="w-3.5 h-3.5 text-forest-400" />
                <span>Book Call</span>
              </a>
              <button
                onClick={onQuoteClick}
                className="flex items-center space-x-1.5 text-xs font-bold text-stone-50 bg-forest-900 hover:bg-forest-600 px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-forest-400" />
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-forest-800 hover:bg-stone-200/50 hover:text-forest-900 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-stone-900/60 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-stone-50 z-50 p-6 shadow-2xl flex flex-col justify-between md:hidden"
            >
              <div className="space-y-8">
                {/* Drawer Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sprout className="w-6 h-6 text-forest-900" />
                    <span className="font-sans font-bold text-lg text-forest-900">Medamidula</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded-full text-stone-500 hover:bg-stone-200 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation inside Drawer */}
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link, idx) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="text-base font-semibold text-forest-950 hover:text-forest-400 py-2 border-b border-stone-200/60 transition-colors"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer Actions */}
              <div className="space-y-3 pt-6 border-t border-stone-200/80">
                <a
                  href="tel:5551234455"
                  className="flex items-center justify-center space-x-2 w-full text-sm font-semibold text-forest-900 bg-stone-100 hover:bg-stone-200 py-3 rounded-xl transition-colors border border-stone-200"
                >
                  <Phone className="w-4 h-4 text-forest-400" />
                  <span>Call (555) 123-4455</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onQuoteClick();
                  }}
                  className="flex items-center justify-center space-x-2 w-full text-sm font-bold text-stone-50 bg-forest-900 hover:bg-forest-600 py-3 rounded-xl shadow-md transition-colors"
                >
                  <span>Get a Free Quote</span>
                  <ArrowUpRight className="w-4 h-4 text-forest-400" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
