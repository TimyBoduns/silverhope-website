import { ArrowDown, ArrowRight } from 'lucide-react';
import { BUSINESS, HERO_MEDIA } from '../data/siteData';
import type { PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      aria-label="SilverHope introduction"
      className="relative isolate flex min-h-[calc(100svh-4rem)] max-h-[960px] w-full flex-col justify-between overflow-hidden bg-[#090B0E]"
    >
      {/* Full-bleed background photograph: actual SilverHope entrance gate */}
      <div className="absolute inset-0 -z-20">
        <SafeImage
          src={HERO_MEDIA.src}
          alt={HERO_MEDIA.alt}
          width={HERO_MEDIA.width}
          height={HERO_MEDIA.height}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.06] scale-[1.015]"
          fallbackLabel="SilverHope custom entrance gate"
        />
      </div>

      {/* Sculpted contrast scrim: crisp copy legibility on left/bottom while showcasing gate craftsmanship */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080A0C]/93 via-[#080A0C]/70 to-[#080A0C]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080A0C]/92 via-[#080A0C]/20 to-[#080A0C]/45"
      />

      {/* Main hero content */}
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-center px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.03em] text-[#C6CDD6]">
            Welding &amp; Metal Fabrication
            <span aria-hidden="true" className="mx-2 text-[#F06E2B]">
              ·
            </span>
            {BUSINESS.locationShort}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.9rem,11.5vw,5.4rem)] font-bold uppercase leading-[0.93] tracking-[0.015em]">
            <span className="text-silver-metal block">Crafting Strength.</span>
            <span className="text-silver-metal block">Building Trust.</span>
          </h1>

          <div aria-hidden="true" className="mt-6 h-px w-24 bg-[#F06E2B]" />

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed tracking-[0.01em] text-[#DCE1E7]">
            From elegant security doors to custom metal fabrication, SilverHope delivers quality
            workmanship and dependable welding solutions.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'projects');
              }}
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#C6CDD6]/65 bg-[#090B0E]/55 backdrop-blur-xs px-6 py-3 text-sm font-semibold text-[#F4F6F8] whitespace-nowrap transition-colors duration-150 hover:border-white hover:bg-[#090B0E]/85"
            >
              Explore Our Projects
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'quote');
              }}
              className="btn-orange inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-sm px-7 py-3 text-sm font-semibold whitespace-nowrap"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>

      {/* Bottom metallic anchor bar with smooth scroll cue */}
      <div className="relative z-10 border-t border-white/14 bg-[#080A0C]/76 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 text-xs sm:text-sm text-[#C6CDD6] sm:px-6 lg:px-8">
          <span className="truncate">
            Security Doors · Entrance Gates · Railings · Custom Steelwork
          </span>
          <div className="flex items-center gap-6 shrink-0">
            <a
              href={BUSINESS.telHref}
              className="hidden sm:inline font-medium text-[#E8ECF0] tabular-nums transition-colors hover:text-[#F06E2B]"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'about');
              }}
              aria-label="Scroll down to About SilverHope"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-[#E1E5EA] transition-colors hover:border-[#F06E2B] hover:text-white"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
