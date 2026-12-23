import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { PAGE_SEO } from '@/lib/seo';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';
import { Card } from '@/components/ui/card';
import { useFavorites, usePageContent, useProjectsList, useToggleFavorite } from '@/hooks/use-content';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import ProjectVisitButton from '@/components/ProjectVisitButton';
import LiveProjectThumbnail from '@/components/LiveProjectThumbnail';

const exampleEngagements = [
  {
    label: 'Customer experience',
    title: 'A high-converting company website',
    text: 'Positioning, UX, responsive development, content management, and a clear path from visitor to enquiry.',
  },
  {
    label: 'Operations',
    title: 'A connected ERP or POS workflow',
    text: 'Sales, inventory, approvals, branch activity, and reporting brought into a system designed around the operation.',
  },
  {
    label: 'Digital product',
    title: 'A customer portal or mobile app',
    text: 'Accounts, requests, notifications, payments, and service access combined in one coherent product experience.',
  },
];

const Projects = () => {
  const { data, isLoading, error } = useProjectsList();
  const { data: cmsPage } = usePageContent('projects');
  const { user } = useAuth();
  const { data: favorites = [] } = useFavorites(Boolean(user));
  const toggleFavoriteMutation = useToggleFavorite();
  const projects = data?.projects ?? [];
  const merged = (cmsPage?.sections ?? []).reduce<Record<string, unknown>>((acc, section) => {
    Object.assign(acc, section.payload ?? {});
    return acc;
  }, {});

  return (
    <div className="min-h-screen">
      <SeoHead
        {...PAGE_SEO.projects}
        jsonLd={[
          organizationSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
          ]),
        ]}
      />
      <Navigation />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-10">
            <p className="eyebrow mb-6">Work & possibilities</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {String(merged.heroTitle ?? 'Digital work built for')} <span className="gradient-text">{String(merged.heroAccent ?? 'real use.')}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {String(merged.heroDescription ?? 'Explore live commerce experiences, company websites, customer portals, and operational tools designed and delivered by A TECH.')}
            </p>
          </div>

          {isLoading && <p className="text-center text-muted-foreground">Loading projects...</p>}
          {error && <p className="text-center text-red-500">Failed to load projects.</p>}

          {!isLoading && !error && (
            projects.length === 0 ? (
              <div className="grid gap-5 md:grid-cols-3">
                {exampleEngagements.map((item) => (
                  <article key={item.title} className="rounded-[1.5rem] border border-white/10 bg-card/65 p-7 text-left">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">{item.label}</p>
                    <h2 className="mt-5 text-2xl font-semibold">{item.title}</h2>
                    <p className="mt-4 leading-7 text-muted-foreground">{item.text}</p>
                    <Button asChild variant="outline" className="mt-7 rounded-full border-white/15 bg-transparent hover:bg-white/10 hover:text-foreground">
                      <Link to="/contact">Discuss a similar project</Link>
                    </Button>
                  </article>
                ))}
              </div>
            ) : (
              <div>
                <div className="mb-4 flex items-center gap-3 text-sm font-medium text-muted-foreground md:hidden">
                  <span>Swipe to explore projects</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
                  <span aria-hidden="true" className="animate-pulse text-primary">•••</span>
                </div>
                <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
                {projects.map((p) => (
                  <Card key={p.slug} className="group flex h-full min-w-[86vw] snap-center flex-col overflow-hidden border-white/10 p-0 shadow-xl shadow-black/10 transition-colors hover:border-primary/50 sm:min-w-[68vw] md:min-w-0">
                    <Link to={`/projects/${p.slug}`} className="block overflow-hidden" aria-label={`View ${p.title} project`}>
                      <LiveProjectThumbnail
                        title={p.title}
                        websiteUrl={p.websiteUrl}
                        cover={p.cover}
                        className="rounded-none transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <Link to={`/projects/${p.slug}`} className="flex-1 block">
                        <h3 className="text-xl font-bold mb-2 transition-colors hover:text-primary">{p.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{p.summary}</p>
                      {p.tags && p.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map((t) => (
                            <span key={t} className="text-xs bg-card border border-border rounded px-2 py-1">{t}</span>
                          ))}
                        </div>
                      )}
                      </Link>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {user && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => toggleFavoriteMutation.mutate(p.slug)}
                            disabled={toggleFavoriteMutation.isPending}
                          >
                            {favorites.includes(p.slug) ? 'Remove Favorite' : 'Add to Favorites'}
                          </Button>
                        )}
                        <ProjectVisitButton url={p.websiteUrl} />
                      </div>
                    </div>
                  </Card>
                ))}
                </div>
              </div>
            )
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;
