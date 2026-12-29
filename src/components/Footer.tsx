import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import SiteLogo from '@/components/SiteLogo';

const Footer = () => {
  const companyLinks = [
    { label: 'About', href: '/about' },
    { label: 'Work', href: '/projects' },
    { label: 'Industries', href: '/industries' },
    { label: 'Insights', href: '/blog' },
    { label: 'FAQs', href: '/faqs' },
  ];

  const serviceLinks = [
    { label: 'Web development', href: '/services/web-development' },
    { label: 'Custom software', href: '/services/custom-software-development' },
    { label: 'Mobile applications', href: '/services/mobile-app-development' },
    { label: 'ERP systems', href: '/services/erp-systems' },
    { label: 'AI and automation', href: '/services/ai-solutions' },
  ];

  return (
    <footer className="section-rule bg-[#090f1a]">
      <div className="site-container py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.65fr_0.8fr_1fr]">
          <div>
            <SiteLogo textClassName="text-2xl font-semibold text-foreground" />
            <p className="mt-5 max-w-sm leading-7 text-muted-foreground">
              Websites, applications, and custom systems designed around how your business works.
            </p>
            <ButtonLink />
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">Company</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}><Link to={link.href} className="text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">Services</h2>
            <ul className="mt-5 space-y-3">
              <li><Link to="/software" className="text-muted-foreground transition-colors hover:text-foreground">Custom software</Link></li>
              {serviceLinks.map((link) => (
                <li key={link.href}><Link to={link.href} className="text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">Contact</h2>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <a href="mailto:support@atechleb.com" className="flex items-start gap-3 transition-colors hover:text-foreground">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>support@atechleb.com</span>
              </a>
              <a href="tel:+96176349746" className="flex items-start gap-3 transition-colors hover:text-foreground">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>+961 76 349 746</span>
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>Beirut, Lebanon<br />Working worldwide</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} A TECH. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/login" className="hover:text-foreground">Client login</Link>
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/cookies" className="hover:text-foreground">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ButtonLink = () => (
  <Link to="/contact" className="mt-7 inline-flex rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/10">
    Start a project
  </Link>
);

export default Footer;
