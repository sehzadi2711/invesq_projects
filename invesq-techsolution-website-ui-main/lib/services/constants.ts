import {
  ServicesHeroContent,
  ServicesCatalogContent,
  ServicesGuidanceContent,
  ServicesCaseStudiesContent,
  ServicesFaqContent,
  ServicesCtaContent,
  ServicesPageContent,
} from './types';

export const SERVICES_HERO: ServicesHeroContent = {
  label: 'POWERING THE FUTURE OF BUSINESS',
  headlinePrefix: 'Solutions Built For :',
  rotatingWords: ['Growth', 'Scale', 'Clarity', 'Impact'],
  description:
    'InvesQ Tech Solutions offers seven core services: SaaS development, web and mobile app development, AI and business automation, graphic design, digital marketing, and IT consulting. A website, a brand refresh, and the marketing that promotes it never end up out of sync.',
  primaryCta: { text: 'Book a Consultation', href: '/contact' },
  secondaryCta: { text: 'Talk to Us About Your Project', href: '/contact' },
  image: '/assets/images/services/hero.png',
  imageAlt: 'InvesQ consultant working with a client',
};

export const SERVICES_CATALOG: ServicesCatalogContent = {
  label: 'WHY ONE PARTNER INSTEAD OF FIVE',
  headline:
    'InvesQ connects separate teams for cohesive software, branding, and marketing.',
  badgeTemplate: 'Service {current} of {total}',
  services: [
    {
      id: 'saas-development',
      number: '01',
      title: 'SaaS Development',
      description:
        'InvesQ builds SaaS products from initial discovery through to a live, scalable platform. This includes MVP development for startups validating an idea, and ongoing product engineering for SaaS businesses that already have paying customers.',
      features: [
        'Product discovery & technical scoping',
        'MVP development for new products',
        'Multi-tenant architecture for scale',
        'Ongoing feature engineering & support',
      ],
      image: '/assets/images/services/saas-development.webp',
      imageAlt: 'SaaS development',
      cta: { text: 'Explore SAAS Development', href: '/contact' },
    },
    {
      id: 'web-app-development',
      number: '02',
      title: 'Web App Development',
      description:
        'We design and build web applications that hold up under real usage — fast, secure, and straightforward to maintain as your business changes.',
      features: [
        'Custom web platforms & portals',
        'API design & third-party integration',
        'Performance & security hardening',
        'Long-term maintenance & support',
      ],
      image: '/assets/images/services/web-app-development.webp',
      imageAlt: 'Web app development',
      cta: { text: 'Explore Web App Development', href: '/contact' },
    },
    {
      id: 'mobile-app-development',
      number: '03',
      title: 'Mobile App Development',
      description:
        'Native and cross-platform mobile apps built around how people actually use their phones, with release and analytics handled end to end.',
      features: [
        'iOS & Android delivery',
        'Cross-platform React Native builds',
        'App Store & Play Store release',
        'Analytics, crash reporting & updates',
      ],
      image: '/assets/images/services/mobile-app-development.png',
      imageAlt: 'Mobile app development',
      cta: { text: 'Explore Mobile App Development', href: '/contact' },
    },
    {
      id: 'ai-business-automation',
      number: '04',
      title: 'AI & Business Automation',
      description:
        'We automate the repetitive work slowing your team down, with human oversight built in so automation reduces risk instead of creating a black box.',
      features: [
        'Workflow & document automation',
        'AI assistants over internal knowledge',
        'Human-in-the-loop review steps',
        'Measurable time & cost savings',
      ],
      image: '/assets/images/services/ai-business-automation.webp',
      imageAlt: 'AI and business automation',
      cta: { text: 'Explore AI & Automation', href: '/contact' },
    },
    {
      id: 'graphics-design',
      number: '05',
      title: 'Graphics Design',
      description:
        'Brand and product design that stays consistent everywhere your business shows up — from identity systems to the interfaces people use daily.',
      features: [
        'Brand identity & visual systems',
        'UI/UX design for web & mobile',
        'Marketing & campaign creative',
        'Design systems teams can reuse',
      ],
      image: '/assets/images/services/graphics-design.jpg',
      imageAlt: 'Graphics design',
      cta: { text: 'Explore Graphics Design', href: '/contact' },
    },
    {
      id: 'digital-marketing',
      number: '06',
      title: 'Digital Marketing',
      description:
        'Search, paid, and lifecycle marketing run as one pipeline, so demand generation connects directly to the product and brand we help you build.',
      features: [
        'Technical & content SEO',
        'Google Ads & paid social',
        'Lead nurturing & automation',
        'Reporting tied to revenue',
      ],
      image: '/assets/images/services/digital-marketing.jpg',
      imageAlt: 'Digital marketing',
      cta: { text: 'Explore Digital Marketing', href: '/contact' },
    },
    {
      id: 'it-consulting',
      number: '07',
      title: 'IT Consulting & Digital Transformation',
      description:
        'When the problem is not yet clear, we start here — auditing systems, mapping priorities, and giving you a practical roadmap before anything gets built.',
      features: [
        'Systems & architecture audits',
        'Technology roadmap planning',
        'Cloud & infrastructure strategy',
        'Vendor and tooling guidance',
      ],
      image: '/assets/images/services/it-consulting.webp',
      imageAlt: 'IT consulting and digital transformation',
      cta: { text: 'Explore IT Consulting', href: '/contact' },
    },
  ],
};

export const SERVICES_GUIDANCE: ServicesGuidanceContent = {
  label: 'SEE IT IN PRACTICE',
  headline: 'Not sure which service you need?',
  description:
    'We help you determine the starting point. Start with IT Consulting & Digital Transformation if the problem is not yet clear. Start with SaaS, web, or mobile development if there is a specific product to build. Start with Graphic Design if the brand does not match the business. Start with Digital Marketing when your product or brand is established but needs stronger visibility and consistent growth.',
  cta: { text: 'Talk To A Consultant', href: '/contact' },
};

export const SERVICES_CASE_STUDIES: ServicesCaseStudiesContent = {
  caseStudies: [
    {
      id: 'multi-tenant-saas',
      category: 'SaaS Development',
      title: 'Enterprise Multi-Tenant SaaS Platform',
      metric: '+340% User Growth & 99.99% Uptime',
      description:
        'Engineered a scalable multi-tenant platform from initial product discovery to high-volume production release.',
      cta: { text: 'Read Case Study', href: '/contact' },
    },
    {
      id: 'workflow-automation',
      category: 'AI & Business Automation',
      title: 'Governed Workflow & Search Automation',
      metric: '85% Reduction in Processing Time',
      description:
        'Implemented human-supervised AI workflow automation for document verification and internal search across 5,000+ files.',
      cta: { text: 'Read Case Study', href: '/contact' },
    },
    {
      id: 'seo-paid-engine',
      category: 'Digital Marketing',
      title: 'Connected Technical SEO & Paid Engine',
      metric: '4.2x Qualified Lead Pipeline Growth',
      description:
        'Unified organic search optimization, targeted Google Ads, and WhatsApp lead nurturing into a single pipeline.',
      cta: { text: 'Read Case Study', href: '/contact' },
    },
  ],
};

export const SERVICES_FAQ: ServicesFaqContent = {
  label: 'CLEAR ANSWERS TO HELP YOU MAKE THE RIGHT DECISION.',
  headline: 'Have questions? We have answers.',
  items: [
    {
      id: 'cost',
      question: 'How much does a project cost?',
      answer:
        'Cost depends on scope. InvesQ works on scope, time, and materials, and provides a proposal after a short discovery call rather than a generic rate card.',
    },
    {
      id: 'timeline',
      question: 'How long does a typical project take?',
      answer:
        'Timelines vary by service. A brand identity project runs on a different timeline to a SaaS build. InvesQ gives a realistic timeline after scoping the specific work.',
    },
    {
      id: 'expand',
      question: 'Can we start with one service and expand later?',
      answer:
        'Yes. Most clients start with one service, such as a website build or SEO, and expand into design, product, or automation work as the relationship grows.',
    },
  ],
};

export const SERVICES_CTA: ServicesCtaContent = {
  headline: 'Ready to get started?',
  description:
    'Schedule a technical consultation with InvesQ leads to evaluate your project, discuss scoping, and chart a clear path to execution.',
  cta: { text: 'Get Started', href: '/contact' },
  avatars: [
    { id: 'a1', image: '/assets/images/services/cta/avatar-1.png', alt: '', top: '14%', left: '7%', size: 52 },
    { id: 'a2', image: '/assets/images/services/cta/avatar-2.png', alt: '', top: '30%', left: '19%', size: 46 },
    { id: 'a3', image: '/assets/images/services/cta/avatar-3.png', alt: '', top: '55%', left: '10%', size: 44, desktopOnly: true },
    { id: 'a4', image: '/assets/images/services/cta/avatar-4.png', alt: '', top: '82%', left: '6%', size: 40, desktopOnly: true },
    { id: 'a5', image: '/assets/images/services/cta/avatar-1.png', alt: '', top: '80%', left: '22%', size: 56, desktopOnly: true },
    { id: 'a6', image: '/assets/images/services/cta/avatar-2.png', alt: '', top: '15%', left: '76%', size: 50 },
    { id: 'a7', image: '/assets/images/services/cta/avatar-3.png', alt: '', top: '20%', left: '90%', size: 40 },
    { id: 'a8', image: '/assets/images/services/cta/avatar-2.png', alt: '', top: '50%', left: '84%', size: 48, desktopOnly: true },
    { id: 'a9', image: '/assets/images/services/cta/avatar-1.png', alt: '', top: '82%', left: '74%', size: 46, desktopOnly: true },
    { id: 'a10', image: '/assets/images/services/cta/avatar-3.png', alt: '', top: '80%', left: '90%', size: 42, desktopOnly: true },
  ],
};

export const SERVICES_PAGE: ServicesPageContent = {
  hero: SERVICES_HERO,
  catalog: SERVICES_CATALOG,
  guidance: SERVICES_GUIDANCE,
  caseStudies: SERVICES_CASE_STUDIES,
  faq: SERVICES_FAQ,
  cta: SERVICES_CTA,
};
