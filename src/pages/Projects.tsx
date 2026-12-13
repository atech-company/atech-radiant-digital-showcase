import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { PAGE_SEO } from '@/lib/seo';
import { breadcrumbSchema, organizationSchema } from '@/lib/schema';
import { Card } from '@/components/ui/card';
import { usePageContent, useProjectsList } from '@/hooks/use-content';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { getFavorites, toggleFavorite } from '@/lib/favorites';
import { useState } from 'react';
import ProjectVisitButton from '@/components/ProjectVisitButton';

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
  const [, setVersion] = useState(0);
  const projects = data?.projects ?? [];
  const favorites = user ? getFavorites(user.id) : [];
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
              {String(merged.heroDescription ?? 'Published case studies appear here as they are approved. These examples show the kinds of business challenges A TECH can take from idea to launch.')}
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <Card key={p.slug} className="p-6 h-full transition-colors hover:border-primary/50 flex flex-col">
                    <Link to={`/projects/${p.slug}`} className="flex-1 block">
                      {p.cover && (
                        <img src={p.cover} alt={p.title} className="w-full h-40 object-cover rounded mb-4" />
                      )}
                      <h3 className="text-xl font-bold mb-2">{p.title}</h3>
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
                          onClick={() => {
                            toggleFavorite(user.id, p.slug);
                            setVersion((v) => v + 1);
                          }}
                        >
                          {favorites.includes(p.slug) ? 'Remove Favorite' : 'Add to Favorites'}
                        </Button>
                      )}
                      <ProjectVisitButton url={p.websiteUrl} />
                    </div>
                  </Card>
                ))}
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
