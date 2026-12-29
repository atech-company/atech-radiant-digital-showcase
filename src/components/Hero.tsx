import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useHomeContent } from '@/hooks/use-content';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';

const RotatingGlobe = lazy(() => import('@/components/RotatingGlobe'));

export const DeferredGlobe = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const desktop = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setEnabled(true);
    });
    const updateDesktop = () => {
      observer.disconnect();
      if (desktop.matches) observer.observe(container);
      else {
        setReady(false);
        setEnabled(false);
      }
    };
    updateDesktop();
    desktop.addEventListener('change', updateDesktop);
    return () => {
      observer.disconnect();
      desktop.removeEventListener('change', updateDesktop);
    };
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[580px]">
      <div ref={containerRef} className="relative isolate aspect-square">
        <div className="absolute inset-[15%] rounded-full bg-primary/[0.06] shadow-[0_0_75px_hsl(216_100%_68%/0.16)]" aria-hidden="true" />
        <img
          src="/globe.webp"
          alt=""
          width={560}
          height={560}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 size-full transition-opacity duration-300 ${ready ? 'opacity-0' : 'opacity-100'}`}
        />
        {enabled && <Suspense fallback={null}><RotatingGlobe onReady={markReady} /></Suspense>}
      </div>
      <figcaption className="hidden min-h-5 text-center text-xs font-medium text-muted-foreground lg:block">
        {ready ? 'Drag to rotate' : 'Global delivery from Beirut'}
      </figcaption>
    </figure>
  );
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
    <section className="relative overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-28">
      <div className="absolute inset-0 soft-grid opacity-50" aria-hidden="true" />
      <div className="site-container relative">
        <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-16">
          <div className="min-w-0">
            <p className="eyebrow mb-5 text-[0.68rem] sm:text-sm lg:mb-7">Beirut based · working worldwide</p>
            <h1 className="break-words text-[clamp(2.25rem,10vw,4.5rem)] font-semibold leading-[1.02] lg:text-[clamp(3.5rem,5.75vw,5.4rem)]">
              <span className="block text-foreground">{heading1}</span>{' '}
              <span className="block text-primary">{heading2}</span>
            </h1>
            <p className="mt-5 max-w-[58ch] text-base leading-7 text-muted-foreground sm:text-lg lg:mt-7 lg:text-xl lg:leading-8">
              {subtitle}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:mt-8">
              {heroCtas.map((cta) => (
                <Button
                  key={cta.label}
                  size="lg"
                  variant={cta.variant === 'outline' ? 'outline' : 'default'}
                  className={cta.variant === 'outline'
                    ? 'min-h-11 whitespace-normal rounded-full border-white/20 bg-white/[0.03] px-5 text-center text-foreground hover:bg-white/10 hover:text-foreground sm:min-h-12 sm:px-7'
                    : 'min-h-11 whitespace-normal rounded-full px-5 text-center font-semibold shadow-[0_12px_36px_hsl(216_100%_68%/0.18)] sm:min-h-12 sm:px-7'}
                  asChild
                >
                  <Link to={cta.href}>{cta.label}</Link>
                </Button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground sm:text-sm lg:mt-8 lg:gap-x-6">
              {['Clear scope', 'Direct communication', 'Support after launch'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <DeferredGlobe />
        </div>
      </div>
    </section>
  );
};

export default Hero;
