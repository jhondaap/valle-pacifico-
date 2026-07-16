import { motion } from 'motion/react';
import { Waves, Heart, Leaf, Instagram, Facebook, Award } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <footer id="footer-section" className="bg-black/30 backdrop-blur-md border-t border-white/10 text-white py-16 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-12 mb-12">
          
          {/* Logo / Description (2 columns wide on md) */}
          <div className="md:col-span-2">
            <div 
              className="flex items-center gap-2.5 cursor-pointer group mb-4"
              onClick={handleScrollToTop}
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-pacifico-terracotta text-white group-hover:scale-105 transition-transform">
                <Waves className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-base tracking-wider text-white leading-none mb-1">
                  VALLE PACÍFICO
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#ECC19C] uppercase">
                  Cali • San Antonio
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-white/70 font-light leading-relaxed max-w-sm mb-6">
              {t.footerTag}
            </p>

            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-3 max-w-sm">
              <Award className="w-5 h-5 text-[#ECC19C] shrink-0" />
              <p className="text-[11px] font-sans text-[#ECC19C]/95 leading-tight">
                {language === 'es' 
                  ? 'Miembro oficial de la Ruta Afroturística de Cali, fortaleciendo el turismo sustentable.' 
                  : 'Official member of the Cali Afro-Tourism Route, strengthening sustainable tourism.'}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#ECC19C] uppercase tracking-wider mb-4">
              {language === 'es' ? 'Navegación' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm font-sans font-light text-white/80">
              <li>
                <button 
                  onClick={() => scrollToSection('origen')} 
                  className="hover:text-[#ECC19C] transition-colors cursor-pointer"
                >
                  {t.navOrigen}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('experiencias')} 
                  className="hover:text-[#ECC19C] transition-colors cursor-pointer"
                >
                  {t.navExperiencias}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('menu')} 
                  className="hover:text-[#ECC19C] transition-colors cursor-pointer"
                >
                  {t.navMenu}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('reservas')} 
                  className="hover:text-[#ECC19C] transition-colors cursor-pointer"
                >
                  {t.navReservar}
                </button>
              </li>
            </ul>
          </div>

          {/* Socials & Contact */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#ECC19C] uppercase tracking-wider mb-4">
              {language === 'es' ? 'Comunidad' : 'Community'}
            </h4>
            
            <div className="flex items-center gap-3.5 mb-6">
              <a 
                href="https://www.instagram.com/restaurantevallepacifico/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-pacifico-terracotta hover:text-white transition-all border border-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a 
                href="https://www.facebook.com/Restaurantevallepacifico/?locale=es_LA" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-pacifico-terracotta hover:text-white transition-all border border-white/10"
                aria-label="Facebook"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-widest text-[#ECC19C]/60 mb-1">
              {language === 'es' ? 'Contacto directo' : 'Direct Line'}
            </p>
            <a 
              href="tel:+573013447914" 
              className="font-serif font-bold text-sm text-white hover:text-[#ECC19C] transition-colors"
            >
              +57 301 3447914
            </a>
          </div>

        </div>

        {/* Lower Legal Line */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="font-sans text-xs text-white/50 font-light">
            {t.footerCopy}
          </p>
          <p className="font-sans text-xs text-white/40 font-light flex items-center gap-1.5 justify-center">
            <span>{language === 'es' ? 'Hecho con' : 'Made with'}</span>
            <Heart className="w-3.5 h-3.5 fill-[#D97430] text-[#D97430] animate-pulse" />
            <span>{language === 'es' ? 'en Cali • Valle del Cauca' : 'in Cali • Valle del Cauca'}</span>
            <span className="mx-1">•</span>
            <Leaf className="w-3.5 h-3.5 text-[#ECC19C]" />
            <span>{language === 'es' ? 'Azotea Protegida' : 'Azotea Protected'}</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
