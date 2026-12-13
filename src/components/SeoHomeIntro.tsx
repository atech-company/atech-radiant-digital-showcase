import { Link } from 'react-router-dom';

const phases = [
  {
    label: 'Discover',
    title: 'We learn how your business actually works.',
    text: 'We start with your goals, users, current process, and the bottlenecks worth solving.',
  },
  {
    label: 'Shape',
    title: 'We turn the idea into a clear plan.',
    text: 'You receive a focused scope, product direction, and practical priorities before development begins.',
  },
  {
    label: 'Build',
    title: 'You see progress, not a black box.',
    text: 'We design and develop in visible stages, with regular reviews and decisions made together.',
  },
  {
    label: 'Improve',
    title: 'Launch is the beginning of the relationship.',
    text: 'We support, maintain, and improve the product as your team and customers begin using it.',
  },
];

const SeoHomeIntro = () => (
  <section className="section-rule py-24 md:py-32" aria-labelledby="process-heading">
    <div className="site-container">
      <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-5">How we work</p>
          <h2 id="process-heading" className="section-title max-w-xl">A calm, clear path from idea to launch.</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted-foreground">
            Good software comes from understanding the business first. Our process keeps the work focused and keeps you involved.
          </p>
          <Link to="/about" className="mt-7 inline-flex border-b border-primary/50 pb-1 font-semibold text-primary hover:border-primary">
            Meet A TECH
          </Link>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {phases.map((phase) => (
            <article key={phase.label} className="grid gap-4 py-8 sm:grid-cols-[9rem_1fr] md:py-10">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">{phase.label}</p>
              <div>
                <h3 className="text-2xl font-semibold md:text-3xl">{phase.title}</h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{phase.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default SeoHomeIntro;
