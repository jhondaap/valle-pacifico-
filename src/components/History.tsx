import { motion } from 'motion/react';
import { Compass, Leaf, Shield, Award } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import chefHistoryImg from '../assets/images/chef_history_valle_1784226550418.jpg';

interface HistoryProps {
  language: Language;
}

export default function History({ language }: HistoryProps) {
  const t = TRANSLATIONS[language];

  return (
    <section 
      id="origen"
      className="py-24 bg-transparent relative overflow-hidden"
    >
      {/* Absolute Decorative Leaves Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pacifico-terracotta/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-80 h-80 bg-pacifico-arena/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Side: Azotea Herbs Frame */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Soft backdrop element mimicking a clay container shadow */}
            <div className="absolute -inset-2 bg-pacifico-terracotta/5 rounded-2xl filter blur-md -rotate-2" />
            
            {/* Primary Frame */}
            <div className="relative border border-white/10 rounded-2xl p-3 glass shadow-2xl overflow-hidden group">
              <img
                src={chefHistoryImg}
                alt="Hierbas de azotea y Viche en Valle Pacífico"
                referrerPolicy="no-referrer"
                className="w-full h-[460px] object-cover rounded-xl shadow-inner transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* Float Badge */}
              <div className="absolute bottom-6 right-6 bg-black/40 backdrop-blur-md text-pacifico-arena border border-white/15 px-4.5 py-2.5 rounded-lg shadow-lg">
                <p className="font-mono text-[10px] uppercase tracking-widest text-pacifico-arena leading-none mb-1">Cali, Colombia</p>
                <p className="font-serif font-bold text-sm text-pacifico-cream leading-none">Est. 2014</p>
              </div>
            </div>

            {/* Little floating detail icon representing azotea herbs */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#D97430] text-white rounded-full flex items-center justify-center shadow-lg border border-white/20">
              <Leaf className="w-5 h-5 text-white" />
            </div>
          </motion.div>

          {/* Narrative Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Tag / Category */}
            <span className="font-mono text-xs tracking-widest text-pacifico-arena font-bold uppercase mb-3 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-pacifico-arena" />
              {t.heritageTag}
            </span>

            {/* Main title */}
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
              {t.heritageTitle}
            </h2>
            <h3 className="font-serif text-xl sm:text-2xl text-[#ECC19C] italic font-normal mb-8 leading-normal">
              {t.heritageSubtitle}
            </h3>

            {/* Paragraphs */}
            <div className="space-y-6 text-white/80 font-sans text-base leading-relaxed font-light">
              <p>{t.heritageP1}</p>
              <p>{t.heritageP2}</p>
              <p>{t.heritageP3}</p>
            </div>

            {/* Quick stats / Features bento item highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-10 border-t border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-[#ECC19C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-white">Salvaguarda</h4>
                  <p className="text-xs text-white/70 font-light mt-0.5">Tradición e historia viva.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-[#ECC19C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-white">Ruta Oficial</h4>
                  <p className="text-xs text-white/70 font-light mt-0.5">Reconocidos por Cali.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5 text-[#ECC19C]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-white">100% Orgánico</h4>
                  <p className="text-xs text-white/70 font-light mt-0.5">Hierbas de azotea real.</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
