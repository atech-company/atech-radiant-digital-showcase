import { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import { Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import { AuthProvider } from '@/hooks/use-auth';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Software = lazy(() => import('./pages/Software'));
const Industries = lazy(() => import('./pages/Industries'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const FAQs = lazy(() => import('./pages/FAQs'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const CmsGate = lazy(() => import('./pages/CmsGate'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Legal = lazy(() => import('./pages/Legal'));
const ChatbotWidget = lazy(() => import('@/components/ChatbotWidget'));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-background" role="status" aria-label="Loading page">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-primary" />
  </div>
);

const DeferredChatbot = () => {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('atech:close-ai', close);
    return () => window.removeEventListener('atech:close-ai', close);
  }, []);

  const togglePanel = () => {
    if (!open) {
      setHasOpened(true);
      window.dispatchEvent(new Event('atech:close-whatsapp'));
    }
    setOpen(!open);
  };

  return (
    <>
      {hasOpened && (
        <Suspense fallback={open && <span className="fixed bottom-[calc(7.5rem+env(safe-area-inset-bottom))] right-3 z-50 rounded-lg bg-card px-4 py-3 text-sm sm:bottom-40 sm:right-5" role="status">Loading chat…</span>}>
          <ChatbotWidget open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
      <Button
        className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] right-3 z-50 size-11 rounded-full border border-white/15 bg-card p-0 text-primary shadow-lg hover:bg-muted sm:bottom-5 sm:right-5 sm:size-14"
        onClick={togglePanel}
        aria-label="Open A TECH chat"
        aria-expanded={open}
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </Button>
    </>
  );
};

const App = ({ queryClient }: { queryClient: QueryClient }) => (
  <QueryClientProvider client={queryClient}>
      <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/home" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/portfolio" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="/portfolio/:slug" element={<ProjectDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/software" element={<Software />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/faqs" element={<FAQs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/cms" element={<CmsGate />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/privacy" element={<Legal document="privacy" />} />
              <Route path="/terms" element={<Legal document="terms" />} />
              <Route path="/cookies" element={<Legal document="cookies" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <DeferredChatbot />
          <WhatsAppFloatingButton />
      </AuthProvider>
  </QueryClientProvider>
);

export default App;
