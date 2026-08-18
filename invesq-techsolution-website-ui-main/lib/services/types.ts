// Type definitions for the Services page
// Prepared for future Laravel API integration

export interface ServicesHeroContent {
  label: string;
  headlinePrefix: string;
  /** Highlighted words cycled in the hero headline */
  rotatingWords: string[];
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  image: string;
  imageAlt: string;
}

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  cta: { text: string; href: string };
}

export interface ServicesCatalogContent {
  label: string;
  headline: string;
  /** Template for the badge shown over the active service image, e.g. "Service {current} of {total}" */
  badgeTemplate: string;
  services: ServiceDetail[];
}

export interface ServicesGuidanceContent {
  label: string;
  headline: string;
  description: string;
  cta: { text: string; href: string };
}

export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  metric: string;
  description: string;
  cta: { text: string; href: string };
}

export interface ServicesCaseStudiesContent {
  caseStudies: CaseStudy[];
}

export interface ServicesFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServicesFaqContent {
  label: string;
  headline: string;
  items: ServicesFaqItem[];
}

export interface CtaAvatar {
  id: string;
  image: string;
  alt: string;
  /** Percentage offsets within the CTA panel */
  top: string;
  left: string;
  /** Rendered size in pixels */
  size: number;
  /** Hidden on small screens when true, keeping mobile layout clean */
  desktopOnly?: boolean;
}

export interface ServicesCtaContent {
  headline: string;
  description: string;
  cta: { text: string; href: string };
  avatars: CtaAvatar[];
}

export interface ServicesPageContent {
  hero: ServicesHeroContent;
  catalog: ServicesCatalogContent;
  guidance: ServicesGuidanceContent;
  caseStudies: ServicesCaseStudiesContent;
  faq: ServicesFaqContent;
  cta: ServicesCtaContent;
}
