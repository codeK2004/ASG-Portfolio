import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { GENERATED_IMAGES, SOCIAL_LINKS } from '../data/portfolioData';
import { ChromeStar } from './ChromeMotif';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative border-b border-white/10 bg-[#07070A] grain-overlay"
    >
      <div className="mx-auto max-w-[1380px] px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
        {/* Main 2-column split with matched height */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#A1A1AA]">
                <span className="text-[#F4F4F0] font-semibold">Alamanda Steffanie Grace</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech text-[#D4FF00]">{SOCIAL_LINKS.instagramHandle}</span>
                <span aria-hidden="true">·</span>
                <span>Open to content creator & digital design opportunities</span>
              </div>

              <h1
                className="font-display text-[clamp(2.65rem,6vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-[#F4F4F0]"
                style={{ textWrap: 'balance' }}
              >
                I turn ideas into{' '}
                <span className="font-editorial font-medium italic text-[#D4FF00] tracking-[-0.01em]">
                  stories worth
                </span>{' '}
                scrolling for.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#B4B4BC] sm:text-lg">
                Creating, designing, editing and finding stories in everyday life.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A1A1AA]">
                <span>Independent content creator</span>
                <span aria-hidden="true" className="text-[#D4FF00]">/</span>
                <span>Visual storyteller</span>
                <span aria-hidden="true" className="text-[#D4FF00]">/</span>
                <span>Creative thinker</span>
              </div>

              {/* Compact About beside profile portrait */}
              <div
                id="about"
                className="max-w-xl border-t border-white/10 pt-5 space-y-2.5 text-sm leading-relaxed text-[#C4C4CC] sm:text-[15px]"
              >
                <p className="text-base font-bold text-[#F4F4F0]">Hi, I'm Steffanie.</p>
                <p>
                  I'm a Computer Science graduate with a creative side that loves exploring ideas
                  and turning them into carousels, reels and edits on{' '}
                  <span className="font-mono-tech text-[#F4F4F0]">@dailywith_steff</span> —
                  covering everyday life, productivity, fitness and gym.
                </p>
                <p>
                  My engineering background brings analytical thinking and problem-solving into my
                  creative process, while content creation has strengthened my storytelling,
                  communication and visual presentation skills.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#D4FF00] px-6 py-3 text-sm font-semibold text-[#07070A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#e1ff47] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={SOCIAL_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-white/20 bg-[#101016] px-5 py-3 text-sm font-medium text-[#F4F4F0] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              >
                Instagram
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#connect"
                className="inline-flex min-h-[46px] items-center px-3 py-3 text-sm font-medium text-[#D4D4D8] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#D4FF00] hover:decoration-[#D4FF00] whitespace-nowrap shrink-0"
              >
                Let's Collaborate
              </a>
            </div>
          </div>

          {/* Right Portrait Showcase (Finalized) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="group relative flex-1 overflow-hidden rounded-xl border border-white/15 bg-[#101016] min-h-[380px] sm:min-h-[480px] lg:min-h-0">
              {!imageError ? (
                <img
                  src={GENERATED_IMAGES.portrait}
                  alt="Portrait of Alamanda Steffanie Grace, independent digital content creator"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#12121A] p-8 text-center">
                  <ChromeStar className="mb-4 h-10 w-10 text-[#D4FF00]" />
                  <p className="text-base font-semibold text-[#F4F4F0]">Alamanda Steffanie Grace</p>
                  <p className="mt-1 font-mono-tech text-xs text-[#A1A1AA]">
                    {SOCIAL_LINKS.instagramHandle}
                  </p>
                </div>
              )}

              {/* Subtle Contrast Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-sm font-semibold text-[#F4F4F0]">Alamanda Steffanie Grace</p>
                <p className="font-mono-tech text-xs text-[#D4FF00]">
                  {SOCIAL_LINKS.instagramHandle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column metric strip below the hero split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4 lg:mt-14">
          <div>
            <p className="font-mono-tech text-2xl font-medium text-[#D4FF00] sm:text-3xl">40.4K</p>
            <p className="mt-1 text-xs text-[#A1A1AA]">Overall views on Instagram dashboard</p>
          </div>
          <div>
            <p className="font-mono-tech text-2xl font-medium text-[#F4F4F0] sm:text-3xl">177</p>
            <p className="mt-1 text-xs text-[#A1A1AA]">Followers on {SOCIAL_LINKS.instagramHandle}</p>
          </div>
          <div>
            <p className="font-mono-tech text-2xl font-medium text-[#F4F4F0] sm:text-3xl">9.29/10</p>
            <p className="mt-1 text-xs text-[#A1A1AA]">B.Tech CS CGPA · Class of 2026</p>
          </div>
          <div>
            <p className="font-mono-tech text-2xl font-medium text-[#F4F4F0] sm:text-3xl">2027</p>
            <p className="mt-1 text-xs text-[#A1A1AA]">Available for creative contracts</p>
          </div>
        </div>
      </div>
    </section>
  );
}
