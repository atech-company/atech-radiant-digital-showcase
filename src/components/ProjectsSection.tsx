import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useHomeContent, useProjectsList } from '@/hooks/use-content';
import ProjectVisitButton from '@/components/ProjectVisitButton';

const exampleBuilds = [
  {
    kicker: 'Customer experience',
    title: 'Websites that make the next step obvious.',
    text: 'Clear messaging, thoughtful UX, responsive development, and a content setup your team can manage.',
    tone: 'primary',
  },
  {
    kicker: 'Business operations',
    title: 'Custom systems that replace busywork.',
    text: 'Dashboards, ERP and POS workflows, automations, integrations, and tools fitted to your day-to-day process.',
    tone: 'secondary',
  },
  {
    kicker: 'Digital products',
    title: 'Applications ready to grow with you.',
    text: 'Customer portals, mobile experiences, SaaS platforms, and secure APIs designed as one coherent product.',
    tone: 'accent',
  },
] as const;

const toneClasses = {
  primary: { background: 'bg-primary/10', text: 'text-primary' },
  secondary: { background: 'bg-secondary/10', text: 'text-secondary' },
  accent: { background: 'bg-accent/10', text: 'text-accent' },
} as const;

const ProjectsSection = () => {
  const { data: home } = useHomeContent();
  const { data, isLoading } = useProjectsList();
  const projects = data?.projects ?? [];
  const title = String((home as Record<string, unknown>)?.projectsSectionTitle ?? 'Work made for the real world.');
  const description = String((home as Record<string, unknown>)?.projectsSectionDescription ?? 'We connect product thinking, design, and engineering to make useful digital experiences.');

  return (
    <section className="section-rule py-24 md:py-32">
      <div className="site-container">
        <div className="mb-14 grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5">{projects.length ? 'Selected work' : 'What we can create together'}</p>
            <h2 className="section-title max-w-3xl">{title}</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground lg:justify-self-end">{description}</p>
        </div>

        {projects.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.slice(0, 4).map((project, index) => (
              <article key={project.slug} className={`group overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/70 ${index === 0 ? 'lg:col-span-2' : ''}`}>
                <Link to={`/projects/${project.slug}`} className={`grid h-full ${index === 0 ? 'lg:grid-cols-[1.15fr_0.85fr]' : ''}`}>
                  <div className={`overflow-hidden bg-muted ${index === 0 ? 'min-h-[320px]' : 'h-64'}`}>
                    {project.cover ? (
                      <img src={project.cover} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    ) : (
                      <div className="soft-grid flex h-full items-center justify-center text-sm text-muted-foreground">Project preview</div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center p-7 md:p-10">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">{project.tags?.slice(0, 2).join(' · ') || 'A TECH project'}</p>
                    <h3 className="mt-4 text-3xl font-semibold md:text-4xl">{project.title}</h3>
                    <p className="mt-4 leading-7 text-muted-foreground">{project.summary}</p>
                    {project.websiteUrl && <div className="mt-7"><ProjectVisitButton url={project.websiteUrl} /></div>}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-3">
            {exampleBuilds.map((item, index) => (
              <article key={item.title} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/65">
                <div className="relative h-52 overflow-hidden border-b border-white/10 bg-[#0c1320] p-5">
                  <div className={`absolute inset-x-10 top-8 h-40 rounded-t-xl border border-white/10 ${toneClasses[item.tone].background}`} />
                  {index === 0 && (
                    <div className="relative mx-auto mt-6 max-w-[230px] space-y-3 rounded-xl border border-white/10 bg-card p-4">
                      <div className="h-2 w-12 rounded-full bg-primary" />
                      <div className="h-4 w-4/5 rounded bg-white/15" />
                      <div className="h-2 w-full rounded bg-white/10" />
                      <div className="h-2 w-2/3 rounded bg-white/10" />
                      <div className="mt-4 h-7 w-24 rounded-full bg-primary/80" />
                    </div>
                  )}
                  {index === 1 && (
                    <div className="relative mt-5 grid grid-cols-[60px_1fr] overflow-hidden rounded-xl border border-white/10 bg-card">
                      <div className="min-h-36 border-r border-white/10 bg-secondary/10 p-3"><div className="h-7 w-7 rounded-lg bg-secondary" /></div>
                      <div className="space-y-3 p-4">
                        <div className="h-3 w-2/5 rounded bg-white/15" />
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-16 rounded-lg bg-white/[0.05]" />
                          <div className="h-16 rounded-lg bg-white/[0.05]" />
                        </div>
                      </div>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="relative mx-auto mt-3 h-40 w-24 rounded-[1.4rem] border-4 border-white/15 bg-card p-3">
                      <div className="mx-auto h-1 w-8 rounded bg-white/15" />
                      <div className="mt-5 h-12 rounded-lg bg-accent/20" />
                      <div className="mt-3 h-2 rounded bg-white/10" />
                      <div className="mt-2 h-2 w-2/3 rounded bg-white/10" />
                    </div>
                  )}
                </div>
                <div className="p-7">
                  <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${toneClasses[item.tone].text}`}>{item.kicker}</p>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight">{item.title}</h3>
                  <p className="mt-4 leading-7 text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {!isLoading && (
          <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-xl text-muted-foreground">
              Have a similar challenge? We can help you shape the right solution before you commit to building it.
            </p>
            <Button asChild variant="outline" className="rounded-full border-white/15 bg-transparent px-6 hover:bg-white/10 hover:text-foreground">
              <Link to={projects.length ? '/projects' : '/contact'}>
                {projects.length ? 'View all projects' : 'Discuss your idea'}
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
