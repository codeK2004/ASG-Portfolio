import { ChromeStar } from './ChromeMotif';

interface MarqueeRibbonProps {
  items: string[];
  accent?: boolean;
}

export function MarqueeRibbon({ items, accent = false }: MarqueeRibbonProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`overflow-hidden border-y py-3.5 select-none ${
        accent
          ? 'border-[#D4FF00]/40 bg-[#D4FF00] text-[#07070A]'
          : 'border-white/10 bg-[#0D0D13] text-[#D4D4D8]'
      }`}
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap shrink-0">
            <span className="text-sm font-semibold tracking-wide">{item}</span>
            <ChromeStar
              className={`h-3.5 w-3.5 shrink-0 ${accent ? 'text-[#07070A]' : 'text-[#D4FF00]'}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
