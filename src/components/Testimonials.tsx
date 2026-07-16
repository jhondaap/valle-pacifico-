import { motion } from 'motion/react';
import { Star, Quote, Heart } from 'lucide-react';
import { Language } from '../types';
import { REVIEWS, TRANSLATIONS } from '../data';

interface TestimonialsProps {
  language: Language;
}

export default function Testimonials({ language }: TestimonialsProps) {
  const t = TRANSLATIONS[language];

  return (
    <section 
      id="testimonios"
      className="py-24 bg-transparent text-pacifico-cream relative overflow-hidden"
    >
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-pacifico-terracotta/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-12 w-96 h-96 bg-pacifico-arena/5 rounded-full filter blur-3xl pointer-events-none" />
      
      {/* Decorative Wave Waveforms in margins */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_0.8px,transparent_0.8px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Deck */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Heart className="w-6 h-6 text-[#D97430] mx-auto mb-3 animate-pulse" />
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">
            {t.reviewTitle}
          </h2>
          <p className="font-sans text-sm text-[#ECC19C] uppercase tracking-widest font-mono">
            {t.reviewSubtitle}
          </p>
        </div>

        {/* Highlight Main Real Client Review + Bento Grid Support */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT PANEL: The Real Requested Review - Takes 7 Cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass rounded-2xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between relative group hover:border-white/25 hover:bg-white/10 transition-all duration-300"
          >
            {/* Massive decorative quotation marks in absolute */}
            <div className="absolute top-6 right-8 text-pacifico-arena/10 select-none">
              <Quote className="w-20 h-20 rotate-180" />
            </div>

            <div>
              {/* Star ratings */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-pacifico-arena text-pacifico-arena" />
                ))}
                <span className="font-mono text-xs text-pacifico-arena-light ml-2 uppercase font-bold tracking-widest">
                  (5.0 / 5)
                </span>
              </div>

              {/* Review Text */}
              <blockquote className="font-serif text-xl sm:text-2xl text-pacifico-cream italic leading-relaxed mb-8">
                "{language === 'es' ? REVIEWS[0].text : REVIEWS[0].textEn}"
              </blockquote>
            </div>

            {/* Author details */}
            <div className="flex items-center gap-4 border-t border-pacifico-teal-light/20 pt-6 mt-6">
              <img
                src={REVIEWS[0].avatar}
                alt={REVIEWS[0].author}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-pacifico-arena/40"
              />
              <div>
                <h4 className="font-serif font-bold text-base text-pacifico-arena leading-none mb-1">
                  {REVIEWS[0].author}
                </h4>
                <p className="text-xs text-pacifico-cream/60 font-sans font-light">
                  {REVIEWS[0].location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT PANEL: Secondary Supportive Reviews (Locals & Tourists) - Takes 5 Cols */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {REVIEWS.slice(1).map((rev, index) => {
              const reviewText = language === 'es' ? rev.text : rev.textEn;

              return (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="glass rounded-2xl p-6 flex flex-col justify-between shadow-lg relative group hover:border-white/30 hover:bg-white/10 transition-all duration-300"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-0.5 mb-4">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-pacifico-arena text-pacifico-arena" />
                      ))}
                    </div>

                    {/* Short Quote Text */}
                    <p className="font-sans text-sm text-pacifico-cream/85 font-light leading-relaxed mb-4">
                      "{reviewText}"
                    </p>
                  </div>

                  {/* Author line */}
                  <div className="flex items-center gap-3 border-t border-pacifico-teal-light/10 pt-4 mt-2">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover border border-pacifico-arena/20"
                    />
                    <div>
                      <h5 className="font-serif font-bold text-sm text-pacifico-arena leading-none mb-0.5">
                        {rev.author}
                      </h5>
                      <p className="text-[10px] text-pacifico-cream/55 font-light">
                        {rev.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
