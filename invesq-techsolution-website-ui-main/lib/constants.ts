// Constants and configuration for InvesQ Website

import {
  NavigationItem,
  LogoBrand,
  HeroContent,
  SolutionSection,
  ProductsSection,
  HowWeWorkContent,
  ServicesContent,
  TestimonialsContent,
  FaqContent,
  BlogContent,
  FooterContent,
  IndustriesContent,
} from './types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT US', href: '/about' },
  { label: 'SERVICES', href: '/services' },
  { label: 'CONTACT US', href: '/contact' },
];

export const BRAND_LOGOS: LogoBrand[] = [
  { name: 'NexaTech', image: '/assets/logos/nexatech.svg', alt: 'NexaTech Logo' },
  { name: 'LuxeAura', image: '/assets/logos/luxeaura.svg', alt: 'LuxeAura Logo' },
  { name: 'DigiMinds', image: '/assets/logos/digiminds.svg', alt: 'DigiMinds Logo' },
  { name: 'CozyNest', image: '/assets/logos/cozynest.svg', alt: 'CozyNest Logo' },
];

export const HERO_CONTENT: HeroContent = {
  label: 'Welcome to InvesQ',
  headline: 'One partner for your business growth.',
  subheadline: 'Technology, Design, and Marketing',
  description:
    'InvesQ Tech Solutions is a software development, design, and digital marketing partner for growing businesses in Australia and India. It builds SaaS platforms, web and mobile apps, brand and product design, AI automation, and ERP, CRM, and logistics products, so businesses work with one accountable team instead of five separate vendors.',
};

export const SOLUTIONS_CONTENT: SolutionSection = {
  label: 'THE TEAM BEHIND THE WORK',
  headline: 'Provide powerful solutions at all times.',
  description:
    'Embrace a world of endless possibilities as you immerse yourself in powerful solutions, build powerful marketing sites.',
  statistics: [
    {
      value: '98%',
      description: "With Spectra's responsive design, your creations will shine on any device.",
    },
    {
      value: '24K+',
      description: 'Spectra is here to make the process of building stunning websites.',
    },
  ],
};

export const PRODUCTS_CONTENT: ProductsSection = {
  label: 'PRODUCTS BUILT TO RUN YOUR OPERATIONS',
  headline: 'Products built to run your operations',
  description:
    'We believe in setting new operational standards. InvesQ integrates your systems, workflows, and relationship pipelines into a unified, bulletproof B2B architecture designed for scale.',
  products: [
    {
      id: 'crm',
      title: 'Customer Relationship Management',
      highlightWords: ['Relationship'],
      description:
        "InvesQ's CRM keeps leads, deals, and customer relationships in one place. It tracks your pipeline from first contact to close, keeps marketing and sales pointed at the same targets, and gives you the reporting and forecasting you need to plan ahead with confidence.",
      image: '/assets/images/crm-hero.png',
      imageAlt: 'Customer Relationship Management',
      cta: {
        text: 'Learn more about CRM',
        href: '/products/crm',
      },
      theme: 'light',
      layout: 'vertical',
    },
    {
      id: 'erp',
      title: 'Enterprise Resource Planning',
      highlightWords: ['Enterprise'],
      description:
        'Finance, inventory, and operations in one system, enabling teams to work from the same numbers. Financial management, cross-department visibility, and configurability.',
      image: '/assets/images/erp-hero.png',
      imageAlt: 'Enterprise Resource Planning',
      cta: {
        text: 'Learn more about ERP',
        href: '/products/erp',
      },
      theme: 'dark',
      layout: 'horizontal',
    },
    {
      id: 'logistic',
      title: 'Logistic',
      description:
        'Built-in fleet management, route and delivery tracking, and real-time reporting. It manages shipments and delivery operations with full visibility, so you always know where things stand and can catch problems before they cost you.',
      image: '/assets/images/logistic-hero.png',
      imageAlt: 'Logistic Management',
      cta: {
        text: 'Learn more about Logistic',
        href: '/products/logistic',
      },
      theme: 'cyan',
      layout: 'horizontal',
    },
  ],
};

export const HOW_WE_WORK_CONTENT: HowWeWorkContent = {
  label: 'HOW WE WORK',
  headline: 'The Process That Drives',
  headlineMuted: 'Sustainable Growth',
  description:
    'Each stage is planned for clarity, efficiency, and impact — so nothing is left to chance, and every deliverable moves the needle.',
  backgroundImage: '/assets/images/how-we-work-bg.png',
  processImage: '/assets/images/how-we-work-process.png',
  processImageAlt: 'Process that drives sustainable growth',
  steps: [
    {
      id: 'discover',
      number: '01',
      title: 'Discover',
      shortDescription: 'Research, interviews, and opportunity mapping.',
      description:
        'We dig into your market, competitors, and customers before writing a single line of code or crafting a pixel of design.',
      icon: 'handshake',
    },
    {
      id: 'design',
      number: '02',
      title: 'Design',
      shortDescription: 'UX flows, UI systems, and brand alignment.',
      description:
        'Strategy meets craft. We shape the architecture, visual identity, and user flows so execution is smooth and purposeful.',
      icon: 'clipboard',
    },
    {
      id: 'build',
      number: '03',
      title: 'Build',
      shortDescription: 'Agile development with continuous feedback.',
      description:
        'Engineers and designers work in lockstep. Sprints stay short, feedback loops stay tight, and quality stays non-negotiable.',
      icon: 'chart',
    },
    {
      id: 'launch',
      number: '04',
      title: 'Launch',
      shortDescription: 'QA, deployment, and go-live support.',
      description:
        'We test rigorously, then hand over cleanly — with documentation, training, and zero surprises on go-live day.',
      icon: 'number',
    },
    {
      id: 'improve',
      number: '05',
      title: 'Improve',
      shortDescription: 'Analytics, iteration, and ongoing optimization.',
      description:
        "The work doesn't end at launch. We monitor, measure, and continuously refine so your product keeps getting better.",
      icon: 'number',
    },
  ],
};

export const SERVICES_CONTENT: ServicesContent = {
  label: 'THE BACKBONE OF YOUR GROWTH',
  headline: 'Services & Advanced Solutions',
  description:
    'From product strategy to launch and beyond — we deliver end-to-end technology, design, and growth services built for modern businesses.',
  services: [
    {
      id: 'saas',
      number: '01',
      title: 'SaaS Development',
      description:
        'Scalable multi-tenant platforms with subscription billing, role-based access, and cloud-native architecture.',
      features: [
        'Multi-tenant architecture',
        'Subscription & billing systems',
        'Admin dashboards & analytics',
        'API-first integrations',
      ],
      illustration: 'radar',
    },
    {
      id: 'web-app',
      number: '02',
      title: 'Web Application Development',
      description:
        'High-performance web apps with modern frameworks, secure backends, and interfaces users actually enjoy.',
      features: [
        'Custom web platforms',
        'Progressive web apps (PWA)',
        'Real-time dashboards',
        'Secure authentication',
      ],
      illustration: 'grid',
    },
    {
      id: 'mobile',
      number: '03',
      title: 'Mobile App Development',
      description:
        'Native-quality iOS and Android apps with seamless UX, offline support, and store-ready delivery.',
      features: [
        'iOS & Android apps',
        'Cross-platform builds',
        'Push notifications',
        'App Store deployment',
      ],
      illustration: 'ring',
    },
    {
      id: 'ai-automation',
      number: '04',
      title: 'AI & Business Automation',
      description:
        'Intelligent workflows that cut manual work — from chatbots and document AI to process automation.',
      features: [
        'AI chatbots & assistants',
        'Workflow automation',
        'Document intelligence',
        'Predictive analytics',
      ],
      illustration: 'arcs',
    },
    {
      id: 'design',
      number: '05',
      title: 'UI/UX & Brand Design',
      description:
        'Product design systems and brand identities that make your platform clear, consistent, and memorable.',
      features: [
        'Product UI/UX design',
        'Design systems',
        'Brand & visual identity',
        'Prototyping & testing',
      ],
      illustration: 'grid',
    },
    {
      id: 'marketing',
      number: '06',
      title: 'Digital Marketing',
      description:
        'Performance marketing and content that turns traffic into pipeline — measured, optimized, and accountable.',
      features: [
        'SEO & content strategy',
        'Paid acquisition',
        'Funnel optimization',
        'Analytics & reporting',
      ],
      illustration: 'radar',
    },
  ],
};

export const TESTIMONIALS_CONTENT: TestimonialsContent = {
  label: 'DO NOT TAKE OUR WORD FOR IT',
  headline: 'What they say about Us?',
  description: "Here's what they shared about their experience working with our team.",
  testimonials: [
    {
      id: 't1',
      quote:
        'InvesQ rebuilt our entire operations stack in months. Clear communication, solid engineering, and a product our team actually loves using every day.',
      name: 'John Doe',
      role: 'CEO, Tech Innova',
      avatar: '/assets/images/testimonials/Testo-1.png',
    },
    {
      id: 't2',
      quote:
        'From discovery to launch, they owned every detail. Our CRM and logistics flow finally talk to each other — and our delivery times dropped noticeably.',
      name: 'Sarah Mitchell',
      role: 'COO, NexaFlow',
      avatar: '/assets/images/testimonials/Testo-2.png',
    },
    {
      id: 't3',
      quote:
        'They feel like an extension of our team. Design quality is exceptional, deadlines are respected, and the SaaS platform they built scales with us.',
      name: 'Rajesh Kumar',
      role: 'Founder, CloudSpan',
      avatar: '/assets/images/testimonials/Testo-3.png',
    },
    {
      id: 't4',
      quote:
        'We needed one partner for product, design, and marketing. InvesQ delivered all three without the usual agency handoffs and confusion.',
      name: 'Emily Chen',
      role: 'VP Product, Lumen Labs',
      avatar: '/assets/images/testimonials/Testo-1.png',
    },
  ],
};

export const FAQ_CONTENT: FaqContent = {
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

export const BLOG_CONTENT: BlogContent = {
  label: 'LATEST THINKING',
  headline: 'Thoughts On Design & Workflow',
  viewAllHref: '/blog',
  posts: [
    {
      id: 'post-1',
      title: 'The Hidden Cost of Technical Debt in Mid-Market Firms',
      category: 'Strategy',
      date: 'Jun 2024',
      image: '/assets/images/blog/post-1.png',
      imageAlt: 'Technical debt strategy article',
      href: '/blog/technical-debt-mid-market',
    },
    {
      id: 'post-2',
      title: 'How AI is Reshaping IT Due Diligence in M&A',
      category: 'AI & Data',
      date: 'May 2024',
      image: '/assets/images/blog/post-2.png',
      imageAlt: 'AI due diligence article',
      href: '/blog/ai-due-diligence-ma',
    },
    {
      id: 'post-3',
      title: 'Building a Security-First Culture Without Slowing Down Product',
      category: 'Cybersecurity',
      date: 'Apr 2024',
      image: '/assets/images/blog/post-3.png',
      imageAlt: 'Security-first culture article',
      href: '/blog/security-first-culture',
    },
  ],
};

export const FOOTER_CONTENT: FooterContent = {
  marqueeText: 'GET STARTED TODAY',
  brandName: 'Inves',
  brandSuffix: 'Q',
  tagline: 'TECH SOLUTION',
  description:
    'Business IT consulting for companies that refuse to stand still. Strategy, execution, and results.',
  navigation: [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  email: 'hello@invesq.com',
  phone: '+1 (415) 555-0147',
  locations: 'San Francisco · Dubai · Tokyo',
  copyright: '© 2026 InvesQ Tech Solution. All rights reserved.',
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  social: [
    { label: 'LinkedIn', href: 'https://linkedin.com', short: 'Li' },
    { label: 'Twitter', href: 'https://twitter.com', short: 'Tw' },
    { label: 'GitHub', href: 'https://github.com', short: 'Gh' },
  ],
};

export const INDUSTRIES_CONTENT: IndustriesContent = {
  label: 'INDUSTRIES WE SERVE',
  chartImage: '/assets/logos/RadarChart.svg',
  badges: [
    {
      id: 'manufacturing',
      label: 'Manufacturing & Logistics',
      position: 'top-left',
    },
    {
      id: 'retail',
      label: 'Retail & E-commerce',
      position: 'top-right',
    },
    {
      id: 'healthcare',
      label: 'Healthcare & Allied Health',
      position: 'bottom-left',
    },
    {
      id: 'professional',
      label: 'Professional Services',
      position: 'bottom-right',
    },
  ],
};

export const SITE_CONFIG = {
  name: 'InvesQ',
  url: 'https://invesq.com',
  description: 'One partner for your business growth. Technology, Design, and Marketing.',
  keywords: ['Software Development', 'Design', 'Digital Marketing', 'SaaS', 'Web Development'],
};
