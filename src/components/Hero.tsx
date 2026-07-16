import { motion } from 'motion/react';
import { Compass, BookOpen, ArrowDown, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import heroImg from '../assets/images/hero_valle_pacifico_1784226538805.jpg';

interface HeroProps {
  language: Language;
}

export default function Hero({ language }: HeroProps) {
  const t = TRANSLATIONS[language];

  const scrollToId = (id: string) => {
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
    <section 
      id="hero-section"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-pacifico-teal-dark"
    >
      {/* Parallax Background Image */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1.02, opacity: 0.55 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full bg-cover bg-center select-none"
        style={{ 
          backgroundImage: `url(${heroImg})`,
        }}
      />

      {/* Cinematic Color Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-pacifico-teal-dark via-pacifico-teal-dark/65 to-black/70 z-10" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-pacifico-teal-dark/30 to-pacifico-teal-dark/80 z-10" />

      {/* Animated Glowing Embers / Spiritual Dust (Atmospheric Vibe) */}
      <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-pacifico-arena rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-15, -120],
              x: [0, (Math.random() - 0.5) * 40],
              opacity: [0, 0.8, 0],
              scale: [0.8, 1.8, 0.5]
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 6,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Afro-Heritage Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-pacifico-arena/15 border border-pacifico-arena/30 px-4.5 py-1.5 rounded-full mb-8 backdrop-blur-sm"
        >
          <Sparkles className="w-4.5 h-4.5 text-pacifico-arena animate-pulse" />
          <span className="font-mono text-xs tracking-widest text-pacifico-arena uppercase font-semibold">
            {t.heritageTag}
          </span>
        </motion.div>

        {/* Dynamic Typography Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-serif text-5xl sm:text-6xl md:text-7.5xl text-pacifico-cream font-bold tracking-tight mb-6 leading-tight"
        >
          {language === 'es' ? (
            <>
              Cocinamos con <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pacifico-arena via-pacifico-arena-light to-pacifico-terracotta italic font-normal">
                alma y raíz.
              </span>
            </>
          ) : (
            <>
              We cook with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pacifico-arena via-pacifico-arena-light to-pacifico-terracotta italic font-normal">
                soul and root.
              </span>
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-lg sm:text-xl text-pacifico-cream/80 max-w-2xl mb-12 font-light leading-relaxed text-shadow-elegant"
        >
          {t.heroSubtitle}
        </motion.p>

        {/* Calls to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollToId('experiencias')}
            className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pacifico-terracotta hover:bg-pacifico-terracotta-dark text-pacifico-cream font-medium tracking-wider uppercase text-sm py-4 px-8 rounded-full shadow-lg hover:scale-105 transition-all duration-300 border border-pacifico-terracotta-light/20"
          >
            <Compass className="w-4 h-4 text-pacifico-cream" />
            {t.btnHeroExp}
          </button>

          <button
            onClick={() => scrollToId('menu')}
            className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pacifico-teal/40 hover:bg-pacifico-teal/65 text-pacifico-cream border border-pacifico-arena/40 hover:border-pacifico-arena/80 font-medium tracking-wider uppercase text-sm py-4 px-8 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <BookOpen className="w-4 h-4 text-pacifico-arena" />
            {t.btnHeroMenu}
          </button>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => scrollToId('origen')}
        className="absolute bottom-8 z-20 flex flex-col items-center cursor-pointer text-pacifico-cream/60 hover:text-pacifico-arena transition-colors"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase mb-1">{t.navOrigen}</span>
        <ArrowDown className="w-5 h-5 text-pacifico-arena" />
      </motion.div>
    </section>
  );
}
