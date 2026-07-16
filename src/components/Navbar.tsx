import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Waves, Leaf, Menu, X, Globe } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBookClick: () => void;
}

export default function Navbar({ language, setLanguage, onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'origen', label: t.navOrigen },
    { id: 'experiencias', label: t.navExperiencias },
    { id: 'menu', label: t.navMenu },
    { id: 'reservas', label: t.navReservar },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        id="main-navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'glass-dark py-4 shadow-lg' 
            : 'bg-gradient-to-b from-black/60 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo official de Valle Pacífico */}
            <div 
              id="navbar-logo"
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-pacifico-terracotta text-pacifico-cream group-hover:scale-105 transition-transform">
                <Waves className="w-5 h-5 absolute text-pacifico-cream" />
                <Leaf className="w-3 h-3 absolute -bottom-1 -right-1 text-pacifico-arena bg-pacifico-teal-dark rounded-full p-0.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight tracking-wider text-pacifico-cream group-hover:text-pacifico-arena transition-colors">
                  VALLE PACÍFICO
                </span>
                <span className="text-[10px] font-mono tracking-widest text-pacifico-arena uppercase">
                  Cali • San Antonio
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link Menu */}
            <div id="navbar-desktop-links" className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="font-sans font-medium text-sm text-pacifico-cream/90 hover:text-pacifico-arena transition-colors cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-pacifico-terracotta after:transition-all after:duration-300"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right side controls: Language toggle + Reservation CTA */}
            <div id="navbar-desktop-controls" className="hidden md:flex items-center gap-6">
              {/* Language Selector ES | EN */}
              <div className="flex items-center gap-2 text-pacifico-cream/90 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono">
                <Globe className="w-3.5 h-3.5 text-pacifico-arena" />
                <button 
                  onClick={() => setLanguage('es')}
                  className={`cursor-pointer hover:text-pacifico-arena font-bold transition-colors ${language === 'es' ? 'text-pacifico-arena underline underline-offset-4' : 'opacity-60'}`}
                >
                  ES
                </button>
                <span className="opacity-40">|</span>
                <button 
                  onClick={() => setLanguage('en')}
                  className={`cursor-pointer hover:text-pacifico-arena font-bold transition-colors ${language === 'en' ? 'text-pacifico-arena underline underline-offset-4' : 'opacity-60'}`}
                >
                  EN
                </button>
              </div>

              {/* Botón destacado Terracota */}
              <button
                id="navbar-book-btn"
                onClick={onBookClick}
                className="cursor-pointer bg-pacifico-terracotta hover:bg-pacifico-terracotta-dark text-pacifico-cream font-medium text-xs tracking-wider uppercase py-2.5 px-5 rounded-full transition-all duration-300 transform hover:scale-[1.03] shadow-md border border-pacifico-terracotta-light/20"
              >
                {t.btnBookNav}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div id="navbar-mobile-toggle" className="flex md:hidden items-center gap-4">
              {/* Language selector on mobile header to make it direct */}
              <button 
                onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                className="flex items-center gap-1 text-pacifico-cream bg-white/10 px-2.5 py-1.5 rounded-full text-xs font-mono cursor-pointer"
              >
                <Globe className="w-3 h-3 text-pacifico-arena" />
                <span>{language.toUpperCase()}</span>
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg bg-white/10 text-pacifico-cream cursor-pointer hover:bg-white/20 transition-colors"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Animated Mobile Overlay Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 glass-dark flex flex-col justify-between pt-24 pb-8 px-6 md:hidden backdrop-blur-xl"
          >
            <div className="flex flex-col gap-6 text-center mt-8">
              {menuItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className="font-serif font-semibold text-2xl text-pacifico-cream hover:text-pacifico-arena transition-colors py-2"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-4 border-t border-pacifico-teal/30 pt-8"
            >
              {/* Language option summary in drawer footer */}
              <div className="flex gap-4 mb-2">
                <button 
                  onClick={() => { setLanguage('es'); setIsMobileMenuOpen(false); }}
                  className={`text-sm font-mono ${language === 'es' ? 'text-pacifico-arena font-bold underline' : 'text-pacifico-cream/60'}`}
                >
                  Español (ES)
                </button>
                <span className="text-pacifico-cream/40">|</span>
                <button 
                  onClick={() => { setLanguage('en'); setIsMobileMenuOpen(false); }}
                  className={`text-sm font-mono ${language === 'en' ? 'text-pacifico-arena font-bold underline' : 'text-pacifico-cream/60'}`}
                >
                  English (EN)
                </button>
              </div>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full bg-pacifico-terracotta hover:bg-pacifico-terracotta-dark text-pacifico-cream font-bold py-3 px-6 rounded-full tracking-wider uppercase text-sm transition-colors shadow-lg"
              >
                {t.btnBookNav}
              </button>

              <p className="text-[10px] font-mono tracking-widest text-pacifico-arena/60 uppercase text-center mt-2">
                Cali • Cra. 6 # 3-25 • San Antonio
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
