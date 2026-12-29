import { lazy, Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import SeoHead from '@/components/SeoHead';
import { PAGE_SEO } from '@/lib/seo';
import { faqSchema, localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema';

const HomeSections = lazy(() => import('@/components/HomeSections'));
const Footer = lazy(() => import('@/components/Footer'));

const Index = () => {
  const meta = PAGE_SEO.home;

  return (
    <div className="min-h-screen">
      <SeoHead
        {...meta}
        jsonLd={[
          organizationSchema(),
          websiteSchema(),
          localBusinessSchema(),
          faqSchema([
            {
              question: "What services does A TECH provide?",
              answer:
                "A TECH provides custom software development, web development, AI solutions, ERP and POS systems, mobile apps, SaaS platforms, API integration, and IT consulting.",
            },
            {
              question: "Where is A TECH located?",
              answer: "A TECH is a technology company serving clients in Lebanon and worldwide.",
            },
          ]),
        ]}
      />
      <Navigation />
      <main className="home-content">
        <Hero />
        <Suspense fallback={<div className="min-h-[820px]" aria-hidden="true" />}><HomeSections /></Suspense>
      </main>
      <Suspense fallback={null}><Footer /></Suspense>
    </div>
  );
};

export default Index;
