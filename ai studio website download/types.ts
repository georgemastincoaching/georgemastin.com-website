export interface Testimonial {
  id: number;
  videoUrl?: string; // Placeholder for video thumbnail or source
  text?: string;
  author: string;
  type: 'video' | 'text';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PriceModel {
  title: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export enum Page {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  HOW_IT_WORKS = 'HOW_IT_WORKS',
  PRICES = 'PRICES',
  TESTIMONIALS = 'TESTIMONIALS',
  RESOURCES = 'RESOURCES'
}