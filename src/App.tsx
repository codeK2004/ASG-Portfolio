import { useState } from 'react';
import { AboutAndSkills } from './components/AboutAndSkills';
import { CarouselModal } from './components/CarouselModal';
import { ConnectFooter } from './components/ConnectFooter';
import { FeaturedWork } from './components/FeaturedWork';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { PitchConcepts } from './components/PitchConcepts';
import { ProcessSection } from './components/ProcessSection';
import { PortfolioItem } from './data/portfolioData';

export default function App() {
  const [activeCarousel, setActiveCarousel] = useState<PortfolioItem | null>(null);

  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F0]">
      <Header />

      <main>
        <Hero />

        <MarqueeRibbon
          accent
          items={[
            'Solo Content Creator',
            'Short-Form Video',
            'Carousel Design',
            'Scriptwriting',
            'Visual Storytelling',
            'Creative Strategy',
          ]}
        />

        <FeaturedWork onOpenCarousel={setActiveCarousel} />

        <ProcessSection />

        <MarqueeRibbon
          items={[
            'Content Creation',
            'Digital Design',
            'Visual Storytelling',
            'Audience-First Strategy',
          ]}
        />

        <PitchConcepts />

        <AboutAndSkills />
      </main>

      <ConnectFooter />

      <CarouselModal item={activeCarousel} onClose={() => setActiveCarousel(null)} />
    </div>
  );
}
