import { useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  BUSINESS,
  SERVICE_OPTIONS,
  buildMailtoUrl,
  buildQuoteMessage,
  buildWhatsAppUrl,
  isValidPhone,
} from '../data/siteData';
import type { ContactMethod, QuotePrefill } from '../types';

interface QuoteSectionProps {
  prefill?: QuotePrefill | null;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  description?: string;
}

const CONTACT_METHODS: ContactMethod[] = ['WhatsApp', 'Phone Call', 'Email'];

export function QuoteSection({ prefill }: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[1]);
  const [description, setDescription] = useState('');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('WhatsApp');
  const [errors, setErrors] = useState<FormErrors>({});
  const [launchedChannel, setLaunchedChannel] = useState<'whatsapp' | 'email' | 'ready' | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.service && SERVICE_OPTIONS.includes(prefill.service)) {
      setService(prefill.service);
    }
    if (prefill.description) {
      setDescription(prefill.description);
    }
    setLaunchedChannel(null);
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!phone.trim()) {
      next.phone = 'Please enter your phone number.';
    } else if (!isValidPhone(phone)) {
      next.phone = 'Enter a valid phone number (e.g. 0802 235 5917).';
    }
    if (!service) {
      next.service = 'Please select a service.';
    }
    if (description.trim().length < 10) {
      next.description = 'Please describe your project (at least 10 characters).';
    }
    return next;
  };

  const formattedMessage = buildQuoteMessage({
    name,
    phone,
    service,
    description,
    contactMethod,
  });

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);
  const mailtoUrl = buildMailtoUrl(
    `Quote Request: ${service} — ${name.trim() || 'SilverHope Website'}`,
    formattedMessage
  );

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setLaunchedChannel(null);
      return;
    }
    setLaunchedChannel('ready');
  };

  const handleLaunchClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    channel: 'whatsapp' | 'email'
  ) => {
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      e.preventDefault();
      setLaunchedChannel(null);
      return;
    }
    setLaunchedChannel(channel);
  };

  const handleCopy = async () => {
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setService(SERVICE_OPTIONS[1]);
    setDescription('');
    setContactMethod('WhatsApp');
    setErrors({});
    setLaunchedChannel(null);
    setCopied(false);
  };

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="relative border-y border-[#242B35] bg-[#0B0D10] py-20 text-white sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#F06E2B]">Request a Quote</p>
          <h2
            id="quote-heading"
            className="text-silver-metal mt-3 font-display text-[clamp(2.2rem,5vw,3.35rem)] font-bold uppercase leading-[1] tracking-[0.015em]"
          >
            Tell Us About Your Project
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#C6CDD6]">
            Complete the details below to generate a neatly formatted quotation enquiry ready to
            send directly to {BUSINESS.name} on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Quote form */}
          <form
            onSubmit={handleFormSubmit}
            noValidate
            className="rounded-sm border border-[#242A33] bg-[#14171C] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className="block text-xs font-medium text-[#E1E5EA]">
                  Customer Name <span className="text-[#F06E2B]">*</span>
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'quote-name-error' : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  className={`mt-1.5 w-full min-h-[46px] rounded-sm border bg-[#090B0E] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#66707C] ${
                    errors.name ? 'border-[#FB7185]' : 'border-[#2E3540] focus:border-[#F06E2B]'
                  }`}
                />
                {errors.name && (
                  <p
                    id="quote-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FDA4AF]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-xs font-medium text-[#E1E5EA]">
                  Phone Number <span className="text-[#F06E2B]">*</span>
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="e.g. 0802 235 5917"
                  className={`mt-1.5 w-full min-h-[46px] rounded-sm border bg-[#090B0E] px-3.5 py-2.5 text-base sm:text-sm text-white tabular-nums placeholder:text-[#66707C] ${
                    errors.phone ? 'border-[#FB7185]' : 'border-[#2E3540] focus:border-[#F06E2B]'
                  }`}
                />
                {errors.phone && (
                  <p
                    id="quote-phone-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FDA4AF]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="quote-service" className="block text-xs font-medium text-[#E1E5EA]">
                Type of Welding Service Required <span className="text-[#F06E2B]">*</span>
              </label>
              <select
                id="quote-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full min-h-[46px] rounded-sm border border-[#2E3540] bg-[#090B0E] px-3.5 py-2.5 text-base sm:text-sm text-white focus:border-[#F06E2B]"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="quote-description"
                className="block text-xs font-medium text-[#E1E5EA]"
              >
                Project Description <span className="text-[#F06E2B]">*</span>
              </label>
              <textarea
                id="quote-description"
                name="description"
                rows={4}
                required
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? 'quote-description-error' : undefined}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (errors.description) {
                    setErrors((prev) => ({ ...prev, description: undefined }));
                  }
                }}
                placeholder="Include approximate size, design preference, colour/finish, quantity, and your area in Ikorodu or Lagos."
                className={`mt-1.5 w-full rounded-sm border bg-[#090B0E] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#66707C] ${
                  errors.description
                    ? 'border-[#FB7185]'
                    : 'border-[#2E3540] focus:border-[#F06E2B]'
                }`}
              />
              {errors.description && (
                <p
                  id="quote-description-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FDA4AF]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.description}</span>
                </p>
              )}
            </div>

            <fieldset className="mt-5">
              <legend className="text-xs font-medium text-[#E1E5EA]">
                Preferred Contact Method
              </legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {CONTACT_METHODS.map((method) => {
                  const selected = contactMethod === method;
                  return (
                    <label
                      key={method}
                      className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm border px-3 py-2 text-center text-xs sm:text-sm font-medium transition-colors ${
                        selected
                          ? 'border-[#F06E2B] bg-[#C84B0E]/20 text-white'
                          : 'border-[#2E3540] bg-[#0D0F12] text-[#C4CBD3] hover:border-[#66707C]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method}
                        checked={selected}
                        onChange={() => setContactMethod(method)}
                        className="sr-only"
                      />
                      <span>{method}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleLaunchClick(e, 'whatsapp')}
                className="btn-orange inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold whitespace-nowrap"
              >
                Send Enquiry on WhatsApp
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={mailtoUrl}
                onClick={(e) => handleLaunchClick(e, 'email')}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#2E3540] bg-[#090B0E] px-5 py-3 text-sm font-medium text-[#E1E5EA] whitespace-nowrap transition-colors duration-150 hover:border-[#66707C] hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Open in Email App
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#2E3540] px-4 py-3 text-sm font-medium text-[#C4CBD3] whitespace-nowrap transition-colors duration-150 hover:border-[#66707C] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Copy Text
                  </>
                )}
              </button>
            </div>

            {launchedChannel && (
              <div
                role="status"
                className="mt-5 flex items-start justify-between gap-4 border border-[#2E3540] bg-[#0D0F12] p-4 text-xs sm:text-sm text-[#E1E5EA]"
              >
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <p>
                    {launchedChannel === 'whatsapp'
                      ? `Your enquiry is ready and opened in WhatsApp for ${BUSINESS.whatsappDisplay}. Tap Send inside WhatsApp to complete delivery.`
                      : launchedChannel === 'email'
                        ? `Your enquiry opened in your email app addressed to ${BUSINESS.email}. Send it directly from your email client.`
                        : 'Your enquiry is validated and ready. Select "Send Enquiry on WhatsApp" or "Open in Email App" above to send it.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-medium text-[#C4CBD3] underline underline-offset-4 shrink-0 hover:text-white"
                >
                  Clear
                </button>
              </div>
            )}

            <p className="mt-5 text-xs leading-relaxed text-[#99A3AE]">
              Transparent note: This website does not run a background email server. Selecting a
              button above opens WhatsApp or your own email app with your formatted enquiry
              prefilled so you can review and send it directly.
            </p>
          </form>

          {/* Live message preview */}
          <aside
            aria-label="Formatted WhatsApp message preview"
            className="rounded-sm border border-[#242A33] bg-[#14171C] p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-[#222730] pb-4">
              <div>
                <h3 className="font-display text-xl font-semibold uppercase text-white">
                  Enquiry Message Preview
                </h3>
                <p className="mt-0.5 text-xs text-[#99A3AE] tabular-nums">
                  To: {BUSINESS.name} ({BUSINESS.whatsappDisplay})
                </p>
              </div>
              <span className="text-xs text-[#99A3AE]">Live draft</span>
            </div>

            <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-xs sm:text-sm leading-relaxed text-[#E1E5EA]">
              {formattedMessage}
            </pre>

            <div className="mt-6 border-t border-[#222730] pt-4 text-xs text-[#99A3AE] space-y-1.5">
              <p className="font-medium text-[#C4CBD3]">Tip for a faster estimate</p>
              <p>
                Once WhatsApp opens, you can also attach a photo of your gate space, doorway, or a
                sketch directly in the chat.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
