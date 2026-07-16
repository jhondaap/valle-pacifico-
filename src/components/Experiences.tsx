import { motion } from 'motion/react';
import { Clock, Check, Calendar, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { EXPERIENCES, TRANSLATIONS } from '../data';

interface ExperiencesProps {
  language: Language;
  onSelectExperience: (id: string) => void;
}

export default function Experiences({ language, onSelectExperience }: ExperiencesProps) {
  const t = TRANSLATIONS[language];

  return (
    <section 
      id="experiencias"
      className="py-24 bg-transparent text-pacifico-cream relative overflow-hidden"
    >
      {/* Decorative ocean wave vectors in the background */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-black/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs uppercase tracking-widest text-pacifico-arena font-bold"
          >
            {t.heritageTag}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-pacifico-cream mt-2 mb-4"
          >
            {t.expTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-pacifico-cream/80 font-light leading-relaxed"
          >
            {t.expDesc}
          </motion.p>
        </div>

        {/* Responsive Grid List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {EXPERIENCES.map((exp, idx) => {
            const title = language === 'es' ? exp.title : exp.titleEn;
            const description = language === 'es' ? exp.description : exp.descriptionEn;
            const duration = language === 'es' ? exp.duration : exp.durationEn;
            const highlights = language === 'es' ? exp.highlights : exp.highlightsEn;
            const btnText = language === 'es' ? exp.buttonText : exp.buttonTextEn;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="flex flex-col glass rounded-2xl overflow-hidden shadow-2xl hover:border-white/30 hover:shadow-black/30 hover:bg-white/10 transition-all duration-300 group"
              >
                {/* Visual Cover */}
                <div className="relative h-64 overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                  <img
                    src={exp.image}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating price badge */}
                  <div className="absolute top-4 right-4 z-20 bg-pacifico-terracotta text-pacifico-cream px-3 py-1.5 rounded-md font-sans text-xs font-semibold shadow-md flex flex-col items-end">
                    <span className="font-mono text-[10px] tracking-wider uppercase opacity-80 leading-none mb-0.5">{language === 'es' ? 'Aporte' : 'Fee'}</span>
                    <span className="text-sm font-bold leading-none">${exp.price.toLocaleString()} COP</span>
                    <span className="text-[10px] opacity-75 font-mono leading-none mt-1">~${exp.priceUSD} USD</span>
                  </div>

                  {/* Floating duration badge */}
                  <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded text-xs text-pacifico-arena border border-white/10">
                    <Clock className="w-3.5 h-3.5 text-[#ECC19C]" />
                    <span className="font-mono text-xs uppercase tracking-wider">{duration}</span>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Experience Title */}
                    <h3 className="font-serif text-2xl font-bold text-[#ECC19C] mb-3 group-hover:text-white transition-colors">
                      {title}
                    </h3>
                    {/* Experience Description */}
                    <p className="font-sans text-sm text-pacifico-cream/85 leading-relaxed font-light mb-6">
                      {description}
                    </p>

                    {/* Highlights Title */}
                    <h4 className="font-serif text-xs uppercase tracking-wider text-[#ECC19C] font-semibold border-b border-white/10 pb-2 mb-4 flex items-center gap-2">
                      <Check className="w-4 h-4 text-pacifico-terracotta shrink-0" />
                      {t.badgeInlcudes}:
                    </h4>

                    {/* Highlights List */}
                    <ul className="space-y-3.5 mb-8">
                      {highlights.map((highlight, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2.5 text-sm text-pacifico-cream/90 font-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-pacifico-terracotta mt-1.5 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking Trigger Button */}
                  <button
                    onClick={() => onSelectExperience(exp.id)}
                    className="cursor-pointer w-full inline-flex items-center justify-center gap-2 bg-pacifico-terracotta hover:bg-pacifico-terracotta-dark text-pacifico-cream font-medium tracking-wider uppercase text-xs py-3.5 px-6 rounded-xl transition-all duration-300 transform group-hover:translate-y-[-2px] shadow-lg border border-pacifico-terracotta-light/10"
                  >
                    <Calendar className="w-4 h-4 text-pacifico-cream" />
                    {btnText}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* official Secretariado Quote Badge */}
        <div className="mt-16 text-center">
          <p className="font-sans italic text-sm text-pacifico-arena-light/80 font-light max-w-2xl mx-auto border-l-2 border-pacifico-terracotta pl-4 py-1">
            {language === 'es' 
              ? 'Valle Pacífico forma parte de la Ruta Afroturística oficial de la Secretaría de Turismo de Santiago de Cali, salvaguardando el patrimonio inmaterial de la nación colombiana.' 
              : 'Valle Pacífico is an official member of the Afro-Tourism Route designated by the Tourism Secretariat of Santiago de Cali, safeguarding the intangible cultural heritage of the Colombian nation.'
            }
          </p>
        </div>

      </div>
    </section>
  );
}
