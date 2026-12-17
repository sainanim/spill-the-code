import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import PricingSection from '@/components/home/PricingSection';
import DescriptionSection from '../components/home/DescriptionSection';
import WhatMakesUsUniqueSection from '../components/home/WhatMakesUsUniqueSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import AboutUsSection from '../components/home/AboutUsSection';
import NewLocationSection from '../components/home/NewLocationSection';
import ContactUsSection from '../components/home/ContactUsSection';
import OurMotto from '@/components/home/OurMotto';
import ExperienceSection from '@/components/home/ExperienceSection';
import ImageSlider from '@/components/home/ImageSliderProps';

export default function Home() {
  return (
    <>

      <main className="">
        <HeroSection />
        <ServicesSection id="services" />
        <PricingSection id="pricing" />
        <AboutUsSection id="about" />
        <DescriptionSection />
        <WhatMakesUsUniqueSection />
        {/* <ImageSlider/> */}
        {/* <TestimonialsSection /> */}
        <OurMotto />
        {/* <ExperienceSection/> */}
        <ContactUsSection id="contact" />
      </main>

    </>
  );
}