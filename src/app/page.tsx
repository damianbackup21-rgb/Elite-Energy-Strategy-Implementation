import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ProductHub from '@/components/ProductHub';
import FoerderungSection from '@/components/FoerderungSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <ProductHub />
      <FoerderungSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </main>
  );
}
