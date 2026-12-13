import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import ContentPageHero from '@/components/ContentPageHero';
import ContactCTA from '@/components/ContactCTA';
import { lazy, Suspense } from 'react';
import { PAGE_SEO } from '@/lib/seo';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';
import { Check } from 'lucide-react';

const RotatingGlobe = lazy(() => import('@/components/RotatingGlobe'));

const values = [
  {
    title: 'Understand before building',
    text: 'The most important technical decision often happens before any code is written: choosing the right problem to solve.',
  },
  {
    title: 'Keep the work visible',
    text: 'Clear scope, regular demonstrations, and plain-language communication keep decisions close to the people responsible for the business.',
  },
  {
    title: 'Design for real use',
    text: 'An interface should make the next action clear, whether it is used by a first-time customer or an experienced operations team.',
  },
  {
    title: 'Stay useful after launch',
    text: 'Products need maintenance, learning, and improvement. We plan for the life of the system, not only the launch date.',
  },
];

const approach = [
  'Business goals and user needs come first',
  'Design and engineering work as one team',
  'Security and maintainability are built in',
  'Progress is reviewed in practical stages',
  'Support continues after the product goes live',
];

const About = () => (
  <div className="min-h-screen">
    <SeoHead
      {...PAGE_SEO.about}
      jsonLd={[
        organizationSchema(),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]),
      ]}
    />
    <Navigation />
    <main>
      <ContentPageHero
        eyebrow="About A TECH"
        title="Technology should make work"
        highlight="feel clearer."
        description="A TECH is a Beirut-based digital company designing and building websites, applications, and custom business systems for organizations in Lebanon and worldwide."
      />

      <section className="section-rule py-24 md:py-32">
        <div className="site-container">
          <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <p className="eyebrow mb-5">Our point of view</p>
              <h2 className="section-title">Useful technology starts with careful listening.</h2>
              <p className="mt-7 text-xl leading-9 text-foreground/85">
                Most businesses do not need more features. They need fewer gaps, clearer information, and software that fits the way people already think about the work.
              </p>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                We bring product thinking, interface design, and software engineering together so the result feels like one considered product—not a collection of disconnected decisions.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[590px]">
              <Suspense fallback={<div className="aspect-square w-full rounded-full border border-primary/10 bg-primary/[0.035]" />}>
                <RotatingGlobe />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="section-rule bg-white/[0.015] py-24 md:py-32">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow mb-5">What guides us</p>
              <h2 className="section-title">Principles for better digital work.</h2>
            </div>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {values.map((value) => (
                <article key={value.title} className="grid gap-3 py-8 md:grid-cols-[0.78fr_1.22fr] md:py-10">
                  <h3 className="text-2xl font-semibold">{value.title}</h3>
                  <p className="text-lg leading-8 text-muted-foreground">{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-rule py-24 md:py-32">
        <div className="site-container">
          <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-card/70 lg:grid-cols-2">
            <div className="p-7 md:p-12 lg:p-14">
              <p className="eyebrow mb-5">How we show up</p>
              <h2 className="section-title">Direct, practical, and accountable.</h2>
              <div className="mt-9 space-y-4">
                {approach.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"><Check className="h-3.5 w-3.5" /></span>
                    <span className="text-lg text-foreground/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="soft-grid flex min-h-[430px] items-end border-t border-white/10 bg-[#0d1422] p-7 lg:border-l lg:border-t-0 md:p-12">
              <div className="max-w-md rounded-2xl border border-primary/25 bg-background/90 p-7 backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Based in Beirut</p>
                <p className="mt-4 text-3xl font-semibold">Close enough to collaborate. Built to work worldwide.</p>
                <p className="mt-4 leading-7 text-muted-foreground">Local context and direct communication, with a delivery process designed for teams wherever they operate.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
    <Footer />
  </div>
);

export default About;
