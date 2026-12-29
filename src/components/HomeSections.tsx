import AboutSection from '@/components/AboutSection';
import ContactCTA from '@/components/ContactCTA';
import ProjectsSection from '@/components/ProjectsSection';
import SeoHomeIntro from '@/components/SeoHomeIntro';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import WorkProcess from '@/components/WorkProcess';

export default function HomeSections() {
  return (
    <>
      <ProjectsSection />
      <ServicesSection />
      <WorkProcess />
      <SeoHomeIntro />
      <AboutSection />
      <TestimonialsSection />
      <ContactCTA />
    </>
  );
}
