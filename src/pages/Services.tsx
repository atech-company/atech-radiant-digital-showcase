import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import ContentPageHero from '@/components/ContentPageHero';
import ContactCTA from '@/components/ContactCTA';
import { PAGE_SEO } from '@/lib/seo';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Bot, Braces, ChartNoAxesCombined, LayoutTemplate, PanelsTopLeft, Smartphone } from 'lucide-react';

const services = [
  {
    icon: PanelsTopLeft,
    title: 'Websites & web platforms',
    description: 'Company websites, customer portals, e-commerce, and web applications built for speed, clarity, and long-term use.',
    tags: ['Corporate websites', 'E-commerce', 'Customer portals', 'CMS'],
    href: '/services/web-development',
  },
  {
    icon: Braces,
    title: 'Custom software',
    description: 'Business-critical systems shaped around your actual operation instead of forcing your team into a generic workflow.',
    tags: ['SaaS', 'Internal tools', 'Cloud platforms', 'APIs'],
    href: '/software',
  },
  {
    icon: Smartphone,
    title: 'Mobile applications',
    description: 'Cross-platform applications for customers, field teams, and digital products connected to secure backend services.',
    tags: ['iOS & Android', 'Product design', 'Notifications', 'Integrations'],
    href: '/services/mobile-app-development',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'ERP & POS systems',
    description: 'Operational software that brings sales, inventory, reporting, and day-to-day management into one dependable system.',
    tags: ['Inventory', 'Sales', 'Multi-branch', 'Reporting'],
    href: '/services/erp-systems',
  },
  {
    icon: Bot,
    title: 'AI & automation',
    description: 'Practical automation and AI integrations that reduce repetitive work while keeping people in control of important decisions.',
    tags: ['Workflow automation', 'Assistants', 'Data processing', 'Integrations'],
    href: '/services/ai-solutions',
  },
  {
    icon: LayoutTemplate,
    title: 'Product & UX design',
    description: 'Research, product thinking, interface design, and design systems that make complex tools easier to understand and use.',
    tags: ['UX strategy', 'Prototyping', 'UI design', 'Design systems'],
    href: '/services/ui-ux-design',
  },
];

const engagementTypes = [
  {
    label: 'Build something new',
    text: 'Shape an idea, validate the essential scope, and take it from the first interface to a production-ready launch.',
  },
  {
    label: 'Improve what exists',
    text: 'Untangle an outdated website or system, strengthen the experience, and modernize the technology without losing what works.',
  },
  {
    label: 'Connect the operation',
    text: 'Replace repetitive handoffs with integrations, dashboards, and workflows that keep information moving cleanly.',
  },
];

const Services = () => (
  <div className="min-h-screen">
    <SeoHead
      {...PAGE_SEO.services}
      jsonLd={[
        organizationSchema(),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
      ]}
    />
    <Navigation />
    <main>
      <ContentPageHero
        eyebrow="Services"
        title="One team for the whole"
        highlight="digital product."
        description="Strategy, product design, development, integration, and ongoing improvement—connected from the start so your project stays coherent."
      >
        <Button asChild className="h-12 rounded-full px-7">
          <Link to="/contact">Discuss your requirements</Link>
        </Button>
      </ContentPageHero>

      <section className="section-rule py-24 md:py-32">
        <div className="site-container">
          <div className="mb-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">Capabilities</p>
              <h2 className="section-title">Built around what the business needs next.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground lg:justify-self-end">
              Start with one focused need or bring us a connected challenge. We will help define the right combination of design and engineering.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link key={service.title} to={service.href} className="group grid gap-5 py-8 transition-colors hover:bg-white/[0.02] md:grid-cols-[5rem_0.8fr_1.2fr] md:items-start md:py-10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-card text-primary transition-colors group-hover:border-primary/30">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-2xl font-semibold md:text-3xl">{service.title}</h3>
                  <div>
                    <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{service.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-foreground/70">{tag}</span>)}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-rule bg-white/[0.015] py-24 md:py-32">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">Ways to work together</p>
            <h2 className="section-title">Start from the challenge, not a package.</h2>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {engagementTypes.map((item) => (
              <article key={item.label} className="rounded-[1.5rem] border border-white/10 bg-card/70 p-7 md:p-9">
                <h3 className="text-2xl font-semibold">{item.label}</h3>
                <p className="mt-5 leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
    <Footer />
  </div>
);

export default Services;
