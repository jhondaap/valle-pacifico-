import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, Sparkles, RefreshCw, Compass } from 'lucide-react';
import { Language, MenuCategory, MenuItem } from '../types';
import { MENU_ITEMS, TRANSLATIONS } from '../data';
import atolladoImg from '../assets/images/atollado_mariscos_1784226571754.jpg';

interface MenuProps {
  language: Language;
}

export default function Menu({ language }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUSD, setShowUSD] = useState(false);
  const t = TRANSLATIONS[language];

  // Static exchange rate for COP to USD
  const COP_TO_USD_RATE = 0.00028; // e.g. 10000 COP = ~2.8 USD

  const categories: { id: MenuCategory | 'all'; label: string }[] = [
    { id: 'all', label: t.catAll },
    { id: 'entradas', label: t.catEntradas },
    { id: 'platos_fuertes', label: t.catPlatos },
    { id: 'bebidas', label: t.catBebidas },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      
      const itemName = language === 'es' ? item.name : item.nameEn;
      const itemDesc = language === 'es' ? item.description : item.descriptionEn;
      const matchesSearch = 
        itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        itemDesc.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, language]);

  const formatPrice = (copAmount: number) => {
    if (showUSD) {
      const usdAmount = copAmount * COP_TO_USD_RATE;
      return `$${usdAmount.toFixed(1)} USD`;
    }
    return `$${copAmount.toLocaleString()} COP`;
  };

  return (
    <section 
      id="menu"
      className="py-24 bg-transparent relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-pacifico-terracotta/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-pacifico-arena/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ECC19C] font-bold">
            {language === 'es' ? 'Sabor Ancestral' : 'Ancestral Flavor'}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
            {t.menuTitle}
          </h2>
          <h3 className="font-serif text-lg text-[#ECC19C] italic font-normal mb-4">
            {t.menuSubtitle}
          </h3>
          <p className="font-sans text-sm sm:text-base text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
            {t.menuDesc}
          </p>
        </div>

        {/* Dynamic Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Sticky Featured Banner containing the generated bubbling atollado casserole image */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass rounded-2xl overflow-hidden shadow-2xl p-5 text-white flex flex-col relative"
            >
              {/* Aspect Ratio 4:3 Image */}
              <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden mb-6 shadow-inner group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <img
                  src={atolladoImg}
                  alt="Plato Insignia de Valle Pacífico"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 z-20 bg-pacifico-terracotta text-pacifico-cream font-mono text-[10px] tracking-widest uppercase font-bold px-3 py-1.5 rounded-md shadow-md">
                  {language === 'es' ? 'Plato Insignia' : 'Signature Dish'}
                </span>
              </div>

              {/* Banner details */}
              <div className="px-2">
                <h4 className="font-serif text-2xl font-bold text-[#ECC19C] mb-2">
                  Atollado de Mariscos
                </h4>
                <p className="font-sans text-sm text-white/80 font-light leading-relaxed mb-4">
                  {language === 'es' 
                    ? 'Preparado pacientemente en leña, con reducción espesa de leche de coco pura obtenida de forma manual, y fusionada con cilantro cimarrón cosechado en nuestra propia azotea colonial de San Antonio.' 
                    : 'Patiently slow-cooked over open woodfire, with a thick reduction of hand-extracted pure coconut milk, and infused with long coriander harvested directly from our colonial roof-garden in San Antonio.'}
                </p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <div className="flex items-center gap-1.5 font-mono text-xs text-[#ECC19C]">
                    <Flame className="w-4.5 h-4.5 text-pacifico-terracotta animate-pulse" />
                    <span>{language === 'es' ? 'RECOMENDADO' : 'CHEF SPECIAL'}</span>
                  </div>
                  <span className="font-serif text-xl font-bold text-white">$48.000 COP</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Search + Category Selector + Filtered List Menu */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Interactive Control Deck */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
              
              {/* Category tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setSearchQuery(''); }}
                    className={`cursor-pointer px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                      activeCategory === cat.id
                        ? 'bg-pacifico-terracotta text-white shadow-md scale-105'
                        : 'bg-white/5 text-white/80 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Currency Selector COP / USD */}
              <button
                onClick={() => setShowUSD(!showUSD)}
                className="cursor-pointer self-start md:self-auto inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-[#ECC19C] px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#ECC19C]" />
                <span>
                  {language === 'es' ? 'Mostrar en: ' : 'Display in: '}
                  <strong>{showUSD ? 'USD' : 'COP'}</strong>
                </span>
              </button>

            </div>

            {/* Live Search Input bar */}
            <div className="relative w-full mb-8">
              <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-white/30" />
              </span>
              <input
                type="text"
                placeholder={language === 'es' ? 'Buscar en la carta (ej. Atollado, Viche, Balas...)' : 'Search the menu (e.g. Atollado, Viche, Ceviche...)'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 text-white border border-white/10 focus:border-pacifico-terracotta outline-none rounded-xl py-3.5 pl-12 pr-4 text-sm font-sans transition-all shadow-md backdrop-blur-md placeholder:text-white/30"
              />
            </div>

            {/* Menu Items Render Grid */}
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => {
                  const name = language === 'es' ? item.name : item.nameEn;
                  const description = language === 'es' ? item.description : item.descriptionEn;
                  const badge = language === 'es' ? item.badge : item.badgeEn;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="p-5 glass border border-white/10 rounded-xl shadow-md hover:border-white/25 hover:bg-white/10 transition-all duration-300 group flex flex-col sm:flex-row justify-between sm:items-start gap-4"
                    >
                      {/* Name & desc */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#ECC19C] transition-colors leading-tight">
                            {name}
                          </h3>

                          {/* Decorative markers */}
                          {item.isAncestral && (
                            <span className="inline-flex items-center gap-1 bg-[#ECC19C]/10 text-[#ECC19C] px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold tracking-wider">
                              <Sparkles className="w-2.5 h-2.5 text-pacifico-terracotta" />
                              {t.ancestralLabel}
                            </span>
                          )}

                          {badge && (
                            <span className="bg-[#D97430]/10 text-[#ECC19C] px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold tracking-wider">
                              {badge}
                            </span>
                          )}
                        </div>

                        <p className="font-sans text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                          {description}
                        </p>
                      </div>

                      {/* Pricing block */}
                      <div className="sm:text-right shrink-0 flex sm:flex-col items-baseline sm:items-end gap-1.5 sm:gap-0 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-dashed border-white/10">
                        <span className="font-serif font-bold text-base sm:text-lg text-white">
                          {formatPrice(item.price)}
                        </span>
                        
                        {/* Approx secondary helper under currency */}
                        <span className="font-mono text-[10px] text-white/40 block mt-0.5">
                          {showUSD 
                            ? `${t.priceCOP} $${item.price.toLocaleString()}` 
                            : `${t.approxUSD} $${(item.price * COP_TO_USD_RATE).toFixed(1)}`}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Search Empty State */}
                {filteredItems.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 glass rounded-xl border border-dashed border-white/10"
                  >
                    <p className="font-sans text-sm text-white/60 font-light mb-2">
                      {language === 'es' ? 'No encontramos platos con tu criterio de búsqueda.' : 'No dishes match your search criteria.'}
                    </p>
                    <button 
                      onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                      className="text-xs font-mono font-bold text-[#ECC19C] hover:underline cursor-pointer"
                    >
                      {language === 'es' ? 'Ver todo el menú' : 'View full menu'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
