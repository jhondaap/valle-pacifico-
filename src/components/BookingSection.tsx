import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Clock, Send, MapPin, Sparkles, CheckCircle } from 'lucide-react';
import { Language, ReservationFormState } from '../types';
import { TRANSLATIONS } from '../data';

interface BookingSectionProps {
  language: Language;
  selectedExperience: string;
  setSelectedExperience: (exp: string) => void;
}

export default function BookingSection({ language, selectedExperience, setSelectedExperience }: BookingSectionProps) {
  const t = TRANSLATIONS[language];
  const formRef = useRef<HTMLDivElement>(null);

  const [formState, setFormState] = useState<ReservationFormState>({
    name: '',
    guests: 2,
    date: '',
    time: '19:00',
    experienceType: 'general',
    phone: '',
  });

  const [specialNotes, setSpecialNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync state when experience is selected from above cards
  useEffect(() => {
    if (selectedExperience) {
      setFormState((prev) => ({ ...prev, experienceType: selectedExperience }));
      
      // Smooth scroll to form element
      setTimeout(() => {
        if (formRef.current) {
          const offset = 100;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = formRef.current.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [selectedExperience]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formState.name || !formState.date || !formState.time) {
      alert(language === 'es' ? 'Por favor completa los campos principales (Nombre, Fecha y Hora)' : 'Please complete the main fields (Name, Date, and Time)');
      return;
    }

    // Map experience IDs to reader-friendly tags
    const expLabels: Record<string, string> = {
      general: language === 'es' ? 'Reserva de Mesa General' : 'General Table Reservation',
      cata_viche: language === 'es' ? 'Cata de Viche Tradicional' : 'Traditional Viche Tasting Flight',
      taller_azotea: language === 'es' ? 'Taller de Sabores de Azotea' : 'Azotea Herbs Cooking Workshop',
    };

    const chosenExp = expLabels[formState.experienceType] || formState.experienceType;

    // Create the message body
    const msg = language === 'es' 
      ? `¡Hola Valle Pacífico! Me gustaría solicitar una reserva cultural:
      
👤 *Nombre:* ${formState.name}
👥 *Personas:* ${formState.guests}
📅 *Fecha:* ${formState.date}
🕒 *Hora:* ${formState.time}
✨ *Experiencia:* ${chosenExp}
📝 *Notas:* ${specialNotes || 'Ninguna'}
      
_Enviado desde el sitio web oficial de Valle Pacífico_`
      : `Hello Valle Pacífico! I would like to request a cultural reservation:
      
👤 *Name:* ${formState.name}
👥 *Guests:* ${formState.guests}
📅 *Date:* ${formState.date}
🕒 *Time:* ${formState.time}
✨ *Experience:* ${chosenExp}
📝 *Notes:* ${specialNotes || 'None'}
      
_Sent from the official Valle Pacífico website_`;

    // Target restaurant number: 301 3447914 (Format for international WhatsApp: 573013447914)
    const whatsappUrl = `https://api.whatsapp.com/send?phone=573013447914&text=${encodeURIComponent(msg)}`;

    // Open WhatsApp link in new tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // Trigger local success celebration state
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      // Reset selected experience state after booking to avoid sticky values
      setSelectedExperience('');
    }, 4000);
  };

  return (
    <section 
      id="reservas"
      ref={formRef}
      className="py-24 bg-transparent text-pacifico-cream relative overflow-hidden"
    >
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/10" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-pacifico-terracotta/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Deck */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#ECC19C] font-bold">
            {language === 'es' ? 'Vive la Tradición' : 'Live the Tradition'}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">
            {t.bookingTitle}
          </h2>
          <p className="font-sans text-sm sm:text-base text-white/80 font-light leading-relaxed">
            {t.bookingSubtitle}
          </p>
        </div>

        {/* Dynamic Booking & Location grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: RESERVATION FORM PANEL (Col-span 7) */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-8 sm:p-10 rounded-2xl shadow-2xl relative overflow-hidden"
            >
              {/* Overlay success layer */}
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-30 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-[#ECC19C] mb-4 animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">
                    {language === 'es' ? '¡Reserva Redirigida!' : 'Booking Redirected!'}
                  </h3>
                  <p className="font-sans text-sm text-white/80 max-w-sm mb-6 font-light leading-relaxed">
                    {language === 'es' 
                      ? 'Hemos configurado tu message de WhatsApp con éxito y abierto la pestaña de chat con Valle Pacífico. Por favor pulsa enviar en WhatsApp para concretar.' 
                      : 'We have configured your WhatsApp text and opened the chat window with Valle Pacífico. Please press send on WhatsApp to finalize your spot.'}
                  </p>
                  <span className="font-mono text-[10px] text-[#ECC19C] uppercase tracking-wider bg-white/10 px-3 py-1.5 rounded-full">
                    {language === 'es' ? 'Gracias por elegirnos • Cali' : 'Thank you for choosing us • Cali'}
                  </span>
                </motion.div>
              )}

              {/* Real Form element */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#ECC19C] font-semibold mb-2">
                    {t.formName} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={language === 'es' ? 'Nombre completo' : 'Full name'}
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 text-white border border-white/10 focus:border-[#D97430] outline-none rounded-xl py-3.5 px-4 text-sm font-sans transition-all placeholder:text-white/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Date selection */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ECC19C] font-semibold mb-2">
                      {t.formDate} *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Calendar className="w-4 h-4 text-[#ECC19C]" />
                      </span>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formState.date}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 text-white border border-white/10 focus:border-[#D97430] outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-sans transition-all"
                      />
                    </div>
                  </div>

                  {/* Time selection */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ECC19C] font-semibold mb-2">
                      {t.formTime} *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Clock className="w-4 h-4 text-[#ECC19C]" />
                      </span>
                      <input
                        type="time"
                        name="time"
                        required
                        value={formState.time}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 text-white border border-white/10 focus:border-[#D97430] outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-sans transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Number of guests */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ECC19C] font-semibold mb-2">
                      {t.formGuests}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Users className="w-4 h-4 text-[#ECC19C]" />
                      </span>
                      <input
                        type="number"
                        name="guests"
                        min="1"
                        max="20"
                        value={formState.guests}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 text-white border border-white/10 focus:border-[#D97430] outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-sans transition-all"
                      />
                    </div>
                  </div>

                  {/* Experience picker */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#ECC19C] font-semibold mb-2">
                      {t.formExp}
                    </label>
                    <select
                      name="experienceType"
                      value={formState.experienceType}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 text-white border border-white/10 focus:border-[#D97430] outline-none rounded-xl py-3.5 px-4 text-sm font-sans transition-all appearance-none cursor-pointer"
                    >
                      <option value="general" className="bg-[#123C3D]">{t.formExpGeneral}</option>
                      <option value="cata_viche" className="bg-[#123C3D]">{t.formExpCata}</option>
                      <option value="taller_azotea" className="bg-[#123C3D]">{t.formExpTaller}</option>
                    </select>
                  </div>
                </div>

                {/* Special Notes */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#ECC19C] font-semibold mb-2">
                    {t.formNotes}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={t.formNotesPlaceholder}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full bg-white/5 text-white border border-white/10 focus:border-[#D97430] outline-none rounded-xl py-3.5 px-4 text-sm font-sans transition-all placeholder:text-white/30 resize-none"
                  />
                </div>

                {/* Send triggers CTA */}
                <button
                  type="submit"
                  className="cursor-pointer w-full inline-flex items-center justify-center gap-2 bg-pacifico-terracotta hover:bg-pacifico-terracotta-dark text-pacifico-cream font-medium tracking-wider uppercase text-sm py-4 px-8 rounded-xl shadow-lg transition-all duration-300 transform hover:translate-y-[-2px] border border-pacifico-terracotta-light/10"
                >
                  <Send className="w-4 h-4 text-pacifico-cream" />
                  {t.btnSubmitBook}
                </button>

                {/* Disclaimer details */}
                <p className="text-[11px] font-sans text-pacifico-cream/60 text-center leading-relaxed font-light mt-4 px-2">
                  {t.whatsappDisclaimer}
                </p>

              </form>
            </motion.div>
          </div>

          {/* RIGHT: LOCATION, OPERATING HOURS, LIVE IFRAME MAP (Col-span 5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* OpenStreetMap Live Interactive Iframe */}
            <div className="glass p-3 rounded-2xl shadow-xl overflow-hidden group">
              <div className="relative h-64 rounded-xl overflow-hidden border border-white/10">
                
                {/* Real Live Interactive Iframe Map pointing to San Antonio Cali */}
                <iframe
                  title="Valle Pacífico San Antonio Location Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'contrast(1.1) grayscale(0.25) invert(0.9) hue-rotate(145deg)' }}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-76.5458%2C3.4410%2C-76.5380%2C3.4470&layer=mapnik&marker=3.4442%2C-76.5419"
                  className="w-full h-full"
                />

                {/* Overlay card for navigation redirect */}
                <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md p-3.5 rounded-lg border border-white/10 shadow-lg flex items-center justify-between">
                  <div className="flex items-start gap-2 max-w-[65%]">
                    <MapPin className="w-4 h-4 text-[#ECC19C] shrink-0 mt-0.5" />
                    <span className="text-xs text-white/90 font-sans font-light leading-snug truncate">
                      Cra. 6 # 3-25, San Antonio
                    </span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Valle+Pacifico+San+Antonio+Cali"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer bg-pacifico-terracotta hover:bg-pacifico-terracotta-dark text-pacifico-cream font-mono text-[10px] uppercase font-bold tracking-wider py-1.5 px-3.5 rounded-md transition-colors shadow-sm whitespace-nowrap"
                  >
                    {language === 'es' ? 'Ir al Mapa' : 'Navigate'}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours & details card */}
            <div className="glass p-8 rounded-2xl shadow-xl">
              
              {/* Address detail */}
              <div className="flex items-start gap-3.5 mb-8 border-b border-white/10 pb-6">
                <MapPin className="w-6 h-6 text-[#ECC19C] shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#ECC19C]">
                    {t.locationTitle}
                  </h4>
                  <p className="font-sans text-sm text-white/80 font-light mt-1.5 leading-relaxed">
                    {t.address}
                  </p>
                </div>
              </div>

              {/* Hours panel */}
              <div>
                <h4 className="font-serif font-bold text-base text-[#ECC19C] mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#ECC19C]" />
                  {t.hoursTitle}
                </h4>

                <div className="space-y-3.5">
                  <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                    <span className="text-white/90 font-light">{t.hoursDays}</span>
                    <span className="font-mono text-xs font-semibold text-[#ECC19C]">{t.hoursDaysTime}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                    <span className="text-white/90 font-light">{t.hoursSun}</span>
                    <span className="font-mono text-xs font-semibold text-[#ECC19C]">{t.hoursSunTime}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/60 font-light italic">{t.hoursMon}</span>
                    <span className="font-mono text-xs text-pacifico-terracotta font-semibold uppercase tracking-wider">{t.hoursMonTime}</span>
                  </div>
                </div>
              </div>

              {/* Crops and harvest detail note */}
              <div className="mt-8 bg-[#D97430]/10 rounded-xl p-4.5 border border-[#D97430]/20">
                <p className="font-sans text-xs text-[#ECC19C] leading-relaxed font-light">
                  {language === 'es' 
                    ? '🌿 Cultivamos lo que servimos. Cada lunes cerramos para cuidar las plantas de nuestra azotea colonial (poleo, albahaca morada, cilantro cimarrón) y asegurar la frescura de tu próxima experiencia.' 
                    : '🌿 We harvest what we serve. Every Monday we are closed to harvest and cultivate our colonial roof-garden plants (poleo, purple basil, long coriander) ensuring maximum freshness for your next experience.'}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
