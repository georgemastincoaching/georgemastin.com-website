import { FaqItem, PriceModel, Testimonial } from './types';

export const SOCIAL_PROOF_LOGOS = [
  "BACP Member",
  "NHS Coach",
  "Counselling and Psychotherapy (First Class BA)",
  "Yoga 200hr"
];

export const FAQS: FaqItem[] = [
  {
    question: "How does the consultation work?",
    answer: "Our initial consultation is a chance for us to meet via video call, discuss your needs, and see if we are a good fit. It's a no-pressure environment where you can ask any questions you have."
  },
  {
    question: "What is the difference between coaching and therapy?",
    answer: "Therapy often focuses on healing past wounds and managing mental health conditions, while coaching is typically more future-oriented, focusing on achieving specific goals. My practice blends both approaches."
  },
  {
    question: "Do you offer in-person sessions?",
    answer: "I am an exclusively online practice. This allows for greater flexibility and comfort, letting you access therapy from your own safe space without the need for travel."
  },
  {
    question: "What is your cancellation policy?",
    answer: "For PAYG, I require 48 hours notice. For subscription models, your subscription is cancelled and you are refunded the remaining sessions if you miss 2 sessions without explanation."
  }
];

export const PRICING_MODELS: PriceModel[] = [
  {
    title: "PAYG",
    price: "Standard Rates",
    features: [
      "Book 2 weeks in advance",
      "Flexible scheduling",
      "No long-term commitment",
      "Pay per session"
    ]
  },
  {
    title: "Subscription",
    price: "Timetabling Priority",
    features: [
      "Weekly, Bi-weekly, or Monthly options",
      "Book 3 months in advance",
      "Priority timetabling",
      "Consistent slot guarantee",
      "Ideal for long-term growth"
    ]
  }
];

export const TEXT_TESTIMONIALS: Testimonial[] = [
  { id: 1, text: "George helped me navigate a really difficult transition in my life. His calm presence is grounding.", author: "Anonymous Client", type: 'text' },
  { id: 2, text: "The blend of coaching and therapy was exactly what I needed to get unstuck.", author: "Sarah M.", type: 'text' },
  { id: 3, text: "I felt truly heard for the first time in years. Highly recommended.", author: "James P.", type: 'text' }
];

// Placeholder images for videos
export const VIDEO_PLACEHOLDER = "https://picsum.photos/seed/video/800/450";
export const PORTRAIT_VIDEO_PLACEHOLDER = "https://picsum.photos/seed/portrait/300/500";
export const THERAPIST_IMAGE = "https://picsum.photos/seed/george/600/600";