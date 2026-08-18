// Type definitions for InvesQ Website
// Prepared for future Laravel API integration

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string }[];
}

export interface LogoBrand {
  name: string;
  image: string;
  alt: string;
}

export interface StatisticCard {
  value: string;
  description: string;
  icon?: string;
}

export interface HeroContent {
  label: string;
  headline: string;
  subheadline: string;
  description: string;
}

export interface SolutionSection {
  label: string;
  headline: string;
  description: string;
  statistics: StatisticCard[];
  image?: string;
}

export interface Product {
  id: string;
  title: string;
  /** Words in the title to highlight with accent blue */
  highlightWords?: string[];
  description: string;
  image: string;
  imageAlt: string;
  cta: {
    text: string;
    href: string;
  };
  theme: 'light' | 'dark' | 'cyan';
  layout: 'vertical' | 'horizontal';
}

export interface ProductsSection {
  label: string;
  headline: string;
  description: string;
  products: Product[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: 'handshake' | 'clipboard' | 'chart' | 'number';
}

export interface HowWeWorkContent {
  label: string;
  headline: string;
  headlineMuted: string;
  description: string;
  backgroundImage: string;
  processImage: string;
  processImageAlt: string;
  steps: ProcessStep[];
}

export type ServiceIllustration = 'radar' | 'grid' | 'ring' | 'arcs';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  illustration: ServiceIllustration;
}

export interface ServicesContent {
  label: string;
  headline: string;
  description: string;
  services: ServiceItem[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface TestimonialsContent {
  label: string;
  headline: string;
  description: string;
  testimonials: Testimonial[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqContent {
  label: string;
  headline: string;
  items: FaqItem[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface BlogContent {
  label: string;
  headline: string;
  viewAllHref: string;
  posts: BlogPost[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterContent {
  marqueeText: string;
  brandName: string;
  brandSuffix: string;
  tagline: string;
  description: string;
  navigation: FooterLink[];
  email: string;
  phone: string;
  locations: string;
  copyright: string;
  legal: FooterLink[];
  social: { label: string; href: string; short: string }[];
}

export interface IndustryBadge {
  id: string;
  label: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export interface IndustriesContent {
  label: string;
  chartImage: string;
  badges: IndustryBadge[];
}

// API Response interfaces (for future Laravel backend)
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PageContent {
  hero: HeroContent;
  solutions: SolutionSection;
  brands: LogoBrand[];
}
