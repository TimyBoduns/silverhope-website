import { WHY_CHOOSE_PILLARS } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-heading"
      className="border-b border-[#E1E5EA] bg-[#F4F6F8] py-20 text-[#111316] sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: Heading + real craftsmanship close-up photo */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#B24009]">Why Choose SilverHope</p>
              <h2
                id="why-choose-heading"
                className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold uppercase leading-[1.02] tracking-[0.01em] text-[#0D0F12]"
              >
                Straightforward Standards on Every Job
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4B535D]">
                Good welding speaks for itself in how smoothly a gate swings, how cleanly a lock
                fits, and how clearly expectations are handled along the way.
              </p>
            </div>

            <figure className="flex-1 flex flex-col">
              <div className="aspect-[4/5] w-full flex-1 overflow-hidden rounded-sm bg-[#14171C] lg:aspect-auto lg:min-h-[340px]">
                <SafeImage
                  src="/assets/aistudio/IMG-20261216-WA0033_beaf8555.jpg"
                  alt="Close-up of hammered forest-green iron gate showing welded scrollwork, enclosed lock housing, barrel bolt, and angled pull handle"
                  width={810}
                  height={1080}
                  className="h-full w-full object-cover object-center"
                  fallbackLabel="Welded gate lock and scrollwork close-up"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#66707C]">
                Close-up detail of welded scrollwork, lock box, sliding bolt, and pull handle.
              </figcaption>
            </figure>
          </div>

          {/* Right column: 5 clean numbered editorial rows */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <ol className="divide-y divide-[#D6DCE2] border-y border-[#D6DCE2]">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <li
                  key={pillar.index}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-display text-lg font-bold text-[#B24009] tabular-nums shrink-0">
                      {pillar.index}.
                    </span>
                    <h3 className="font-display text-2xl font-semibold uppercase text-[#0D0F12]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#3B424B] sm:col-span-7">
                    {pillar.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
