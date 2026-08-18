import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { SolutionsSection } from '@/components/sections/SolutionsSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { HowWeWorkSection } from '@/components/sections/HowWeWorkSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { LatestThinkingSection } from '@/components/sections/LatestThinkingSection';
import { FloatingCTA } from '@/components/ui/FloatingCTA';

export default function Home() {
  return (
    <>
      <Header />
      <FloatingCTA />
      <main>
        <HeroSection />
        <SolutionsSection />
        <ProductsSection />
        <IndustriesSection />
        <HowWeWorkSection />
        <ServicesSection />
        <TestimonialsSection />
        <FaqSection />
        <LatestThinkingSection />
      </main>
      <Footer />
    </>
  );
}
