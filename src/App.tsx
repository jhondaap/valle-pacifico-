/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Language } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Experiences from './components/Experiences';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('es');
  const [selectedExperience, setSelectedExperience] = useState<string>('');

  const handleBookClickNav = () => {
    setSelectedExperience('general');
  };

  return (
    <div className="min-h-screen bg-pacifico-teal selection:bg-pacifico-terracotta selection:text-pacifico-cream text-white font-sans overflow-x-hidden antialiased relative">
      {/* Decorative Blur Ambient Lights for Frosted Glass Theme */}
      <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-pacifico-terracotta/15 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[35%] left-[-15%] w-[600px] h-[600px] rounded-full bg-pacifico-arena/10 blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute top-[65%] right-[-10%] w-[550px] h-[550px] rounded-full bg-pacifico-terracotta/10 blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[5%] left-[-10%] w-[500px] h-[500px] rounded-full bg-pacifico-arena/15 blur-[120px] pointer-events-none z-0"></div>

      {/* Fixed Navigation bar */}
      <Navbar 
        language={language} 
        setLanguage={setLanguage} 
        onBookClick={handleBookClickNav} 
      />

      {/* Hero Intro section */}
      <Hero language={language} />

      {/* Origin & Historical roots */}
      <History language={language} />

      {/* Immersive Experiential Bookings */}
      <Experiences 
        language={language} 
        onSelectExperience={setSelectedExperience} 
      />

      {/* Digital categorized Menu */}
      <Menu language={language} />

      {/* Testimonials Bento & Quote */}
      <Testimonials language={language} />

      {/* Contact, Interactive map and WhatsApp booking forms */}
      <BookingSection 
        language={language} 
        selectedExperience={selectedExperience} 
        setSelectedExperience={setSelectedExperience} 
      />

      {/* Footer details & copyright */}
      <Footer language={language} />
    </div>
  );
}
