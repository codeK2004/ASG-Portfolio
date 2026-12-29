import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PITCH_CONCEPTS } from '../data/portfolioData';
import { ChromeStar } from './ChromeMotif';

export function PitchConcepts() {
  const [activeConceptId, setActiveConceptId] = useState(PITCH_CONCEPTS[0].id);
  const [mockSlideIndex, setMockSlideIndex] = useState(0);

  const active = PITCH_CONCEPTS.find((c) => c.id === activeConceptId) ?? PITCH_CONCEPTS[0];

  const handleSelectConcept = (id: string) => {
    setActiveConceptId(id);
    setMockSlideIndex(0);
  };

  return (
    <section
      id="concepts"
      className="relative border-b border-white/10 bg-[#07070A] py-20 sm:py-24 pitch-grid"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#D4FF00]">
          <span>03. What I Bring to the Game</span>
          <span aria-hidden="true" className="text-white/30">·</span>
          <span className="text-[#D4D4D8]">Content creation & digital design craft</span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2
              className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#F4F4F0]"
              style={{ textWrap: 'balance' }}
            >
              Core creative skills built for{' '}
              <span className="font-editorial italic font-medium text-[#D4FF00]">
                any brief or brand.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B4B4BC]">
            Four repeatable frameworks showing how I approach content creation, digital design,
            scripting, and audience engagement across industries—from lifestyle to sports and media.
          </p>
        </div>

        {/* Capability selector tabs */}
        <div
          role="tablist"
          aria-label="Core creator and digital design frameworks"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PITCH_CONCEPTS.map((concept) => {
            const isActive = concept.id === active.id;
            return (
              <button
                key={concept.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectConcept(concept.id)}
                className={`flex flex-col items-start rounded-lg border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${
                  isActive
                    ? 'border-[#D4FF00] bg-[#141510] text-[#F4F4F0]'
                    : 'border-white/12 bg-[#0F0F15] text-[#A1A1AA] hover:border-white/30 hover:text-[#F4F4F0]'
                }`}
              >
                <span
                  className={`font-mono-tech text-xs ${
                    isActive ? 'text-[#D4FF00]' : 'text-[#71717A]'
                  }`}
                >
                  Pillar {concept.number}
                </span>
                <span className="mt-2 text-base font-bold leading-snug text-[#F4F4F0]">
                  {concept.title}
                </span>
                <span className="mt-1 text-xs text-[#A1A1AA]">{concept.format.split(' · ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Framework Board */}
        <div
          key={active.id}
          className="mt-6 overflow-hidden rounded-xl border border-white/15 bg-[#0E0E14] animate-fade-up"
        >
          {/* Board Header */}
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
                <span className="font-mono-tech text-[#D4FF00]">Pillar {active.number}</span>
                <span aria-hidden="true">·</span>
                <span>{active.format}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl">
                {active.title}
              </h3>
              <p className="mt-2 font-editorial text-xl italic text-[#D4FF00]">
                {active.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {active.concept}
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8">
              <p className="text-xs font-semibold text-[#F4F4F0]">Skill Highlighted</p>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{active.objective}</p>
            </div>
          </div>

          {/* Interactive Sample Deliverable Area */}
          <div className="p-6 sm:p-8">
            {active.sampleType === 'script' && active.scriptBeats && (
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#F4F4F0]">
                    Sample 15-Second Script & Retention Beat Sheet
                  </p>
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">
                    Format 9:16 · Adaptable to any niche
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-8 overflow-x-auto">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-white/15 text-xs text-[#A1A1AA]">
                          <th className="py-3 pr-4 font-medium">Time</th>
                          <th className="py-3 pr-4 font-medium">Visual Direction</th>
                          <th className="py-3 pr-4 font-medium">Audio Cue</th>
                          <th className="py-3 font-medium">On-Screen Text</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {active.scriptBeats.map((beat) => (
                          <tr key={beat.time} className="align-top">
                            <td className="py-4 pr-4 font-mono-tech text-xs text-[#D4FF00] whitespace-nowrap">
                              {beat.time}
                            </td>
                            <td className="py-4 pr-4 text-xs leading-relaxed text-[#D4D4D8]">
                              {beat.visual}
                            </td>
                            <td className="py-4 pr-4 text-xs leading-relaxed text-[#A1A1AA]">
                              {beat.audio}
                            </td>
                            <td className="py-4 text-xs font-semibold text-[#F4F4F0]">
                              “{beat.textOverlay}”
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Clean typographic pacing reference card */}
                  <div className="flex flex-col justify-between rounded-lg border border-[#D4FF00]/35 bg-[#0A0A0F] p-6 lg:col-span-4 pitch-grid min-h-[240px]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-[#D4FF00]">
                        Pacing Arc
                      </span>
                      <ChromeStar className="h-4 w-4 text-[#D4FF00]" />
                    </div>
                    <div className="space-y-3 py-6">
                      <p className="font-editorial text-3xl italic leading-tight text-[#F4F4F0]">
                        Hook fast. Cut tight. Leave a mark.
                      </p>
                      <p className="text-xs leading-relaxed text-[#A1A1AA]">
                        Built to hold attention visually even when viewers watch on mute.
                      </p>
                    </div>
                    <p className="font-mono-tech text-[11px] text-[#71717A]">
                      0–3s Hook · 3–11s Story · 11–15s Payoff
                    </p>
                  </div>
                </div>
              </div>
            )}

            {active.sampleType === 'carousel' && active.carouselMock && (
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#F4F4F0]">
                    Interactive 5-Slide Editorial Architecture
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setMockSlideIndex(
                          (prev) =>
                            (prev - 1 + active.carouselMock!.length) %
                            active.carouselMock!.length,
                        )
                      }
                      aria-label="Previous layout slide"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-[#F4F4F0] hover:border-[#D4FF00] hover:text-[#D4FF00]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setMockSlideIndex((prev) => (prev + 1) % active.carouselMock!.length)
                      }
                      aria-label="Next layout slide"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-[#F4F4F0] hover:border-[#D4FF00] hover:text-[#D4FF00]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  {/* Live Slide Mockup */}
                  <div className="flex min-h-[300px] flex-col justify-between rounded-xl border border-[#D4FF00]/40 bg-[#0A0A0F] p-8 lg:col-span-5 pitch-grid">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tech text-[#D4FF00]">
                        {active.carouselMock[mockSlideIndex].slide}
                      </span>
                      <ChromeStar className="h-4 w-4 text-[#D4FF00]" />
                    </div>
                    <div className="py-6">
                      <p className="text-xs font-medium text-[#A1A1AA]">
                        {active.carouselMock[mockSlideIndex].kicker}
                      </p>
                      <p className="mt-2 font-editorial text-3xl italic text-[#F4F4F0] sm:text-4xl">
                        {active.carouselMock[mockSlideIndex].headline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#B4B4BC]">
                        {active.carouselMock[mockSlideIndex].note}
                      </p>
                    </div>
                    <p className="text-xs text-[#71717A]">Carousel blueprint · 4:5 portrait</p>
                  </div>

                  {/* All 5 slides overview list */}
                  <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
                    {active.carouselMock.map((slide, idx) => (
                      <button
                        key={slide.slide}
                        type="button"
                        onClick={() => setMockSlideIndex(idx)}
                        className={`flex w-full items-baseline gap-4 py-4 text-left transition-colors ${
                          idx === mockSlideIndex
                            ? 'text-[#F4F4F0]'
                            : 'text-[#A1A1AA] hover:text-[#F4F4F0]'
                        }`}
                      >
                        <span
                          className={`font-mono-tech text-xs shrink-0 ${
                            idx === mockSlideIndex ? 'text-[#D4FF00]' : 'text-[#71717A]'
                          }`}
                        >
                          {slide.slide}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold">{slide.headline}</p>
                          <p className="mt-0.5 text-xs text-[#A1A1AA]">{slide.kicker}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active.sampleType === 'fan-pov' && active.fanCaptions && (
              <div>
                <p className="mb-5 text-sm font-semibold text-[#F4F4F0]">
                  Sample Captions & Interactive Story Prompts
                </p>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {active.fanCaptions.map((entry, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col justify-between rounded-lg border border-white/12 bg-[#14141C] p-6"
                    >
                      <div>
                        <span className="font-mono-tech text-xs text-[#D4FF00]">
                          Prompt 0{idx + 1}
                        </span>
                        <p className="mt-3 text-sm leading-relaxed text-[#F4F4F0]">
                          “{entry.caption}”
                        </p>
                      </div>
                      <p className="mt-5 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#A1A1AA]">
                        {entry.interactive}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active.sampleType === 'episode' && active.episodeOutline && (
              <div>
                <p className="mb-5 text-sm font-semibold text-[#F4F4F0]">
                  Sample Repeatable Series Episode Structure
                </p>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {active.episodeOutline.map((beat) => (
                    <div
                      key={beat.chapter}
                      className="rounded-lg border border-white/12 bg-[#14141C] p-5"
                    >
                      <p className="font-mono-tech text-xs text-[#D4FF00]">{beat.duration}</p>
                      <h4 className="mt-2 text-base font-bold text-[#F4F4F0]">{beat.chapter}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#B4B4BC]">
                        {beat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
