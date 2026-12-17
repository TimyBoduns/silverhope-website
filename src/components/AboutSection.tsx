import { ArrowRight } from 'lucide-react';
import { BUSINESS, PROCESS_STEPS, SERVICE_AREAS } from '../data/siteData';
import type { PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  expanded?: boolean;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function AboutSection({ expanded = false, onNavigate }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-20 text-[#111316] sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Editorial copy */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#B24009]">About SilverHope</p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold uppercase leading-[1.02] tracking-[0.01em] text-[#0D0F12]"
              >
                Practical Metalwork Built Directly With You
              </h2>

              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#3B424B] max-w-[65ch]">
                <p>
                  {BUSINESS.name} is an individually owned welding and metal fabrication business
                  based in {BUSINESS.locationFull}. We serve homeowners, builders, shop owners, and
                  businesses across Ijede, Ikorodu, and surrounding areas of Lagos State.
                </p>
                <p>
                  Because every job is handled directly without layers of middlemen, your
                  measurements, design preferences, security needs, and finishing choices are
                  understood from the first conversation to final fitting.
                </p>
                {expanded && (
                  <p>
                    Whether fabricating a double entrance gate for a residential compound, building
                    a reinforced steel security door, welding a tubular water tank stand, or
                    repairing worn hinges and damaged joints, our focus remains straightforward:
                    careful fitting, solid welds, and clean, dependable finishing.
                  </p>
                )}
              </div>

              {/* Quiet structured facts row — zero fabricated metrics */}
              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E1E5EA] pt-7 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-[#66707C]">Ownership</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0D0F12]">
                    Individually Owned Business
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#66707C]">Base &amp; Service Area</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0D0F12]">
                    Ijede, Ikorodu &amp; Lagos State
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#66707C]">Core Focus</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0D0F12]">
                    Gates, Security Doors &amp; Steelwork
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#66707C]">Direct Contact</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0D0F12] tabular-nums">
                    {BUSINESS.phoneDisplay}
                  </dd>
                </div>
              </dl>
            </div>

            {!expanded && (
              <div className="mt-8 pt-2">
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0D0F12] underline decoration-[#C84B0E] decoration-2 underline-offset-4 transition-colors hover:text-[#B24009]"
                >
                  More about SilverHope
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Real installed gate photograph */}
          <figure className="flex flex-col lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#14171C] lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <SafeImage
                src="/assets/aistudio/IMG-20261216-WA0044_eee24fd9.jpg"
                alt="Installed heavy-duty textured charcoal-black double entrance gate with gold rosettes and spear finials built by SilverHope"
                width={810}
                height={1080}
                className="h-full w-full object-cover object-center"
                fallbackLabel="Textured charcoal-black double entrance gate"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#66707C]">
              Installed textured charcoal-black double entrance gate with gold-painted accents ·
              SilverHope
            </figcaption>
          </figure>
        </div>

        {/* Expanded About Page content */}
        {expanded && (
          <>
            {/* Two-photo workshop showcase */}
            <div className="mt-20 grid grid-cols-1 gap-6 border-t border-[#E1E5EA] pt-16 md:grid-cols-12">
              <figure className="md:col-span-7">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#14171C]">
                  <SafeImage
                    src="/assets/aistudio/IMG-20261216-WA0032_a9f7c1f8.jpg"
                    alt="Textured metallic silver double entrance gate with dark charcoal panels and gold handles"
                    width={1080}
                    height={810}
                    className="h-full w-full object-cover object-center"
                    fallbackLabel="Metallic silver double entrance gate"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#66707C]">
                  Metallic silver double entrance gate with contrasting dark panels and pedestrian
                  wicket door.
                </figcaption>
              </figure>
              <figure className="md:col-span-5">
                <div className="aspect-[4/3] md:aspect-auto md:h-[calc(100%-2rem)] overflow-hidden rounded-sm bg-[#14171C]">
                  <SafeImage
                    src="/assets/aistudio/IMG-20261216-WA0030_ee96c03d.jpg"
                    alt="Charcoal steel security door with five curved copper-toned horizontal recessed panels"
                    width={810}
                    height={1080}
                    className="h-full w-full object-cover object-center"
                    fallbackLabel="Charcoal and copper-tone security door"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#66707C]">
                  Charcoal and copper-tone steel security door with curved recessed panels.
                </figcaption>
              </figure>
            </div>

            {/* How we work */}
            <div className="mt-20 border-t border-[#E1E5EA] pt-16">
              <p className="text-sm font-semibold text-[#B24009]">How We Work</p>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase text-[#0D0F12]">
                From First Message to Finished Steel
              </h3>
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.index} className="border-t border-[#C4CBD3] pt-5">
                    <span className="font-display text-xl font-bold text-[#B24009] tabular-nums">
                      {step.index}.
                    </span>
                    <h4 className="mt-2 font-display text-2xl font-semibold uppercase text-[#0D0F12]">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B535D]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Service area */}
            <div className="mt-20 border border-[#E1E5EA] bg-[#F4F6F8] p-8 sm:p-10 rounded-sm">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <p className="text-sm font-semibold text-[#B24009]">Service Coverage</p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase text-[#0D0F12]">
                    Serving Ijede, Ikorodu &amp; Beyond
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B535D]">
                    Based in {BUSINESS.locationFull}. Contact us to confirm site visits,
                    measurements, and delivery for projects elsewhere in Lagos State.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SERVICE_AREAS.map((area) => (
                      <li
                        key={area}
                        className="border-b border-[#D6DCE2] pb-2.5 text-sm font-medium text-[#111316]"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <a
                      href="#/contact#quote"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact', 'quote');
                      }}
                      className="btn-orange inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-sm px-6 py-2.5 text-sm font-semibold"
                    >
                      Request a Quote
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
