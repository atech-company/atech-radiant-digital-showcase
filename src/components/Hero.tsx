import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useHomeContent } from '@/hooks/use-content';
import { lazy, Suspense, useEffect, useState } from 'react';

const RotatingGlobe = lazy(() => import('@/components/RotatingGlobe'));

const DeferredGlobe = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const task = idleWindow.requestIdleCallback
      ? idleWindow.requestIdleCallback(() => setEnabled(true), { timeout: 1200 })
      : window.setTimeout(() => setEnabled(true), 500);

    return () => {
      if (idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(task);
      else window.clearTimeout(task);
    };
  }, []);

  if (!enabled) {
    return <div className="aspect-square w-full rounded-full border border-primary/10 bg-primary/[0.035]" aria-hidden="true" />;
  }

  return <Suspense fallback={<div className="aspect-square w-full rounded-full border border-primary/10 bg-primary/[0.035]" />}><RotatingGlobe /></Suspense>;
};

const Hero = () => {
  const { data } = useHomeContent();
  const heading1 = data?.heroHeading1 || 'Digital products built';
  const heading2 = data?.heroHeading2 || 'around your business.';
  const subtitle = data?.heroSubtitle || 'A TECH designs and builds websites, applications, and custom systems for ambitious businesses in Lebanon and beyond.';
  const ctas = data?.heroCtas ?? [];
  const heroCtas = ctas.length ? ctas : [
    { label: 'Tell us about your project', href: '/contact' },
    { label: 'Explore our work', href: '/projects', variant: 'outline' as const },
  ];

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
      <div className="absolute inset-0 soft-grid opacity-50" aria-hidden="true" />
      <div className="site-container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-7 animate-fade-in-up">Beirut based · working worldwide</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] md:text-7xl lg:text-[5.4rem] animate-fade-in-up delay-200">
              <span className="text-foreground">{heading1}</span>{' '}
              <span className="text-primary">{heading2}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl animate-fade-in-up delay-400">
              {subtitle}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {heroCtas.map((cta) => (
                <Button
                  key={cta.label}
                  size="lg"
                  variant={cta.variant === 'outline' ? 'outline' : 'default'}
                  className={cta.variant === 'outline'
                    ? 'h-12 rounded-full border-white/20 bg-white/[0.03] px-7 text-foreground hover:bg-white/10 hover:text-foreground'
                    : 'h-12 rounded-full px-7 font-semibold shadow-[0_12px_36px_hsl(216_100%_68%/0.18)]'}
                  asChild
                >
                  <Link to={cta.href}>{cta.label}</Link>
                </Button>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {['Clear scope', 'Direct communication', 'Support after launch'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:mx-0">
            <DeferredGlobe />
            <p className="mx-auto -mt-4 max-w-md text-center text-sm leading-6 text-muted-foreground">
              Drag to explore · Headquartered in Beirut, collaborating wherever your business operates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
