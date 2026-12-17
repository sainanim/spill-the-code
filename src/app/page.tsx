import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import PricingSection from '@/components/home/PricingSection';
import AboutSection from '@/components/home/AboutSection';
import ContactUsSection from '../components/home/ContactUsSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection id="services" />
      <PricingSection id="pricing" />
      <AboutSection id="about" />
      <ContactUsSection id="contact" />
    </main>
  );
}
