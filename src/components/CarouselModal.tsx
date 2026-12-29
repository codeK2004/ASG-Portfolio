import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';
import { ChromeStar } from './ChromeMotif';

interface CarouselModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function CarouselModal({ item, onClose }: CarouselModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = item?.defaultSlides ?? [];

  useEffect(() => {
    setActiveIndex(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, slides.length, onClose]);

  if (!item) return null;

  const currentSlide = slides[activeIndex];
  const hasSlides = slides.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0E0E14] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <span className="font-mono-tech text-[#D4FF00]">{item.format}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{item.subtitle}</span>
            </div>
            <h3 className="truncate text-lg font-bold text-[#F4F4F0] sm:text-xl">{item.title}</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 text-[#F4F4F0] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Viewer body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Media frame */}
          <div className="relative flex flex-col justify-center bg-[#07070A] lg:col-span-7 min-h-[300px] sm:min-h-[420px]">
            {hasSlides && currentSlide?.image ? (
              <img
                src={currentSlide.image}
                alt={currentSlide.headline}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-full object-contain bg-[#07070A]"
              />
            ) : (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-10 text-center pitch-grid">
                <ChromeStar className="mb-4 h-9 w-9 text-[#D4FF00]" />
                <p className="text-sm text-[#A1A1AA]">View the published carousel deck on Instagram.</p>
              </div>
            )}

            {/* Prev / Next arrows */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-black/75 text-[#F4F4F0] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-black/75 text-[#F4F4F0] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Slide dots / index */}
            {slides.length > 1 && (
              <div className="flex items-center justify-center gap-2 border-t border-white/10 bg-[#0A0A0F] px-4 py-3">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex ? 'w-7 bg-[#D4FF00]' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
                <span className="ml-2 font-mono-tech text-xs text-[#A1A1AA]">
                  {activeIndex + 1}/{slides.length}
                </span>
              </div>
            )}
          </div>

          {/* Right details */}
          <div className="flex flex-col justify-between gap-6 border-t border-white/10 p-5 sm:p-6 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div className="space-y-4">
              {currentSlide && (
                <div>
                  <p className="font-mono-tech text-xs text-[#D4FF00]">
                    Slide {String(activeIndex + 1).padStart(2, '0')} of{' '}
                    {String(slides.length).padStart(2, '0')}
                  </p>
                  <h4 className="mt-1 text-base font-bold text-[#F4F4F0]">
                    {currentSlide.headline}
                  </h4>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{currentSlide.body}</p>
                </div>
              )}

              <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-[#D4D4D8]">
                {item.description}
              </p>

              <p className="border-t border-white/10 pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                {item.storyNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <a
                href={item.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-white/20 bg-[#15151E] px-4 py-2 text-xs font-semibold text-[#F4F4F0] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00]"
              >
                Open Original on Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F0]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
