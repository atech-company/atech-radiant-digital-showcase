import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useHomeContent } from '@/hooks/use-content';

const principles = [
  'Plain-language advice before technical decisions',
  'One connected team from design through development',
  'Practical solutions your staff can actually use',
  'Long-term support after the product goes live',
];

const AboutSection = () => {
  const { data } = useHomeContent();
  const title = String((data as Record<string, unknown>)?.aboutSectionTitle ?? 'A technology partner, not a ticket queue.');
  const description = String((data as Record<string, unknown>)?.aboutSectionDescription ?? 'A TECH is a Lebanon-based digital company working with businesses that need thoughtful websites, applications, and operational software.');

  return (
    <section className="section-rule overflow-hidden py-24 md:py-32">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-card/70 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-7 md:p-12 lg:p-16">
            <p className="eyebrow mb-6">Why A TECH</p>
            <h2 className="section-title max-w-2xl">{title}</h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>

            <div className="mt-9 grid gap-4">
              {principles.map((principle) => (
                <div key={principle} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-foreground/85">{principle}</p>
                </div>
              ))}
            </div>

            <Link to="/about" className="mt-9 inline-flex border-b border-primary/50 pb-1 font-semibold text-primary hover:border-primary">
              More about our company
            </Link>
          </div>

          <div className="relative min-h-[430px] overflow-hidden border-t border-white/10 bg-[#0d1422] p-7 lg:border-l lg:border-t-0 md:p-12">
            <div className="absolute inset-0 soft-grid opacity-50" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="max-w-sm rounded-2xl border border-white/10 bg-card/90 p-6 shadow-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Our home base</p>
                <p className="mt-3 text-3xl font-semibold">Beirut, Lebanon</p>
                <p className="mt-3 leading-7 text-muted-foreground">Close collaboration for local teams, with remote delivery for clients wherever they operate.</p>
              </div>

              <div className="ml-auto mt-8 max-w-sm rounded-2xl border border-primary/20 bg-primary p-6 text-primary-foreground shadow-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] opacity-65">Our approach</p>
                <p className="mt-3 text-2xl font-semibold">Listen carefully. Build purposefully. Stay available.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
