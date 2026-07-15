export type Lang = "mr" | "en";

export interface Bilingual {
  mr: string;
  en: string;
}

export interface Category {
  id: string;
  name: Bilingual;
  image: string;
  icon?: string;
}

export interface Product {
  id: string;
  name: Bilingual;
  categoryId: string;
  image: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: Bilingual;
  quote: Bilingual;
  rating: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: Bilingual;
}

export interface FAQItem {
  id: string;
  question: Bilingual;
  answer: Bilingual;
}
