import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/ui/FloatingCTA';
import { AboutHeroSection } from '@/components/sections/about/AboutHeroSection';
import { AboutIdeaSection } from '@/components/sections/about/AboutIdeaSection';
import { AboutTeamSection } from '@/components/sections/about/AboutTeamSection';
import { AboutDifferenceSection } from '@/components/sections/about/AboutDifferenceSection';
import { AboutPrinciplesSection } from '@/components/sections/about/AboutPrinciplesSection';
import { AboutContactSection } from '@/components/sections/about/AboutContactSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet InvesQ Tech Solutions — your trusted technology partner for software, design, and marketing across Australia and India.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <FloatingCTA />
      <main>
        <AboutHeroSection />
        <AboutIdeaSection />
        <AboutTeamSection />
        <AboutDifferenceSection />
        <AboutPrinciplesSection />
        <AboutContactSection />
      </main>
      <Footer />
    </>
  );
}
