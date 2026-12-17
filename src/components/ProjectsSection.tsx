import { ArrowRight, Maximize2 } from 'lucide-react';
import { PORTFOLIO_FILTERS, PROJECTS } from '../data/siteData';
import type { PageRoute, PortfolioFilter, ProjectItem } from '../types';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  activeFilter: PortfolioFilter;
  onFilterChange: (filter: PortfolioFilter) => void;
  onSelectProject: (project: ProjectItem, visibleList: ProjectItem[]) => void;
  expanded?: boolean;
  onNavigate?: (route: PageRoute) => void;
}

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProject,
  expanded = false,
  onNavigate,
}: ProjectsSectionProps) {
  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getCount = (filter: PortfolioFilter) =>
    filter === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(filter)).length;

  // On "All", highlight the first two marquee entrance gates side-by-side at full architectural scale
  const showSpotlight = activeFilter === 'All' && filteredProjects.length >= 2;
  const spotlightWide = showSpotlight
    ? filteredProjects.find((p) => p.id === 'silver-double-entrance-gate') ?? filteredProjects[1]
    : null;
  const spotlightTall = showSpotlight
    ? filteredProjects.find((p) => p.id === 'textured-black-embossed-gate') ?? filteredProjects[0]
    : null;
  const spotlightIds = new Set(
    [spotlightWide?.id, spotlightTall?.id].filter((id): id is string => Boolean(id))
  );
  const gridProjects = showSpotlight
    ? filteredProjects.filter((p) => !spotlightIds.has(p.id))
    : filteredProjects;
  const orderedProjects =
    showSpotlight && spotlightWide && spotlightTall
      ? [spotlightWide, spotlightTall, ...gridProjects]
      : filteredProjects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#090B0E] py-20 text-white sm:py-24 lg:py-28 scroll-mt-16"
    >
      {!expanded && (
        <div aria-hidden="true" className="divider-silver absolute inset-x-0 top-0 h-px" />
      )}

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            {!expanded && <p className="text-sm font-semibold text-[#F06E2B]">Our Projects</p>}
            <h2
              id="projects-heading"
              className={`text-silver-metal ${!expanded ? 'mt-3' : ''} font-display text-[clamp(2.2rem,5vw,3.35rem)] font-bold uppercase leading-[1] tracking-[0.015em]`}
            >
              {expanded ? 'Workshop & Installed Gallery' : 'Actual SilverHope Work'}
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#C6CDD6]">
              Every photograph below shows genuine SilverHope metalwork—from finished entrance
              gates and security doors to raw welded steel frames. Select any photo to inspect it
              in full screen.
            </p>
          </div>

          {!expanded && onNavigate && (
            <a
              href="#/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#E8ECF0] whitespace-nowrap shrink-0 underline decoration-[#F06E2B] decoration-2 underline-offset-4 transition-colors hover:text-[#F06E2B]"
            >
              Open full gallery page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Single-row touch-scrollable filter bar on mobile; wrapping toolbar on tablet/desktop */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar -mx-4 mt-10 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-[#202630] px-4 pb-5 snap-x sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count = getCount(filter);
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter)}
                className={`snap-start inline-flex min-h-[42px] items-center gap-2 rounded-sm border px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#CE4B0A] bg-[#CE4B0A] text-white'
                    : 'border-[#242B35] bg-[#111419] text-[#C6CDD6] hover:border-[#4B5563] hover:text-white'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? 'text-white/90' : 'text-[#9AA4B0]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured 2-gate architectural spotlight row */}
        {showSpotlight && spotlightWide && spotlightTall && (
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            <figure className="group flex flex-col overflow-hidden rounded-sm border border-[#202630] bg-[#111419] transition-colors duration-200 hover:border-[#4F5968] lg:col-span-7">
              <button
                type="button"
                onClick={() => onSelectProject(spotlightWide, orderedProjects)}
                aria-label={`View ${spotlightWide.title} in full screen`}
                className="relative block aspect-[4/3] w-full flex-1 overflow-hidden bg-[#080A0C] text-left"
              >
                <SafeImage
                  src={spotlightWide.image}
                  alt={spotlightWide.alt}
                  width={spotlightWide.width}
                  height={spotlightWide.height}
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-steel group-hover:scale-[1.03]"
                  fallbackLabel={spotlightWide.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A0C]/80 via-[#080A0C]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#080A0C]/75 text-white opacity-90 backdrop-blur-xs transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="flex items-end justify-between gap-4 border-t border-[#202630] px-5 py-4">
                <div>
                  <p className="text-xs text-[#9AA4B0]">
                    Featured · {spotlightWide.primaryCategory}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold uppercase leading-tight text-[#E8ECF0]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(spotlightWide, orderedProjects)}
                      className="text-left transition-colors hover:text-[#F06E2B]"
                    >
                      {spotlightWide.title}
                    </button>
                  </h3>
                </div>
                <span className="hidden sm:inline text-xs text-[#9AA4B0] whitespace-nowrap">
                  View full photo
                </span>
              </figcaption>
            </figure>

            <figure className="group flex flex-col overflow-hidden rounded-sm border border-[#202630] bg-[#111419] transition-colors duration-200 hover:border-[#4F5968] lg:col-span-5">
              <button
                type="button"
                onClick={() => onSelectProject(spotlightTall, orderedProjects)}
                aria-label={`View ${spotlightTall.title} in full screen`}
                className="relative block aspect-[4/5] w-full flex-1 overflow-hidden bg-[#080A0C] text-left lg:aspect-auto"
              >
                <SafeImage
                  src={spotlightTall.image}
                  alt={spotlightTall.alt}
                  width={spotlightTall.width}
                  height={spotlightTall.height}
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-steel group-hover:scale-[1.03]"
                  fallbackLabel={spotlightTall.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A0C]/80 via-[#080A0C]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#080A0C]/75 text-white opacity-90 backdrop-blur-xs transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="flex items-end justify-between gap-4 border-t border-[#202630] px-5 py-4">
                <div>
                  <p className="text-xs text-[#9AA4B0]">
                    Featured · {spotlightTall.primaryCategory}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold uppercase leading-tight text-[#E8ECF0]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(spotlightTall, orderedProjects)}
                      className="text-left transition-colors hover:text-[#F06E2B]"
                    >
                      {spotlightTall.title}
                    </button>
                  </h3>
                </div>
              </figcaption>
            </figure>
          </div>
        )}

        {/* Aspect-preserving responsive masonry grid so wide gates and tall doors show cleanly */}
        <div
          className={`${showSpotlight ? 'mt-5' : 'mt-10'} columns-1 gap-5 sm:columns-2 lg:columns-3`}
        >
          {gridProjects.map((project) => (
            <figure
              key={project.id}
              className="group mb-5 break-inside-avoid overflow-hidden rounded-sm border border-[#202630] bg-[#111419] transition-colors duration-200 hover:border-[#4F5968]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project, orderedProjects)}
                aria-label={`View ${project.title} in full screen`}
                className="relative block w-full overflow-hidden bg-[#080A0C] text-left"
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  className="block w-full h-auto transition-transform duration-300 ease-steel group-hover:scale-[1.03]"
                  fallbackLabel={project.title}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-[#080A0C]/75 text-white opacity-90 backdrop-blur-xs transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="border-t border-[#202630] px-4 py-3.5">
                <p className="text-xs text-[#9AA4B0]">{project.primaryCategory}</p>
                <h3 className="mt-1 font-display text-xl font-semibold uppercase leading-snug text-[#E8ECF0]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, orderedProjects)}
                    className="text-left transition-colors hover:text-[#F06E2B]"
                  >
                    {project.title}
                  </button>
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-sm border border-[#202630] bg-[#111419] p-10 text-center">
            <p className="text-sm text-[#C6CDD6]">No projects match this filter yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
