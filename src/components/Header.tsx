import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_ITEMS, buildWhatsAppUrl } from '../data/siteData';
import type { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    route: PageRoute,
    sectionId?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const isSolid = scrolled || mobileOpen || activeRoute !== 'home';

  return (
    <header
      className={`sticky top-0 z-40 h-16 transition-[background-color,border-color,box-shadow] duration-200 ${
        isSolid
          ? 'bg-[#090B0E]/96 backdrop-blur-md border-b border-[#282F3A] shadow-[0_12px_32px_-18px_rgba(0,0,0,0.9)]'
          : 'bg-[#0B0D10]/78 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line metallic silver wordmark */}
        <a
          href="#/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="text-silver-metal font-display text-[1.65rem] font-bold tracking-[0.09em] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
          aria-label="SilverHope Home"
        >
          SILVERHOPE
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1 text-sm font-medium tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-[#C6CDD6] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[3px] h-[2px] origin-left transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100 bg-[#F06E2B]'
                      : 'scale-x-0 bg-[#C6CDD6]/70 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary orange action (desktop) + mobile menu toggle */}
        <div className="flex items-center shrink-0">
          <a
            href="#/contact#quote"
            onClick={(e) => handleNavClick(e, activeRoute === 'home' ? 'home' : 'contact', 'quote')}
            className="btn-orange hidden md:inline-flex min-h-[40px] items-center justify-center rounded-sm px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Request a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#282F3A] bg-[#111419]/80 text-[#E8ECF0] transition-colors duration-150 hover:border-[#4F5968] hover:bg-[#181C23]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-width accessible mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="animate-modal-fade md:hidden fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-[#282F3A] bg-[#090B0E]/98 backdrop-blur-md px-5 pb-8 pt-4"
        >
          <div>
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[54px] items-center justify-between border-b border-[#1A2029] font-display text-2xl font-semibold uppercase tracking-[0.04em] transition-colors ${
                      isActive ? 'text-[#F06E2B]' : 'text-[#E1E5EA] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-sans text-xs font-medium normal-case tracking-normal text-[#9AA4B0]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href="#/contact#quote"
                onClick={(e) =>
                  handleNavClick(e, activeRoute === 'home' ? 'home' : 'contact', 'quote')
                }
                className="btn-orange inline-flex min-h-[50px] w-full items-center justify-center rounded-sm px-5 py-3 text-base font-semibold"
              >
                Request a Quote
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS.telHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#282F3A] bg-[#111419] px-3 py-2 text-sm font-medium text-[#E1E5EA] hover:border-[#4F5968]"
                >
                  <Phone className="h-4 w-4 text-[#F06E2B]" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl('Hello SilverHope, I would like to make an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#282F3A] bg-[#111419] px-3 py-2 text-sm font-medium text-[#E1E5EA] hover:border-[#4F5968]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#1A2029] pt-5 text-xs text-[#9AA4B0]">
            <p className="font-medium text-[#C6CDD6]">{BUSINESS.tagline}</p>
            <p className="mt-1">{BUSINESS.locationShort} · {BUSINESS.phoneDisplay}</p>
          </div>
        </div>
      )}
    </header>
  );
}
