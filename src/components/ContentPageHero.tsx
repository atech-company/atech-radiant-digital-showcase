import type { ReactNode } from 'react';

type ContentPageHeroProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  children?: ReactNode;
};

const ContentPageHero = ({ eyebrow, title, highlight, description, children }: ContentPageHeroProps) => (
  <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
    <div className="absolute inset-0 soft-grid opacity-40" aria-hidden="true" />
    <div className="site-container relative">
      <p className="eyebrow mb-7">{eyebrow}</p>
      <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] md:text-7xl lg:text-[5.25rem]">
        {title}{' '}
        {highlight && <span className="text-primary">{highlight}</span>}
      </h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">
        {description}
      </p>
      {children && <div className="mt-9">{children}</div>}
    </div>
  </section>
);

export default ContentPageHero;
