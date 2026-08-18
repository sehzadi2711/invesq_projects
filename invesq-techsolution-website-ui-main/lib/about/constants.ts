import {
  AboutHeroContent,
  AboutIdeaContent,
  AboutTeamContent,
  AboutDifferenceContent,
  AboutPrinciplesContent,
  AboutContactContent,
  AboutPageContent,
} from './types';

export const ABOUT_HERO: AboutHeroContent = {
  label: 'THE TEAM BEHIND THE WORK',
  headline: 'Your Trusted Technology Partner',
  description:
    'We are a team of designers, developers, and strategists working together to deliver reliable technology solutions with complete transparency, clear communication, and measurable business results.',
  image: '/assets/images/about/hero.png',
  imageAlt: 'InvesQ team collaborating in the office',
};

export const ABOUT_IDEA: AboutIdeaContent = {
  label: 'BUILT AROUND ONE IDEA',
  statement:
    'InvesQ Tech Solutions is a software partner focused on making life easier through technology. We collaborate with growing companies in Australia and India who need a team that understands their problems.',
  description:
    "That means senior people stay involved from the first conversation through delivery, not just the pitch. It means we'll tell you when an idea won't work before we build it. And it means our Australia and India teams work as one team, not two separate outsourced arrangements, so a client in Sydney gets the same attention as a client in Bengaluru.",
  statistics: [
    {
      value: '95%',
      description: 'Customer satisfaction rate, reflecting our dedication',
    },
    {
      value: '10+',
      description: "Innovation and insight to users' financial journeys",
    },
    {
      value: '$10m',
      description: 'Platform has ensuring secure and efficient financial',
    },
    {
      value: '50m',
      description: 'Users worldwide, providing them with financial solutions',
    },
  ],
};

export const ABOUT_TEAM: AboutTeamContent = {
  label: "THE PEOPLE YOU'LL ACTUALLY WORK WITH",
  headline: "The people you'll actually work with",
  members: [
    {
      id: 'darshan',
      name: 'Darshan Chavda',
      role: 'CEO',
      image: '/assets/images/about/team/team-1.png',
      imageAlt: 'Darshan Chavda',
    },
    {
      id: 'sagar',
      name: 'Sagar Chavda',
      role: 'Manager',
      image: '/assets/images/about/team/team-2.png',
      imageAlt: 'Sagar Chavda',
    },
    {
      id: 'sakil',
      name: 'Sakil Shaikh',
      role: 'Team Lead',
      image: '/assets/images/about/team/team-1.png',
      imageAlt: 'Sakil Shaikh',
    },
    {
      id: 'bharat',
      name: 'Bharat Prajapati',
      role: 'Backend Developer',
      image: '/assets/images/about/team/team-2.png',
      imageAlt: 'Bharat Prajapati',
    },
    {
      id: 'ahemad',
      name: 'Ahemad Raza',
      role: 'Web Developer',
      image: '/assets/images/about/team/team-3.png',
      imageAlt: 'Ahemad Raza',
    },
    {
      id: 'kishan',
      name: 'Kishan Yadav',
      role: 'UI/UX Designer',
      image: '/assets/images/about/team/team-2.png',
      imageAlt: 'Kishan Yadav',
    },
    {
      id: 'rinkal',
      name: 'Rinkal Jain',
      role: 'Full Stack Developer',
      image: '/assets/images/about/team/principles.png',
      imageAlt: 'Rinkal Jain',
    },
    {
      id: 'jatin',
      name: 'Jatin Yadav',
      role: 'Application Developer',
      image: '/assets/images/about/team/team-2.png',
      imageAlt: 'Jatin Yadav',
    },
    {
      id: 'akshay',
      name: 'Akshay Patel',
      role: 'SEO Executive',
      image: '/assets/images/about/team/team-1.png',
      imageAlt: 'Akshay Patel',
    },
  ],
};

export const ABOUT_DIFFERENCE: AboutDifferenceContent = {
  label: 'HOW IS INVESQ DIFFERENT FROM A TYPICAL AGENCY?',
  headline: 'How is InvesQ different from a typical agency?',
  description:
    'Most agencies hand you off after the pitch. We stay involved as one accountable team across software, design, and marketing — so strategy, build, and growth never pull in different directions.',
  features: [
    {
      id: 'senior',
      text: 'Senior people stay on the project, not just the pitch',
      icon: 'person',
    },
    {
      id: 'honest',
      text: 'We challenge weak ideas before you invest in them',
      icon: 'shield',
    },
    {
      id: 'one-team',
      text: 'Australia and India operate as one team, not two vendors',
      icon: 'globe',
    },
    {
      id: 'integrated',
      text: 'Software, design, and marketing stay aligned end to end',
      icon: 'layers',
    },
  ],
  steps: [
    {
      id: 'discovery',
      number: '01.',
      title: 'Discovery',
      description:
        'We learn your goals, constraints, and what success looks like before recommending a path forward.',
    },
    {
      id: 'planning',
      number: '02.',
      title: 'Planning',
      description:
        'Clear scope, priorities, and timelines — so everyone knows what we are building and why.',
    },
    {
      id: 'design-dev',
      number: '03.',
      title: 'Design & Development',
      description:
        'Design and engineering work together, shipping in iterations you can see and steer.',
    },
    {
      id: 'launch',
      number: '04.',
      title: 'Launch & Optimization',
      description:
        'We launch carefully, measure what matters, and keep refining after go-live.',
    },
  ],
};

export const ABOUT_PRINCIPLES: AboutPrinciplesContent = {
  label: 'THE PRINCIPLES THAT GUIDE OUR WORK',
  headline: 'Every decision reflects how we think, build, and work with our clients.',
  description:
    'These principles keep our work honest, practical, and easy for clients to follow — from the first conversation to long after launch.',
  image: '/assets/images/about/principles.png',
  imageAlt: 'InvesQ principles and working culture',
  principles: [
    'The right answer is not always the most technical one',
    'A weak idea built well is still a weak idea',
    'Design and marketing should never contradict each other',
    'Automation should reduce risk, not create a black box',
    'A client should always know exactly who is working on their project',
  ],
};

export const ABOUT_CONTACT: AboutContactContent = {
  label: 'WANT TO WORK WITH US?',
  headline: 'Get in touch',
  emailLabel: 'Email:',
  email: 'hello@invesq.com',
  phoneLabel: 'Phone:',
  phone: '+1 (415) 555-0147',
  officeLabel: 'Office:',
  office: 'Australia · India',
  followLabel: 'Follow Us',
  social: [
    { label: 'Facebook', href: 'https://facebook.com', network: 'facebook' },
    { label: 'LinkedIn', href: 'https://linkedin.com', network: 'linkedin' },
    { label: 'Twitter', href: 'https://twitter.com', network: 'twitter' },
    { label: 'Instagram', href: 'https://instagram.com', network: 'instagram' },
  ],
  mapImage: '/assets/images/about/map.png',
  mapImageAlt: 'InvesQ office location map',
};

export const ABOUT_PAGE: AboutPageContent = {
  hero: ABOUT_HERO,
  idea: ABOUT_IDEA,
  team: ABOUT_TEAM,
  difference: ABOUT_DIFFERENCE,
  principles: ABOUT_PRINCIPLES,
  contact: ABOUT_CONTACT,
};
