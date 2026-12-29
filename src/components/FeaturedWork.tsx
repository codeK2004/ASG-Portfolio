import { useState } from 'react';
import { ArrowUpRight, Layers, Play } from 'lucide-react';
import { PORTFOLIO_ITEMS, PortfolioItem, WorkCategory } from '../data/portfolioData';
import { ChromeStar } from './ChromeMotif';

const FILTER_TABS: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'reels', label: 'Reels & Video Edits' },
  { id: 'carousels', label: 'Carousels' },
  { id: 'lifestyle', label: 'Lifestyle & Productivity' },
  { id: 'fitness', label: 'Fitness & Gym' },
];

interface FeaturedWorkProps {
  onOpenCarousel: (item: PortfolioItem) => void;
}

export function FeaturedWork({ onOpenCarousel }: FeaturedWorkProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.categories.includes(activeCategory));

  return (
    <section id="work" className="border-b border-white/10 bg-[#07070A] py-20 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4FF00]">01. Featured Creative Work</p>
            <h2
              className="mt-2 font-display text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F4F4F0]"
              style={{ textWrap: 'balance' }}
            >
              A little bit of everything I've{' '}
              <span className="font-editorial italic font-medium text-[#D4FF00]">created.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Published reels and multi-slide carousels from @dailywith_steff. Click any carousel to
            flip through every slide or jump straight to the original post on Instagram.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter creative work by category"
          className="mt-10 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${
                  isActive
                    ? 'bg-[#D4FF00] text-[#07070A]'
                    : 'border border-white/15 bg-[#101016] text-[#D4D4D8] hover:border-white/35 hover:text-[#F4F4F0]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const showImage = Boolean(item.coverImage) && !failedImages[item.id];
            const isCarousel = item.format === 'Carousel';
            const slideCount = item.defaultSlides?.length ?? 0;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-[#101016] transition-colors duration-200 hover:border-[#D4FF00]/60"
              >
                {/* Finalized Media Frame */}
                {isCarousel ? (
                  <div
                    onClick={() => onOpenCarousel(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenCarousel(item);
                      }
                    }}
                    aria-label={`View ${item.title} slides`}
                    className="relative cursor-pointer overflow-hidden bg-[#0A0A0F] aspect-[4/5]"
                  >
                    {showImage ? (
                      <>
                        <img
                          src={item.coverImage}
                          alt={`${item.title} — ${item.subtitle}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center">
                        <ChromeStar className="h-8 w-8 text-[#D4FF00]" />
                      </div>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-xs font-medium text-[#F4F4F0]">
                      <Layers className="h-3.5 w-3.5 text-[#D4FF00]" />
                      <span>{slideCount} slides</span>
                    </div>
                  </div>
                ) : (
                  <div
                    className="relative overflow-hidden aspect-[4/5]"
                    style={{ backgroundColor: item.coverBg ?? '#0A0A0F' }}
                  >
                    <a
                      href={item.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${item.title} on Instagram`}
                      className="block h-full w-full"
                    >
                      {showImage ? (
                        <>
                          <img
                            src={item.coverImage}
                            alt={`${item.title} — ${item.subtitle}`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                              item.coverFit === 'contain' ? 'object-contain p-3' : 'object-cover'
                            }`}
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-6 text-center">
                          <ChromeStar className="h-8 w-8 text-[#D4FF00]" />
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-xs font-medium text-[#F4F4F0]">
                        <Play className="h-3.5 w-3.5 fill-[#D4FF00] text-[#D4FF00]" />
                        <span>Reel</span>
                      </div>
                    </a>
                  </div>
                )}

                {/* Metadata & Actions */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="text-[#D4FF00] font-medium">{item.format}</span>
                      <span aria-hidden="true">·</span>
                      <span>Published post</span>
                    </div>

                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#F4F4F0]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                    {isCarousel ? (
                      <button
                        type="button"
                        onClick={() => onOpenCarousel(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4FF00] transition-colors hover:text-[#e6ff66]"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        View Carousel
                      </button>
                    ) : (
                      <span className="text-xs text-[#71717A]">Vertical video</span>
                    )}

                    <a
                      href={item.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F4F0] transition-colors hover:text-[#D4FF00] whitespace-nowrap"
                    >
                      View on Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
