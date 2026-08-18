import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/ui/FloatingCTA';
import { ServicesHeroSection } from '@/components/sections/services/ServicesHeroSection';
import { ServicesCatalogSection } from '@/components/sections/services/ServicesCatalogSection';
import { ServicesGuidanceSection } from '@/components/sections/services/ServicesGuidanceSection';
import { ServicesFaqSection } from '@/components/sections/services/ServicesFaqSection';
import { ServicesCtaSection } from '@/components/sections/services/ServicesCtaSection';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'SaaS, web and mobile development, AI automation, design, digital marketing, and IT consulting — delivered by one accountable InvesQ team.',
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <FloatingCTA />
      <main>
        <ServicesHeroSection />
        <ServicesCatalogSection />
        <ServicesGuidanceSection />
        <ServicesFaqSection />
        <ServicesCtaSection />
      </main>
      <Footer />
    </>
  );
}
