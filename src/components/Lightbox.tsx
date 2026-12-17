import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: ProjectItem[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onEnquireSimilar: (project: ProjectItem) => void;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
  onEnquireSimilar,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const project = items[currentIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((currentIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, items.length, onChangeIndex, onClose]);

  if (!project) return null;

  const goPrev = () => onChangeIndex((currentIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % items.length);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null || items.length <= 1) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="animate-modal-fade fixed inset-0 z-50 flex items-center justify-center bg-[#06080A]/95 p-2 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-scale relative flex max-h-[94dvh] w-full max-w-[1140px] flex-col overflow-hidden rounded-sm border border-[#282F3A] bg-[#111419] text-white lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#323A47] bg-[#080A0C]/90 text-white transition-colors hover:border-[#CE4B0A] hover:bg-[#CE4B0A]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Image stage with horizontal touch-swipe navigation */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex min-h-[260px] max-h-[54dvh] flex-1 items-center justify-center bg-[#080A0C] p-3 sm:p-6 lg:col-span-8 lg:max-h-[94dvh] lg:min-h-[580px]"
        >
          <SafeImage
            key={project.id}
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            loading="eager"
            className="max-h-full max-w-full object-contain"
            fallbackLabel={project.title}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project photograph"
                className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#323A47] bg-[#080A0C]/85 text-white transition-colors hover:border-[#F06E2B] hover:bg-[#181C23]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project photograph"
                className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#323A47] bg-[#080A0C]/85 text-white transition-colors hover:border-[#F06E2B] hover:bg-[#181C23]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Details panel */}
        <div className="flex flex-col justify-between overflow-y-auto border-t border-[#242B35] p-5 sm:p-7 lg:col-span-4 lg:border-l lg:border-t-0 lg:pt-16">
          <div>
            <p className="text-xs text-[#9AA4B0] tabular-nums">
              {currentIndex + 1} / {items.length}
              <span aria-hidden="true" className="mx-2 text-[#F06E2B]">
                ·
              </span>
              {project.primaryCategory}
              {items.length > 1 && (
                <span className="ml-2 sm:hidden text-[#9AA4B0]">· Swipe</span>
              )}
            </p>
            <h3
              id="lightbox-title"
              className="text-silver-metal mt-2 font-display text-2xl sm:text-3xl font-bold uppercase leading-tight"
            >
              {project.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#C6CDD6]">{project.summary}</p>

            <dl className="mt-6 space-y-3 border-t border-[#242B35] pt-5 text-xs sm:text-sm">
              <div>
                <dt className="text-xs text-[#9AA4B0]">Visible Finish</dt>
                <dd className="mt-0.5 text-[#E8ECF0]">{project.finish}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#9AA4B0]">Related Service</dt>
                <dd className="mt-0.5 text-[#E8ECF0]">{project.relatedService}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#9AA4B0]">Categories</dt>
                <dd className="mt-0.5 text-[#E8ECF0]">{project.categories.join(' · ')}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 border-t border-[#242B35] pt-5">
            <button
              type="button"
              onClick={() => onEnquireSimilar(project)}
              className="btn-orange inline-flex min-h-[48px] w-full items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold"
            >
              Request a Similar Design
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
