import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS, buildWhatsAppUrl } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function ContactSection() {
  const quickWhatsAppHref = buildWhatsAppUrl(
    'Hello SilverHope, I found your website and would like to enquire about welding/metal fabrication services.'
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F4F6F8] py-20 text-[#111316] sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Contact details & actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#B24009]">Contact</p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold uppercase leading-[1.02] tracking-[0.01em] text-[#0D0F12]"
              >
                Speak Directly With SilverHope
              </h2>
              <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#4B535D]">
                Reach out by WhatsApp, telephone, or email to discuss a new installation, custom
                metalwork, or a welding repair in {BUSINESS.locationShort} and surrounding areas.
              </p>

              <dl className="mt-8 divide-y divide-[#D6DCE2] border-y border-[#D6DCE2] text-sm">
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#66707C]">Business</dt>
                  <dd className="font-semibold text-[#0D0F12] sm:col-span-2">
                    {BUSINESS.name} · Individually Owned
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#66707C]">Location</dt>
                  <dd className="text-[#0D0F12] sm:col-span-2">{BUSINESS.locationFull}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#66707C]">Telephone</dt>
                  <dd className="sm:col-span-2">
                    <a
                      href={BUSINESS.telHref}
                      className="font-semibold text-[#0D0F12] tabular-nums underline decoration-[#C4CBD3] underline-offset-4 hover:decoration-[#C84B0E]"
                    >
                      {BUSINESS.phoneDisplay} ({BUSINESS.phoneRaw})
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#66707C]">WhatsApp</dt>
                  <dd className="sm:col-span-2">
                    <a
                      href={quickWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0D0F12] tabular-nums underline decoration-[#C4CBD3] underline-offset-4 hover:decoration-[#C84B0E]"
                    >
                      {BUSINESS.whatsappDisplay}
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#66707C]">Email</dt>
                  <dd className="sm:col-span-2">
                    <a
                      href={BUSINESS.emailHref}
                      className="font-semibold text-[#0D0F12] break-all underline decoration-[#C4CBD3] underline-offset-4 hover:decoration-[#C84B0E]"
                    >
                      {BUSINESS.email}
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Functional direct action buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-orange inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
                >
                  Chat on WhatsApp
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.telHref}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#0D0F12] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D0F12] whitespace-nowrap transition-colors duration-150 hover:bg-[#0D0F12] hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>

                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#C4CBD3] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D0F12] whitespace-nowrap transition-colors duration-150 hover:border-[#0D0F12]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Send Email
                </a>
              </div>
            </div>
          </div>

          {/* Real installed gate photo + honest service area summary (no invented address/coordinates) */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <figure className="flex-1 flex flex-col">
              <div className="aspect-[4/3] w-full flex-1 overflow-hidden rounded-sm bg-[#14171C] lg:aspect-auto lg:min-h-[300px]">
                <SafeImage
                  src="/assets/aistudio/IMG-20261216-WA0039_76c758e7.jpg"
                  alt="Installed dark double entrance gate with arched scrollwork crest and vertical security bars built by SilverHope"
                  width={1080}
                  height={810}
                  className="h-full w-full object-cover object-center"
                  fallbackLabel="Installed arched scrollwork entrance gate"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#66707C]">
                Installed dark double entrance gate with arched scrollwork crest and gold spiral
                accents.
              </figcaption>
            </figure>

            <div className="border border-[#D6DCE2] bg-white p-6 rounded-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B24009]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold uppercase text-[#0D0F12]">
                    Service Area · {BUSINESS.locationShort}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B535D]">
                    {SERVICE_AREAS.join(' · ')}. Call or message on WhatsApp to arrange exact
                    workshop directions or an on-site measurement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
