import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import ContentPageHero from '@/components/ContentPageHero';
import ContactCTA from '@/components/ContactCTA';
import { PAGE_SEO } from '@/lib/seo';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Blocks, ChartSpline, CloudCog, Database, Gauge, ShieldCheck } from 'lucide-react';

const productTypes = [
  { title: 'Customer portals', text: 'Give customers one clear place to request, track, approve, pay, or access the information they need.' },
  { title: 'Business dashboards', text: 'Bring the numbers and actions that matter into a focused view instead of another complicated report.' },
  { title: 'ERP & operational tools', text: 'Connect inventory, sales, teams, and reporting in software designed around your real process.' },
  { title: 'SaaS products', text: 'Turn a repeatable service or idea into a secure, scalable product with accounts, permissions, and subscriptions.' },
  { title: 'Mobile applications', text: 'Create a dependable experience for customers or field teams, backed by the same connected platform.' },
  { title: 'Integrations & automation', text: 'Make your existing tools share information and remove manual steps that slow the operation down.' },
];

const foundations = [
  { icon: ShieldCheck, title: 'Security from the start', text: 'Access, data handling, backups, and recovery are design decisions—not tasks left for launch week.' },
  { icon: Blocks, title: 'Modular architecture', text: 'The system is structured so important parts can evolve without forcing a complete rebuild.' },
  { icon: Gauge, title: 'Performance people notice', text: 'Fast interfaces and efficient workflows help both customers and internal teams get work done.' },
  { icon: CloudCog, title: 'Ready to operate', text: 'Deployment, monitoring, documentation, and maintainability are included in how we think about the product.' },
];

const Software = () => (
  <div className="min-h-screen">
    <SeoHead
      {...PAGE_SEO.software}
      jsonLd={[
        organizationSchema(),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Software', path: '/software' }]),
      ]}
    />
    <Navigation />
    <main>
      <ContentPageHero
        eyebrow="Custom software"
        title="Made to fit."
        highlight="Ready to evolve."
        description="We design and build software around your workflows, customers, and ambitions—from a focused internal tool to a complete digital platform."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild className="h-12 rounded-full px-7"><Link to="/contact">Discuss your software idea</Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-full border-white/15 bg-transparent px-7 hover:bg-white/10 hover:text-foreground">
            <Link to="/services/custom-software-development">Read the technical overview</Link>
          </Button>
        </div>
      </ContentPageHero>

      <section className="section-rule py-24 md:py-32">
        <div className="site-container">
          <div className="grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
            <div>
              <p className="eyebrow mb-5">Software made useful</p>
              <h2 className="section-title">Your rules, your workflow, one clear product.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                The goal is not custom code for its own sake. It is fewer workarounds, clearer information, and a product your team can confidently depend on.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {['Web platforms', 'Mobile apps', 'ERP & POS', 'Dashboards', 'APIs', 'Automation'].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-card/60 px-4 py-2 text-sm">{item}</span>
                ))}
              </div>
            </div>

            <div className="surface overflow-hidden rounded-[1.75rem] p-3">
              <div className="rounded-[1.25rem] border border-white/10 bg-[#0c1320] p-5 md:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Illustrative operations platform</p>
                    <h3 className="mt-2 text-xl font-semibold">Business overview</h3>
                  </div>
                  <span className="rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold text-accent">Connected</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Open orders', value: '128', color: 'bg-primary' },
                    { label: 'Approvals', value: '07', color: 'bg-secondary' },
                    { label: 'Stock alerts', value: '03', color: 'bg-accent' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                      <div className={`h-1.5 w-9 rounded-full ${item.color}`} />
                      <p className="mt-5 text-sm text-muted-foreground">{item.label}</p>
                      <p className="mt-1 text-3xl font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="mb-6 flex items-center justify-between"><p className="font-medium">Activity</p><ChartSpline className="h-5 w-5 text-primary" /></div>
                    <div className="flex h-24 items-end gap-2">
                      {[35, 62, 46, 78, 58, 90, 72, 84].map((height, index) => (
                        <div key={index} className="flex-1 rounded-t bg-primary/60" style={{ height: `${height}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <Database className="h-5 w-5 text-secondary" />
                    <p className="mt-5 font-medium">Systems connected</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">Sales · inventory · customer records</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-rule bg-white/[0.015] py-24 md:py-32">
        <div className="site-container">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5">Product possibilities</p>
            <h2 className="section-title">Start with the operational problem.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">These are common shapes a custom product can take. Your solution may combine several of them.</p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {productTypes.map((item) => (
              <article key={item.title} className="bg-background p-7 md:p-9">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-rule py-24 md:py-32">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow mb-5">Built for the long term</p>
              <h2 className="section-title">Strong foundations matter.</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {foundations.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="rounded-[1.4rem] border border-white/10 bg-card/60 p-7">
                    <Icon className="h-6 w-6 text-primary" />
                    <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
    <Footer />
  </div>
);

export default Software;
