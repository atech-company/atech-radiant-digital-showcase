import { Code2, Compass, LifeBuoy, PanelsTopLeft } from 'lucide-react';

const steps = [
  {
    icon: Compass,
    title: 'Discover the real need',
    text: 'We clarify the business goal, the people using the product, the constraints, and the decision that will define success.',
    output: 'Clear scope and priorities',
  },
  {
    icon: PanelsTopLeft,
    title: 'Shape the experience',
    text: 'We map the important journeys, organize the information, and make key interface decisions before expensive development begins.',
    output: 'Flows, direction, and prototype',
  },
  {
    icon: Code2,
    title: 'Build in visible stages',
    text: 'Design and engineering progress together. Regular reviews keep decisions practical and prevent late surprises.',
    output: 'Testable working releases',
  },
  {
    icon: LifeBuoy,
    title: 'Launch and improve',
    text: 'We prepare the product for real use, monitor the critical paths, and support the next improvements after launch.',
    output: 'Supported production product',
  },
];

const WorkProcess = () => (
  <section className="section-rule bg-white/[0.015] py-24 md:py-32">
    <div className="site-container">
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-5">How the work moves</p>
          <h2 className="section-title">A clear process clients can follow.</h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">You see the product take shape through focused decisions and working demonstrations, with one accountable path from first conversation to launch.</p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {steps.map((step) => (
            <article key={step.title} className="grid gap-5 py-8 md:grid-cols-[auto_1fr] md:py-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary"><step.icon className="h-5 w-5" /></div>
              <div>
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-lg leading-8 text-muted-foreground">{step.text}</p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.12em] text-secondary">Deliverable: {step.output}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WorkProcess;
