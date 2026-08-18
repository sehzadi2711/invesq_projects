// Type definitions for the About Us page
// Prepared for future Laravel API integration

export interface AboutHeroContent {
  label: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface AboutIdeaContent {
  label: string;
  statement: string;
  description: string;
  statistics: {
    value: string;
    description: string;
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
}

export interface AboutTeamContent {
  label: string;
  headline: string;
  members: TeamMember[];
}

export type DifferenceIcon = 'person' | 'shield' | 'globe' | 'layers';

export interface DifferenceFeature {
  id: string;
  text: string;
  icon: DifferenceIcon;
}

export interface AboutProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AboutDifferenceContent {
  label: string;
  headline: string;
  description: string;
  features: DifferenceFeature[];
  steps: AboutProcessStep[];
}

export interface AboutPrinciplesContent {
  label: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  principles: string[];
}

export interface AboutSocialLink {
  label: string;
  href: string;
  network: 'facebook' | 'linkedin' | 'twitter' | 'instagram';
}

export interface AboutContactContent {
  label: string;
  headline: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  officeLabel: string;
  office: string;
  followLabel: string;
  social: AboutSocialLink[];
  mapImage: string;
  mapImageAlt: string;
}

export interface AboutPageContent {
  hero: AboutHeroContent;
  idea: AboutIdeaContent;
  team: AboutTeamContent;
  difference: AboutDifferenceContent;
  principles: AboutPrinciplesContent;
  contact: AboutContactContent;
}
