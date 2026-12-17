import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/siteData';
import type { PageRoute, ProjectCategory } from '../types';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  expanded?: boolean;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onRequestServiceQuote: (serviceName: string) => void;
  onViewCategory?: (category: ProjectCategory) => void;
}

/**
 * Clean architectural line diagrams for services without a dedicated uploaded photograph,
 * avoiding any misrepresentation of unrelated stock images.
 */
function ServiceDraftingGraphic({ serviceId }: { serviceId: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#14171C] p-8"
    >
      <svg
        viewBox="0 0 240 150"
        fill="none"
        className="h-full max-h-[150px] w-full max-w-[240px] text-[#C4CBD3]"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {serviceId === 'window-burglar-proofing' && (
          <>
            <rect x="30" y="18" width="180" height="114" strokeWidth="2.5" />
            <rect x="40" y="28" width="160" height="94" stroke="#66707C" />
            <line x1="72" y1="18" x2="72" y2="132" />
            <line x1="104" y1="18" x2="104" y2="132" />
            <line x1="136" y1="18" x2="136" y2="132" />
            <line x1="168" y1="18" x2="168" y2="132" />
            <line x1="30" y1="56" x2="210" y2="56" stroke="#F06E2B" />
            <line x1="30" y1="94" x2="210" y2="94" stroke="#F06E2B" />
          </>
        )}
        {serviceId === 'staircase-railings' && (
          <>
            <polyline points="24,126 68,126 68,98 112,98 112,70 156,70 156,42 216,42" stroke="#66707C" />
            <line x1="28" y1="86" x2="160" y2="16" stroke="#F06E2B" strokeWidth="2.5" />
            <line x1="160" y1="16" x2="216" y2="16" stroke="#F06E2B" strokeWidth="2.5" />
            <line x1="46" y1="77" x2="46" y2="126" />
            <line x1="90" y1="53" x2="90" y2="98" />
            <line x1="134" y1="30" x2="134" y2="70" />
            <line x1="180" y1="16" x2="180" y2="42" />
            <line x1="204" y1="16" x2="204" y2="42" />
          </>
        )}
        {serviceId === 'roofing-structures' && (
          <>
            <polygon points="20,104 120,24 220,104" strokeWidth="2.5" />
            <line x1="120" y1="24" x2="120" y2="104" stroke="#F06E2B" />
            <line x1="70" y1="64" x2="70" y2="104" />
            <line x1="170" y1="64" x2="170" y2="104" />
            <line x1="70" y1="104" x2="120" y2="24" stroke="#66707C" />
            <line x1="170" y1="104" x2="120" y2="24" stroke="#66707C" />
            <line x1="36" y1="104" x2="36" y2="134" strokeWidth="2.5" />
            <line x1="204" y1="104" x2="204" y2="134" strokeWidth="2.5" />
          </>
        )}
        {serviceId === 'industrial-welding' && (
          <>
            <rect x="24" y="28" width="192" height="14" strokeWidth="2" />
            <rect x="24" y="108" width="192" height="14" strokeWidth="2" />
            <line x1="56" y1="42" x2="56" y2="108" />
            <line x1="120" y1="42" x2="120" y2="108" stroke="#F06E2B" strokeWidth="2" />
            <line x1="184" y1="42" x2="184" y2="108" />
            <line x1="56" y1="42" x2="120" y2="108" stroke="#66707C" />
            <line x1="184" y1="42" x2="120" y2="108" stroke="#66707C" />
          </>
        )}
        {serviceId === 'general-welding-repairs' && (
          <>
            <rect x="26" y="48" width="84" height="54" strokeWidth="2" />
            <rect x="130" y="48" width="84" height="54" strokeWidth="2" />
            <rect x="102" y="38" width="36" height="74" stroke="#F06E2B" strokeWidth="2" />
            <line x1="110" y1="54" x2="130" y2="54" />
            <line x1="110" y1="75" x2="130" y2="75" />
            <line x1="110" y1="96" x2="130" y2="96" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ServicesSection({
  expanded = false,
  onNavigate,
  onRequestServiceQuote,
  onViewCategory,
}: ServicesSectionProps) {
  if (!expanded) {
    return (
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-t border-[#242B35] bg-[#111419] py-20 text-white sm:py-24 lg:py-28 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F06E2B]">Our Services</p>
              <h2
                id="services-heading"
                className="text-silver-metal mt-3 font-display text-[clamp(2.2rem,5vw,3.35rem)] font-bold uppercase leading-[1] tracking-[0.015em]"
              >
                Welding &amp; Fabrication Capabilities
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#C6CDD6]">
                Complete residential and commercial metalwork in Ijede, Ikorodu, and across Lagos
                State—built to your site measurements and design requirements.
              </p>
            </div>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 underline decoration-[#F06E2B] decoration-2 underline-offset-4 transition-colors hover:text-[#F06E2B]"
            >
              View full service details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Precision hairline-bordered 8-service matrix */}
          <div className="mt-12 grid grid-cols-1 gap-px border border-[#242A33] bg-[#242A33] sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-[#12151A] p-6 sm:p-7 transition-colors duration-200 hover:bg-[#181C23]"
              >
                <div>
                  <span className="font-display text-lg font-bold text-[#F06E2B] tabular-nums">
                    {service.index}.
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold uppercase leading-tight text-white">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4CBD3]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#222730]">
                  <button
                    type="button"
                    onClick={() => onRequestServiceQuote(service.name)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#E1E5EA] transition-colors duration-150 group-hover:text-[#F06E2B]"
                  >
                    Request a quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Detailed welding and fabrication services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="max-w-2xl text-sm text-[#4B535D]">
          Photographs shown below feature actual SilverHope workshop pieces; additional services
          are represented with schematic illustrations and fabricated to your project specifications.
        </p>

        <div className="mt-12 divide-y divide-[#E1E5EA] border-y border-[#E1E5EA]">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E1E5EA] bg-[#14171C]">
                  {service.image ? (
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt ?? service.name}
                      className="h-full w-full object-cover object-center"
                      fallbackLabel={service.name}
                    />
                  ) : (
                    <ServiceDraftingGraphic serviceId={service.id} />
                  )}
                </div>
                {service.image && (
                  <p className="mt-2 text-xs text-[#66707C]">Actual SilverHope work sample</p>
                )}
              </div>

              <div className="lg:col-span-7">
                <span className="font-display text-lg font-bold text-[#B24009] tabular-nums">
                  {service.index}.
                </span>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase text-[#0D0F12]">
                  {service.name}
                </h2>
                <p className="mt-4 max-w-[65ch] text-[15px] sm:text-base leading-relaxed text-[#3B424B]">
                  {service.fullDescription}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#66707C]">Typical Work</p>
                  <p className="mt-1.5 text-sm text-[#111316]">
                    {service.applications.join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onRequestServiceQuote(service.name)}
                    className="btn-orange inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-sm px-6 py-2.5 text-sm font-semibold"
                  >
                    Request a Quote
                  </button>
                  {service.relatedCategory && onViewCategory && (
                    <button
                      type="button"
                      onClick={() => onViewCategory(service.relatedCategory!)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0D0F12] underline decoration-[#C4CBD3] underline-offset-4 transition-colors hover:decoration-[#C84B0E]"
                    >
                      View related photos
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Process overview */}
        <div className="mt-20">
          <p className="text-sm font-semibold text-[#B24009]">Process</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold uppercase text-[#0D0F12]">
            How Every Project Moves Forward
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.index} className="border-t border-[#C4CBD3] pt-5">
                <span className="font-display text-xl font-bold text-[#B24009] tabular-nums">
                  {step.index}.
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold uppercase text-[#0D0F12]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B535D]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
