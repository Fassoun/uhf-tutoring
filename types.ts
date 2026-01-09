
export interface ServiceCardProps {
  title: string;
  tag: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  subtitle: string;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  tag: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
