import type { PageRoute } from '../types';

interface PageBannerProps {
  title: string;
  lead: string;
  breadcrumb: string;
  onNavigate: (route: PageRoute) => void;
}

export function PageBanner({ title, lead, breadcrumb, onNavigate }: PageBannerProps) {
  return (
    <section className="border-b border-[#242B35] bg-[#0B0D10] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-[#9AA4B0]">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="transition-colors hover:text-white"
          >
            Home
          </a>
          <span aria-hidden="true" className="mx-2 text-[#F06E2B]">
            /
          </span>
          <span className="text-[#E1E5EA]">{breadcrumb}</span>
        </nav>

        <h1 className="text-silver-metal mt-4 font-display text-[clamp(2.5rem,7vw,4.25rem)] font-bold uppercase leading-[0.98] tracking-[0.015em]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#C6CDD6]">{lead}</p>
      </div>
    </section>
  );
}
