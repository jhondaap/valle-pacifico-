export type Language = 'es' | 'en';

export type MenuCategory = 'entradas' | 'platos_fuertes' | 'bebidas';

export interface MenuItem {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number; // in COP, e.g. 24000
  category: MenuCategory;
  isPopular?: boolean;
  isAncestral?: boolean;
  image?: string;
  badge?: string;
  badgeEn?: string;
}

export interface Experience {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  duration: string;
  durationEn: string;
  price: number; // in COP
  priceUSD: number; // in USD
  image: string;
  highlights: string[];
  highlightsEn: string[];
  buttonText: string;
  buttonTextEn: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  text: string;
  textEn: string;
  avatar: string;
}

export interface ReservationFormState {
  name: string;
  guests: number;
  date: string;
  time: string;
  experienceType: string;
  phone: string;
}
