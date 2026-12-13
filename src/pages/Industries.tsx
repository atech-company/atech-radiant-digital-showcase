import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import ContentPageHero from '@/components/ContentPageHero';
import ContactCTA from '@/components/ContactCTA';
import { PAGE_SEO } from '@/lib/seo';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, GraduationCap, HeartPulse, Hotel, ShoppingBag, Truck } from 'lucide-react';

const industries = [
  {
    icon: ShoppingBag,
    label: 'Retail & commerce',
    title: 'Keep sales, stock, and customers connected.',
    text: 'Unify storefronts, online orders, inventory, branch activity, and reporting without relying on disconnected spreadsheets.',
    possibilities: ['POS & inventory', 'E-commerce', 'Multi-branch reporting'],
  },
  {
    icon: BriefcaseBusiness,
    label: 'Professional services',
    title: 'Make client work easier to manage.',
    text: 'Create smoother journeys for requests, documents, approvals, project visibility, billing, and ongoing customer communication.',
    possibilities: ['Client portals', 'Workflow tools', 'Reporting dashboards'],
  },
  {
    icon: Hotel,
    label: 'Hospitality',
    title: 'Support the experience behind the welcome.',
    text: 'Connect booking, guest requests, staff workflows, and operational reporting in interfaces built for busy teams.',
    possibilities: ['Booking experiences', 'Staff operations', 'Guest communication'],
  },
  {
    icon: Truck,
    label: 'Logistics & field operations',
    title: 'Give moving teams a shared view.',
    text: 'Coordinate requests, assignments, status updates, proof of delivery, and operational reporting from office to field.',
    possibilities: ['Dispatch tools', 'Mobile workflows', 'Live status dashboards'],
  },
  {
    icon: HeartPulse,
    label: 'Healthcare operations',
    title: 'Reduce administrative friction.',
    text: 'Improve scheduling, service requests, internal coordination, and access to operational information with careful role-based design.',
    possibilities: ['Scheduling', 'Operations portals', 'Access controls'],
  },
  {
    icon: GraduationCap,
    label: 'Education & communities',
    title: 'Bring programs and people together.',
    text: 'Support enrollment, content, events, communication, and member services through one accessible digital environment.',
    possibilities: ['Learning portals', 'Membership systems', 'Content platforms'],
  },
];

const Industries = () => (
  <div className="min-h-screen">
    <SeoHead
      {...PAGE_SEO.industries}
      jsonLd={[
        organizationSchema(),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]),
      ]}
    />
    <Navigation />
    <main>
      <ContentPageHero
        eyebrow="Industries"
        title="Different operations need"
        highlight="different software."
        description="We start by understanding how work moves through your organization, then design the right digital experience around it."
      >
        <Button asChild className="h-12 rounded-full px-7"><Link to="/contact">Tell us about your operation</Link></Button>
      </ContentPageHero>

      <section className="section-rule py-24 md:py-32">
        <div className="site-container">
          <div className="mb-14 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">Where technology can help</p>
              <h2 className="section-title">Designed for the realities of the work.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground lg:justify-self-end">
              These examples show the kinds of operational problems we can address. Every engagement is scoped around your specific process and priorities.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <article key={industry.label} className="group rounded-[1.6rem] border border-white/10 bg-card/65 p-7 transition-colors hover:border-primary/25 md:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">{industry.label}</p>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-9 max-w-xl text-3xl font-semibold leading-tight">{industry.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{industry.text}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {industry.possibilities.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-foreground/70">{item}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-rule bg-white/[0.015] py-24 md:py-32">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow mb-5">Your business is the brief</p>
              <h2 className="section-title">Industry labels only tell part of the story.</h2>
            </div>
            <div>
              <p className="text-xl leading-9 text-foreground/85">
                Two companies in the same industry can operate completely differently. That is why we map your users, information, decisions, and handoffs before recommending a solution.
              </p>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                The result is a focused product roadmap grounded in what your team and customers actually need.
              </p>
              <Link to="/about" className="mt-7 inline-flex border-b border-primary/50 pb-1 font-semibold text-primary hover:border-primary">See how we work</Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
    <Footer />
  </div>
);

export default Industries;
