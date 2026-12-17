import { BUSINESS, NAV_ITEMS, SERVICES, buildWhatsAppUrl } from '../data/siteData';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onRequestServiceQuote: (serviceName: string) => void;
}

export function Footer({ onNavigate, onRequestServiceQuote }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#242B35] bg-[#080A0C] text-[#C6CDD6]">
      <div aria-hidden="true" className="divider-silver h-px w-full" />
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-silver-metal inline-block font-display text-3xl font-bold tracking-[0.09em]"
            >
              SILVERHOPE
            </a>
            <p className="mt-2 text-sm font-medium text-[#F06E2B]">{BUSINESS.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#99A3AE]">
              An individually owned welding and metal fabrication business serving homes,
              property owners, and businesses in {BUSINESS.locationFull}.
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/contact#quote"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact', 'quote');
                  }}
                  className="transition-colors duration-150 hover:text-white"
                >
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onRequestServiceQuote(service.name)}
                    className="text-left transition-colors duration-150 hover:text-white"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-white">
              Contact
            </h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic">
              <p className="text-[#C4CBD3]">{BUSINESS.locationFull}</p>
              <p>
                <a
                  href={BUSINESS.telHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  Tel: {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl('Hello SilverHope, I would like to discuss a welding project.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-white"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {BUSINESS.email}
                </a>
              </p>
            </address>

            <div className="mt-6 border-t border-[#1E232B] pt-4">
              <p className="text-xs font-medium text-[#E1E5EA]">Social Channels</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#99A3AE]">
                <a
                  href={buildWhatsAppUrl('Hello SilverHope!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C4CBD3] underline underline-offset-4 transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
                <span aria-hidden="true">·</span>
                <span>Facebook (Coming soon)</span>
                <span aria-hidden="true">·</span>
                <span>Instagram (Coming soon)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#1E232B] pt-6 text-xs text-[#99A3AE] sm:flex-row sm:items-center">
          <p className="tabular-nums">&copy; {year} {BUSINESS.name}. All rights reserved.</p>
          <p>Welding &amp; Metal Fabrication · {BUSINESS.locationShort}</p>
        </div>
      </div>
    </footer>
  );
}
