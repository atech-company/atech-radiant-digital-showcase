import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Code2, Layers3, Palette, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHomeContent } from '@/hooks/use-content';
import { cn } from '@/lib/utils';

const iconMap = {
  Code: Code2,
  Smartphone,
  Palette,
  Settings: Layers3,
};

type IconName = keyof typeof iconMap;

const ServicesSection = () => {
  const { data } = useHomeContent();
  const services = useMemo(() => data?.services ?? [], [data]);
  const [activeService, setActiveService] = useState(0);

  if (services.length === 0) return null;

  const active = services[Math.min(activeService, services.length - 1)];
  const ActiveIcon = iconMap[(active.icon ?? 'Code') as IconName] ?? Code2;

  return (
    <section className="section-rule bg-white/[0.015] py-24 md:py-32">
      <div className="site-container">
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-5">What we build</p>
            <h2 className="section-title max-w-3xl">Technology that earns its place in your business.</h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-muted-foreground">
            From a focused website to an operational platform, every engagement is shaped around a real need.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-card/60 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="divide-y divide-white/10 border-b border-white/10 lg:border-b-0 lg:border-r">
            {services.map((service, index) => {
              const ServiceIcon = iconMap[(service.icon ?? 'Code') as IconName] ?? Code2;
              const isActive = activeService === index;
              return (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => setActiveService(index)}
                  className={cn(
                    'flex w-full items-center gap-4 px-5 py-6 text-left transition-colors md:px-7',
                    isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'
                  )}
                  aria-pressed={isActive}
                >
                  <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border', isActive ? 'border-background/15 bg-background/10' : 'border-white/10 bg-white/[0.04]')}>
                    <ServiceIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold">{service.title}</span>
                    <span className={cn('mt-1 hidden text-sm sm:block', isActive ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                      {service.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[470px] overflow-hidden p-7 md:p-12">
            <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <ActiveIcon className="h-8 w-8" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">Selected service</p>
              <h3 className="mt-4 text-4xl font-semibold md:text-5xl">{active.title}</h3>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{active.description}</p>

              <div className="mt-9 flex flex-wrap gap-2.5">
                {active.features.map((feature) => (
                  <span key={feature} className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-foreground/85">
                    {feature}
                  </span>
                ))}
              </div>

              <Button asChild className="mt-10 rounded-full px-7">
                <Link to="/services">Explore all services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
