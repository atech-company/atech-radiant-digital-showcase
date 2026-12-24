import { Button } from '@/components/ui/button';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHomeContent } from '@/hooks/use-content';
import { COMPANY_EMAIL } from '@/lib/seo';

const ContactCTA = () => {
  const { data: home } = useHomeContent();
  const phone = String((home as Record<string, unknown>)?.contactPhone ?? '+961 76 349 746');
  const email = COMPANY_EMAIL;
  const whatsapp = String((home as Record<string, unknown>)?.contactWhatsapp ?? '96176349746').replace(/[^0-9]/g, '');

  return (
    <section className="section-rule py-24 md:py-32">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground md:px-12 md:py-16 lg:px-16">
          <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] opacity-65">Have something in mind?</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] md:text-6xl">
                Let’s make the next version of your business work better.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 opacity-75">
                Tell us what you are trying to improve. We will help you clarify the right approach and the most useful first step.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-full bg-background px-7 text-foreground hover:bg-background/90">
                  <Link to="/contact">Start a conversation</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-background/20 bg-transparent px-7 text-primary-foreground hover:bg-background/10 hover:text-primary-foreground">
                  <Link to="/services">See our services</Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-3">
              <a href={`mailto:${email}`} className="flex items-center gap-4 rounded-2xl border border-background/15 bg-background/10 p-4 transition-colors hover:bg-background/15">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-foreground"><Mail className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-sm opacity-65">Email</span><span className="break-all font-semibold">{email}</span></span>
              </a>
              <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`} className="flex items-center gap-4 rounded-2xl border border-background/15 bg-background/10 p-4 transition-colors hover:bg-background/15">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-foreground"><Phone className="h-5 w-5" /></span>
                <span><span className="block text-sm opacity-65">Call</span><span className="font-semibold">{phone}</span></span>
              </a>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-background/15 bg-background/10 p-4 transition-colors hover:bg-background/15">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-foreground"><MessageCircle className="h-5 w-5" /></span>
                <span><span className="block text-sm opacity-65">WhatsApp</span><span className="font-semibold">Chat with A TECH</span></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
