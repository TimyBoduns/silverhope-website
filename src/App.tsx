import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { PageBanner } from './components/PageBanner';
import { ProjectsSection } from './components/ProjectsSection';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { PAGE_META } from './data/siteData';
import type {
  PageRoute,
  PortfolioFilter,
  ProjectCategory,
  ProjectItem,
  QuotePrefill,
} from './types';

function parseHashRoute(): { route: PageRoute; sectionId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw || raw === '/') return { route: 'home' };

  const [pathPart, anchorPart] = raw.split('#');
  const routeMap: Record<string, PageRoute> = {
    home: 'home',
    about: 'about',
    services: 'services',
    projects: 'projects',
    contact: 'contact',
  };

  if (routeMap[pathPart]) {
    return { route: routeMap[pathPart], sectionId: anchorPart || undefined };
  }

  // Handle direct in-page anchors like #quote or #testimonials on the home view
  if (['quote', 'why-choose', 'testimonials'].includes(pathPart)) {
    return { route: 'home', sectionId: pathPart };
  }

  return { route: 'home' };
}

function updateSeoMetadata(route: PageRoute) {
  const meta = PAGE_META[route];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => parseHashRoute().route);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    items: ProjectItem[];
    index: number;
  } | null>(null);

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = useCallback((sectionId?: string) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' });
        }
      }, 40);
    });
  }, []);

  const navigate = useCallback(
    (route: PageRoute, sectionId?: string) => {
      const nextHash =
        route === 'home'
          ? sectionId
            ? `#${sectionId}`
            : '#/'
          : sectionId
            ? `#/${route}#${sectionId}`
            : `#/${route}`;

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      setActiveRoute(route);
      scrollToSection(sectionId);
    },
    [scrollToSection]
  );

  useEffect(() => {
    const initial = parseHashRoute();
    if (initial.sectionId) {
      scrollToSection(initial.sectionId);
    }

    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setActiveRoute(parsed.route);
      scrollToSection(parsed.sectionId);
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, [scrollToSection]);

  useEffect(() => {
    updateSeoMetadata(activeRoute);
  }, [activeRoute]);

  const handleRequestServiceQuote = useCallback(
    (serviceName: string) => {
      setQuotePrefill({
        service: serviceName,
        nonce: Date.now(),
      });
      navigate(activeRoute === 'home' ? 'home' : 'contact', 'quote');
    },
    [activeRoute, navigate]
  );

  const handleEnquireSimilar = useCallback(
    (project: ProjectItem) => {
      setLightboxState(null);
      setQuotePrefill({
        service: project.relatedService,
        description: `I would like a quote for a design similar to "${project.title}" (${project.primaryCategory}).\n\nApproximate dimensions / quantity: \nLocation: `,
        nonce: Date.now(),
      });
      navigate(activeRoute === 'home' ? 'home' : 'contact', 'quote');
    },
    [activeRoute, navigate]
  );

  const handleSelectProject = useCallback((project: ProjectItem, visibleList: ProjectItem[]) => {
    const index = visibleList.findIndex((item) => item.id === project.id);
    setLightboxState({
      items: visibleList,
      index: index >= 0 ? index : 0,
    });
  }, []);

  const handleViewCategory = useCallback(
    (category: ProjectCategory) => {
      setPortfolioFilter(category);
      navigate('projects');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#0B0D10] text-[#111316]">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('main-content');
          if (main) {
            main.setAttribute('tabindex', '-1');
            main.focus({ preventScroll: false });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#C84B0E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header activeRoute={activeRoute} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {activeRoute === 'home' && (
          <>
            <HeroSection onNavigate={navigate} />
            <AboutSection onNavigate={navigate} />
            <ServicesSection
              onNavigate={navigate}
              onRequestServiceQuote={handleRequestServiceQuote}
            />
            <ProjectsSection
              activeFilter={portfolioFilter}
              onFilterChange={setPortfolioFilter}
              onSelectProject={handleSelectProject}
              onNavigate={navigate}
            />
            <WhyChooseSection />
            <TestimonialsSection />
            <QuoteSection prefill={quotePrefill} />
            <ContactSection />
          </>
        )}

        {activeRoute === 'about' && (
          <>
            <PageBanner
              breadcrumb="About"
              title="About SilverHope"
              lead="An individually owned welding and metal fabrication brand serving Ijede, Ikorodu, and surrounding areas of Lagos State."
              onNavigate={navigate}
            />
            <AboutSection expanded onNavigate={navigate} />
            <WhyChooseSection />
            <ContactSection />
          </>
        )}

        {activeRoute === 'services' && (
          <>
            <PageBanner
              breadcrumb="Services"
              title="Welding & Fabrication Services"
              lead="Eight core metalwork services—from reinforced security doors and entrance gates to structural welding and general repairs."
              onNavigate={navigate}
            />
            <ServicesSection
              expanded
              onNavigate={navigate}
              onRequestServiceQuote={handleRequestServiceQuote}
              onViewCategory={handleViewCategory}
            />
            <QuoteSection prefill={quotePrefill} />
          </>
        )}

        {activeRoute === 'projects' && (
          <>
            <PageBanner
              breadcrumb="Projects"
              title="Our Projects"
              lead="Browse genuine photographs of SilverHope entrance gates, decorative gates, security doors, custom steel fabrication, and welding work."
              onNavigate={navigate}
            />
            <ProjectsSection
              expanded
              activeFilter={portfolioFilter}
              onFilterChange={setPortfolioFilter}
              onSelectProject={handleSelectProject}
            />
            <QuoteSection prefill={quotePrefill} />
          </>
        )}

        {activeRoute === 'contact' && (
          <>
            <PageBanner
              breadcrumb="Contact"
              title="Contact & Request a Quote"
              lead="Get in touch directly via WhatsApp, phone call, or email, or build a prefilled quotation enquiry for your next welding project."
              onNavigate={navigate}
            />
            <ContactSection />
            <QuoteSection prefill={quotePrefill} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} onRequestServiceQuote={handleRequestServiceQuote} />

      {showBackToTop && !lightboxState && (
        <button
          type="button"
          onClick={() => scrollToSection()}
          aria-label="Scroll back to top"
          className="animate-modal-fade fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#323A47] bg-[#0B0D10]/92 text-[#E8ECF0] shadow-lg backdrop-blur-sm transition-colors duration-150 hover:border-[#F06E2B] hover:bg-[#CE4B0A] hover:text-white"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {lightboxState && (
        <Lightbox
          items={lightboxState.items}
          currentIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(index) =>
            setLightboxState((prev) => (prev ? { ...prev, index } : null))
          }
          onEnquireSimilar={handleEnquireSimilar}
        />
      )}
    </div>
  );
}
