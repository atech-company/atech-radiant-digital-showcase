import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import SiteLogo from '@/components/SiteLogo';

const routePreloads: Record<string, () => Promise<unknown>> = {
  '/services': () => import('@/pages/Services'),
  '/software': () => import('@/pages/Software'),
  '/industries': () => import('@/pages/Industries'),
  '/projects': () => import('@/pages/Projects'),
  '/about': () => import('@/pages/About'),
  '/blog': () => import('@/pages/Blog'),
  '/contact': () => import('@/pages/Contact'),
  '/login': () => import('@/pages/Login'),
  '/dashboard': () => import('@/pages/Dashboard'),
};

const preloadRoute = (href: string) => routePreloads[href]?.();

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location.pathname]);

  const navItems = [
    { name: 'Services', href: '/services' },
    { name: 'Software', href: '/software' },
    { name: 'Industries', href: '/industries' },
    { name: 'Work', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Insights', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled || isOpen
          ? 'border-b border-white/10 bg-background/90 backdrop-blur-xl'
          : 'bg-transparent'
      )}
    >
      <div className="site-container">
        <div className="flex h-16 items-center justify-between sm:h-20">
          <Link to="/" aria-label="A TECH home">
            <SiteLogo textClassName="text-xl font-semibold tracking-[-0.03em] text-foreground" />
          </Link>

          <div className="hidden items-center gap-5 xl:flex">
            {navItems.map((item) => {
              const active = location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    'text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                    active && 'text-foreground'
                  )}
                  onMouseEnter={() => void preloadRoute(item.href)}
                  onFocus={() => void preloadRoute(item.href)}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 xl:flex">
            {user ? (
              <>
                <Button asChild variant="ghost" className="rounded-full text-muted-foreground hover:text-foreground">
                  <Link to="/dashboard">Client dashboard</Link>
                </Button>
                <Button onClick={handleLogout} variant="ghost" className="rounded-full text-muted-foreground">Logout</Button>
              </>
            ) : (
              <Button asChild variant="ghost" className="rounded-full text-muted-foreground hover:text-foreground">
                <Link to="/login" onMouseEnter={() => void preloadRoute('/login')} onFocus={() => void preloadRoute('/login')}>Client login</Link>
              </Button>
            )}
            <Button asChild className="rounded-full px-6 font-semibold">
              <Link to="/contact" onMouseEnter={() => void preloadRoute('/contact')} onFocus={() => void preloadRoute('/contact')}>Start a project</Link>
            </Button>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/10 text-foreground xl:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {isOpen && (
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 py-3 sm:max-h-[calc(100dvh-5rem)] sm:py-5 xl:hidden">
            <div className="grid gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground sm:py-3 sm:text-lg"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-4 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
              <Button asChild variant="outline" className="rounded-full border-white/15 bg-transparent">
                <Link to={user ? '/dashboard' : '/login'}>{user ? 'Client dashboard' : 'Client login'}</Link>
              </Button>
              <Button asChild className="rounded-full">
                <Link to="/contact">Start a project</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
