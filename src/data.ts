import { MenuItem, Experience, Review } from './types';
import chefHistoryImg from './assets/images/chef_history_valle_1784226550418.jpg';
import vicheExperienceImg from './assets/images/viche_experience_1784226561358.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // ENTRADAS
  {
    id: 'bala_marinera',
    name: 'Balas Marineras',
    nameEn: 'Marineras Plantain Balls',
    description: 'Crujientes bolitas de plátano verde rellenas de mariscos seleccionados en reducción de coco y hierbas de azotea.',
    descriptionEn: 'Crispy green plantain balls stuffed with premium seafood slow-cooked in coconut reduction and azotea herbs.',
    price: 24000,
    category: 'entradas',
    isPopular: true,
    badge: 'Insignia',
    badgeEn: 'Signature'
  },
  {
    id: 'envuelto_tollo',
    name: 'Envuelticos de Tollo',
    nameEn: 'Tollo Shark Envuelticos',
    description: 'Pescado desmechado guisado en hierbas ancestrales y envuelto al vapor en hoja de bijao, una tradición centenaria.',
    descriptionEn: 'Traditional shredded fish stewed in ancestral herbs and steamed in a bijao leaf wrap, a century-old recipe.',
    price: 22000,
    category: 'entradas',
    isAncestral: true,
    badge: 'Ancestral',
    badgeEn: 'Ancestral'
  },
  {
    id: 'ceviche_pacifico',
    name: 'Ceviche Pacífico Tropical',
    nameEn: 'Tropical Pacific Ceviche',
    description: 'Camarones frescos marinados en zumo de limón, cebolla morada, cilantro cimarrón y toques dulces de lulo y mango.',
    descriptionEn: 'Fresh shrimp marinated in lime juice, red onion, long coriander, infused with a tropical lulo and mango syrup.',
    price: 26000,
    category: 'entradas',
    isPopular: false
  },

  // PLATOS FUERTES
  {
    id: 'atollado_mariscos',
    name: 'Atollado de Mariscos ancestral',
    nameEn: 'Ancestral Seafood Atollado',
    description: 'Arroz cremoso de mariscos (camarón, calamar, almeja y pesca del día) preparado en leche de coco pura y hierbas de la azotea.',
    descriptionEn: 'Creamy seafood rice (shrimp, squid, clams, and fresh catch of the day) simmered in pure coconut milk and fresh backyard herbs.',
    price: 48000,
    category: 'platos_fuertes',
    isPopular: true,
    badge: 'Más Vendido',
    badgeEn: 'Best Seller'
  },
  {
    id: 'encocado_pescado',
    name: 'Encocado de Pesca Artesanal',
    nameEn: 'Artisanal Fish Encocado',
    description: 'Filete de pesca del día cocinado lentamente en una salsa untuosa de coco, poleo, albahaca morada y cilantro cimarrón.',
    descriptionEn: 'Fresh catch-of-the-day fillet simmered in a luscious sauce of coconut cream, poleo mint, purple basil, and long coriander.',
    price: 44000,
    category: 'platos_fuertes',
    isAncestral: true
  },
  {
    id: 'pescado_chontaduro',
    name: 'Pescado en Salsa de Chontaduro',
    nameEn: 'Fish in Peach-Palm Salsa',
    description: 'Filete de pescado a la plancha bañado en una exótica y cremosa salsa de chontaduro (fruto insignia del Valle) y un toque de viche.',
    descriptionEn: 'Grilled fish fillet smothered in an exotic and creamy sauce of chontaduro (regional peach-palm fruit) with a splash of viche.',
    price: 46000,
    category: 'platos_fuertes',
    isPopular: true,
    badge: 'Exótico',
    badgeEn: 'Exotic'
  },

  // BEBIDAS
  {
    id: 'viche_puro',
    name: 'Viche Puro Tradicional',
    nameEn: 'Pure Traditional Viche',
    description: 'Destilado artesanal de caña cortada a mano, elaborado por maestras destiladoras. Bebida sagrada y medicinal del Pacífico.',
    descriptionEn: 'Artisanal distillate of hand-cut sugarcane, crafted by master female distillers. Sacred and medicinal drink of the Pacific.',
    price: 12000,
    category: 'bebidas',
    isAncestral: true,
    badge: 'Espíritu',
    badgeEn: 'Spirit'
  },
  {
    id: 'tomaseca',
    name: 'Tomaseca Curada',
    nameEn: 'Cured Tomaseca',
    description: 'Viche curado y añejado con hierbas dulces, canela y clavos. Tradicionalmente consumido para dar calor y bienestar.',
    descriptionEn: 'Viche cured and aged with sweet herbs, cinnamon, and cloves. Traditionally used to provide warmth and healing.',
    price: 14000,
    category: 'bebidas',
    isAncestral: true
  },
  {
    id: 'arrechon',
    name: 'El Arrechón Ancestral',
    nameEn: 'The Ancestral Arrechón',
    description: 'Bebida cremosa y estimulante a base de viche, leche condensada, miel de abejas, clavo, nuez moscada y el secreto de la casa.',
    descriptionEn: 'Creamy and stimulating drink made with viche, condensed milk, honey, cloves, nutmeg, and our house secret formula.',
    price: 15000,
    category: 'bebidas',
    isPopular: true,
    badge: 'Afrodisíaco',
    badgeEn: 'Aphrodisiac'
  },
  {
    id: 'viche_sour',
    name: 'Viche Sour de Azotea',
    nameEn: 'Azotea Viche Sour',
    description: 'Coctelería de autor: Viche puro con infusión de poleo, jarabe de lulo, limón mandarino y clara de huevo pasteurizada.',
    descriptionEn: 'Signature cocktail: Pure viche infused with poleo mint, local lulo syrup, mandarin lime, and pasteurized egg white.',
    price: 24000,
    category: 'bebidas',
    isPopular: true
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'cata_viche',
    title: 'Catas de Viche Tradicional',
    titleEn: 'Traditional Viche Tastings',
    description: 'Un viaje sagrado por la historia, mística y destilación de la bebida ancestral del Pacífico colombiano. Degusta curados tradicionales.',
    descriptionEn: 'A sacred journey through the history, mystique, and distillation of the Colombian Pacific\'s ancestral drink. Taste traditional cured infusions.',
    duration: '1.5 Horas',
    durationEn: '1.5 Hours',
    price: 65000,
    priceUSD: 18,
    image: vicheExperienceImg,
    highlights: [
      'Degustación de 4 variedades: Viche Puro, Tomaseca, Arrechón y Curao.',
      'Acompañamiento por una maestra vichería certificada.',
      'Historia cultural del viche como patrimonio nacional colombiano.',
      'Maridaje con bocados tradicionales de plátano.'
    ],
    highlightsEn: [
      'Tasting of 4 traditional varieties: Pure Viche, Tomaseca, Arrechón, and Curao.',
      'Guided by a certified master female viche keeper.',
      'Cultural history of Viche as Colombian national heritage.',
      'Paired with traditional green plantain bites.'
    ],
    buttonText: 'Reservar Cata',
    buttonTextEn: 'Book Tasting'
  },
  {
    id: 'taller_azotea',
    title: 'Taller de Sabores de Azotea',
    titleEn: 'Azotea Flavor Workshop',
    description: 'Aprende los secretos culinarios del Pacífico usando plantas sagradas sembradas en azotea como el poleo, albahaca y cilantro cimarrón.',
    descriptionEn: 'Learn the secret culinary notes of the Pacific using sacred roof-garden plants (azoteas) like poleo, purple basil, and long coriander.',
    duration: '2.5 Horas',
    durationEn: '2.5 Hours',
    price: 85000,
    priceUSD: 24,
    image: chefHistoryImg,
    highlights: [
      'Cosecha y reconocimiento de hierbas de azotea en nuestra casa colonial.',
      'Preparación en vivo de un sofrito "refrito" tradicional del Pacífico.',
      'Cocinarás tu propio encocado o arroz atollado con tutoría de cocineras.',
      'Certificado de participación y recetario digital bilingüe.'
    ],
    highlightsEn: [
      'Identify and harvest azotea herbs in our colonial courtyard.',
      'Live preparation of a traditional Pacific "refrito" sofrito base.',
      'Cook your own encocado or atollado rice with local cooks guidance.',
      'Certificate of participation and digital bilingual recipe booklet.'
    ],
    buttonText: 'Reservar Taller',
    buttonTextEn: 'Book Workshop'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev_1',
    author: 'Andrés Felipe Gómez',
    location: 'Bogotá, Colombia',
    rating: 5,
    text: 'Qué delicia de restaurante; la comida es espectacular y muy bien servida. Nos atendió una chica súper simpática que estuvo muy atenta a lo que necesitábamos. El que visite Cali debe ir a Valle Pacífico para que realmente conozca y viva la gastronomía del Pacífico colombiano.',
    textEn: 'What an absolute delight of a restaurant; the food is spectacular and beautifully served. We were served by a super friendly girl who was very attentive. Anyone visiting Cali must go to Valle Pacífico to truly experience and live the gastronomy of the Colombian Pacific.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'rev_2',
    author: 'Sarah Jenkins',
    location: 'Austin, Texas',
    rating: 5,
    text: 'Una de las mejores experiencias culturales en Colombia. La cata de Viche es imperdible y el encocado de pescado con hierbas de azotea frescas voló mi cabeza. El ambiente colonial en San Antonio es mágico, lleno de música tradicional y hospitalidad maravillosa.',
    textEn: 'One of the best cultural experiences in Colombia. The Viche tasting is a must, and the fish encocado with fresh roof-garden herbs blew my mind. The colonial courtyard in San Antonio is magical, full of traditional music and marvelous hospitality.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'rev_3',
    author: 'Yolanda Caicedo',
    location: 'Cali, Colombia',
    rating: 5,
    text: 'Orgullo de nuestra región. Se siente el respeto por la tradición, las parteras y las sabedoras del mar. El pescado en salsa de chontaduro y las balas marineras son una obra de arte. Un oasis cultural en San Antonio que merece toda la admiración.',
    textEn: 'A pride of our region. You feel the absolute respect for tradition, midwifes, and coastal wise women. The fish in chontaduro sauce and the plantain balas are works of art. A cultural oasis in San Antonio that deserves all admiration.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const TRANSLATIONS = {
  es: {
    navOrigen: 'Origen',
    navExperiencias: 'Experiencias',
    navMenu: 'El Menú',
    navReservar: 'Reservas',
    navContact: 'Contacto',
    btnBookNav: 'Reservar Experiencia',
    
    heroTitle: 'Cocinamos con alma y raíz.',
    heroSubtitle: 'Un viaje de sabores, saberes ancestrales y tradición en el corazón de San Antonio, Cali.',
    btnHeroExp: 'Explorar Experiencias',
    btnHeroMenu: 'Ver el Menú',
    
    heritageTag: 'Ruta Afroturística Oficial',
    heritageTitle: 'Nuestra Historia',
    heritageSubtitle: 'La Salvaguarda de los Saberes Ancestrales',
    heritageP1: 'Fundado en 2014 bajo la visión de la chef y salvaguarda Melissa Marinez, Valle Pacífico nació no solo como un restaurante, sino como un pilar activo de conservación cultural y gastronómica en el histórico barrio colonial de San Antonio en Cali.',
    heritageP2: 'Formamos parte de la Ruta Afroturística de la Secretaría de Turismo, honrando las tradiciones de las parteras, pescadores artesanales del océano Pacífico y las platoneras que traen los frutos del mar y del río. Nuestra cocina respira el aroma de la azotea tradicional colombiana: un huerto elevado que resguarda el poleo, la albahaca morada y el cilantro cimarrón.',
    heritageP3: 'Cada sorbo de nuestro viche artesanal y cada bocado de nuestros platos es un tributo a las comunidades afrodescendientes que han custodiado estos saberes por generaciones.',
    
    expTitle: 'Experiencias en Vivo',
    expSubtitle: 'El Diferencial Cultural de Valle Pacífico',
    expDesc: 'Como guardianes de la herencia del Pacífico, ofrecemos talleres interactivos diseñados para conectar el cuerpo, la música, los aromas de la azotea y el misticismo del viche con visitantes locales e internacionales.',
    badgeDuration: 'Duración',
    badgeInlcudes: 'Incluye',
    btnBookSpot: 'Reservar Cupo',

    menuTitle: 'Sabor a Mar y Río',
    menuSubtitle: 'Nuestra Carta Digital Ilustrada',
    menuDesc: 'Una selección curada que rinde tributo a las cocinas tradicionales de leña, el coco fresco y la pesca artesanal de nuestro litoral.',
    catAll: 'Todo el Menú',
    catEntradas: 'Entradas',
    catPlatos: 'Platos Fuertes',
    catBebidas: 'Ancestrales y Bebidas',
    priceCOP: 'COP',
    approxUSD: 'aprox. USD',
    ancestralLabel: 'Receta Ancestral',
    popularLabel: 'Favorito',

    reviewTitle: 'La Experiencia en Valle Pacífico',
    reviewSubtitle: 'Lo que dicen quienes nos visitan',

    bookingTitle: 'Planifica Tu Viaje Cultural',
    bookingSubtitle: 'Reserva una mesa o asegura tu cupo en nuestras experiencias',
    formName: 'Tu Nombre',
    formGuests: 'Número de Personas',
    formDate: 'Fecha de la Visita',
    formTime: 'Hora',
    formExp: 'Experiencia o Tipo de Reserva',
    formExpGeneral: 'Mesa para Cenar / Almorzar',
    formExpCata: 'Cata de Viche Tradicional',
    formExpTaller: 'Taller de Sabores de Azotea',
    formNotes: 'Notas o Petición Especial',
    formNotesPlaceholder: 'Por ejemplo: alergias, celebraciones, etc.',
    btnSubmitBook: 'Reservar vía WhatsApp',
    whatsappDisclaimer: 'Al enviar, se abrirá un mensaje de chat preconfigurado directamente con nuestra anfitriona en WhatsApp.',
    
    locationTitle: 'Ubicación y Horarios',
    address: 'Cra. 6 # 3-25, Barrio San Antonio, Cali, Colombia',
    btnGoogleMaps: 'Ver en Google Maps',
    hoursTitle: 'Horarios de Atención',
    hoursDays: 'Martes a Sábado',
    hoursDaysTime: '12:00 PM - 10:00 PM',
    hoursSun: 'Domingos y Festivos',
    hoursSunTime: '12:00 PM - 5:00 PM',
    hoursMon: 'Lunes',
    hoursMonTime: 'Cerrado por cultivo y descanso',
    
    footerTag: 'Valle Pacífico Cali — Cocina de Origen y Salvaguarda Cultural.',
    footerCopy: '© 2026 Valle Pacífico. Todos los derechos reservados. San Antonio, Cali.'
  },
  en: {
    navOrigen: 'Origin',
    navExperiencias: 'Experiences',
    navMenu: 'Our Menu',
    navReservar: 'Reservations',
    navContact: 'Contact',
    btnBookNav: 'Book Experience',
    
    heroTitle: 'We cook with soul and root.',
    heroSubtitle: 'A journey of flavors, ancestral knowledge, and tradition in the heart of San Antonio, Cali.',
    btnHeroExp: 'Explore Experiences',
    btnHeroMenu: 'View Menu',
    
    heritageTag: 'Official Afro-Tourism Route',
    heritageTitle: 'Our Story',
    heritageSubtitle: 'Safeguarding Ancestral Knowledge',
    heritageP1: 'Founded in 2014 under the vision of chef and cultural advocate Melissa Marinez, Valle Pacífico was born not just as a restaurant, but as an active pillar of cultural and gastronomic conservation in the historic colonial neighborhood of San Antonio in Cali.',
    heritageP2: 'We are an official part of the Afro-Tourism Route designated by the Tourism Secretariat, honoring the traditions of ancestral midwifes, artisanal Pacific Ocean fishers, and the platoneras (women fishmongers) who bring the bounty of sea and river. Our kitchen breathes the aroma of the traditional Colombian azotea: an elevated wooden roof-garden that preserves medicinal poleo, purple basil, and long coriander.',
    heritageP3: 'Every sip of our handcrafted viche and every bite of our dishes is a tribute to the Afro-Colombian communities who have guarded this sacred knowledge for generations.',
    
    expTitle: 'Live Experiences',
    expSubtitle: 'The Cultural Edge of Valle Pacífico',
    expDesc: 'As guardians of Pacific heritage, we offer immersive, interactive workshops designed to connect the body, the music, the aromas of the azotea, and the mysticism of viche with local and international travelers.',
    badgeDuration: 'Duration',
    badgeInlcudes: 'Includes',
    btnBookSpot: 'Book Spot',

    menuTitle: 'Flavors of Sea & River',
    menuSubtitle: 'Our Illustrated Digital Menu',
    menuDesc: 'A curated selection paying tribute to traditional firewood cookery, fresh hand-pressed coconut milk, and artisanal coastal fishing.',
    catAll: 'Full Menu',
    catEntradas: 'Entrées',
    catPlatos: 'Main Dishes',
    catBebidas: 'Ancestral & Drinks',
    priceCOP: 'COP',
    approxUSD: 'approx. USD',
    ancestralLabel: 'Ancestral Recipe',
    popularLabel: 'Popular',

    reviewTitle: 'The Valle Pacífico Experience',
    reviewSubtitle: 'What our guests say',

    bookingTitle: 'Plan Your Cultural Trip',
    bookingSubtitle: 'Reserve a table or secure your spot for our immersive experiences',
    formName: 'Your Name',
    formGuests: 'Number of Guests',
    formDate: 'Date of Visit',
    formTime: 'Time',
    formExp: 'Experience or Booking Type',
    formExpGeneral: 'Table Reservation (Lunch / Dinner)',
    formExpCata: 'Traditional Viche Tasting Flight',
    formExpTaller: 'Azotea Herbs & Cooking Workshop',
    formNotes: 'Special Notes or Requests',
    formNotesPlaceholder: 'e.g., food allergies, birthdays, celebrations, etc.',
    btnSubmitBook: 'Book via WhatsApp',
    whatsappDisclaimer: 'Upon sending, a pre-formatted chat message will open directly with our reservation host on WhatsApp.',
    
    locationTitle: 'Location & Hours',
    address: 'Cra. 6 # 3-25, San Antonio Neighborhood, Cali, Colombia',
    btnGoogleMaps: 'Open in Google Maps',
    hoursTitle: 'Opening Hours',
    hoursDays: 'Tuesday to Saturday',
    hoursDaysTime: '12:00 PM - 10:00 PM',
    hoursSun: 'Sundays & Holidays',
    hoursSunTime: '12:00 PM - 5:00 PM',
    hoursMon: 'Mondays',
    hoursMonTime: 'Closed for harvest and rest',
    
    footerTag: 'Valle Pacífico Cali — Heritage Cuisine & Cultural Safeguard.',
    footerCopy: '© 2026 Valle Pacífico. All rights reserved. San Antonio, Cali.'
  }
};
