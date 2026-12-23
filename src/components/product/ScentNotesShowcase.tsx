import { useState } from 'react';

interface ScentStage {
  id: 'top' | 'heart' | 'base';
  number: string;
  label: string;
  ingredients: string[];
  intensity: number;
  longevity: string;
}

interface ScentNotesShowcaseProps {
  name?: string;
  image?: string;
  stages?: ScentStage[];
}

const defaultStages: ScentStage[] = [
  {
    id: 'top',
    number: '01',
    label: 'TOP NOTES',
    ingredients: ['Pink Peppercorn', 'Calabrian Bergamot', 'Blackcurrant Bud'],
    intensity: 65,
    longevity: '2–3 hrs',
  },
  {
    id: 'heart',
    number: '02',
    label: 'HEART NOTES',
    ingredients: ['Damask Rose', 'Saffron', 'Jasmine'],
    intensity: 85,
    longevity: '10+ hrs',
  },
  {
    id: 'base',
    number: '03',
    label: 'BASE NOTES',
    ingredients: ['Obsidian Oud', 'Smoked Amber', 'Patchouli Noir'],
    intensity: 92,
    longevity: '14+ hrs',
  },
];

export default function ScentNotesShowcase({
  name = "Rose d'Obsidienne",
  image = '/images/rose-dobsidienne.jpg',
  stages = defaultStages,
}: ScentNotesShowcaseProps) {
  const [activeId, setActiveId] = useState<'top' | 'heart' | 'base'>('heart');
  const activeStage = stages.find((s) => s.id === activeId) ?? stages[1];

  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] w-full flex items-center justify-center overflow-hidden pt-20 pb-16 px-6 sm:px-10"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 50% 50%, #1c1214 0%, #110c0d 45%, #090909 100%)',
      }}
    >
      <div className="mx-auto w-full max-w-[1260px] grid grid-cols-1 lg:grid-cols-[220px_1fr_340px] items-center gap-12 lg:gap-8">
        {/* Left: Olfactory Pyramid Stage Navigation */}
        <nav
          aria-label="Fragrance note stages"
          className="flex lg:flex-col items-center lg:items-start justify-center gap-6 lg:gap-7 order-2 lg:order-1"
        >
          {stages.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className="group flex items-center gap-3 text-left cursor-pointer transition-all duration-300"
              >
                <span
                  className={`block h-px transition-all duration-300 ${
                    isActive
                      ? 'w-6 bg-[#e2be7d]'
                      : 'w-0 bg-[#7a7570] group-hover:w-3'
                  }`}
                />
                <span
                  className={`text-[10px] tracking-[0.22em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'text-[#e2be7d] font-medium'
                      : 'text-[#7a7570] group-hover:text-[#bfb9b0]'
                  }`}
                >
                  {stage.number} {stage.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Center: Spotlight Bottle Showcase */}
        <div className="relative flex items-center justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[400px] aspect-[3/4] flex items-center justify-center overflow-hidden rounded-sm">
            {/* Subtle ambient golden glow behind bottle */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(212, 165, 116, 0.18) 0%, rgba(12, 9, 10, 0) 68%)',
              }}
            />
            <img
              src={image}
              alt={name}
              className="relative z-10 h-full w-full object-contain select-none"
            />
            {/* Edge feathering so the image melts cleanly into the dark obsidian backdrop */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 68% 72% at 50% 48%, rgba(9,9,9,0) 52%, rgba(15,10,11,0.85) 100%)',
              }}
            />
          </div>
        </div>

        {/* Right: Olfactory Details Card */}
        <div className="flex justify-center lg:justify-end order-3">
          <div className="w-full max-w-[340px] rounded-xl bg-[#161112]/80 backdrop-blur-md border border-white/[0.06] p-7 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#c8a464]">
              {activeStage.number} · {activeStage.label}
            </p>

            <h1 className="mt-2 font-serif text-[28px] sm:text-[32px] font-normal leading-tight tracking-[0.01em] text-[#f4f1ea]">
              {name}
            </h1>

            <div className="mt-6">
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#7a7570]">
                Key Ingredients
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#ded9d0]">
                {activeStage.ingredients.join(', ')}
              </p>
            </div>

            <div className="my-6 border-t border-white/[0.07]" />

            {/* Intensity Progress Bar */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] tracking-[0.2em] uppercase text-[#7a7570]">
                  Intensity
                </span>
                <span className="text-[12px] font-medium text-[#f4f1ea]">
                  {activeStage.intensity}%
                </span>
              </div>
              <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.1]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b89252] to-[#e5c382] transition-all duration-500 ease-out"
                  style={{ width: `${activeStage.intensity}%` }}
                />
              </div>
            </div>

            {/* Longevity */}
            <div className="mt-5 flex items-baseline justify-between">
              <span className="text-[9px] tracking-[0.2em] uppercase text-[#7a7570]">
                Longevity
              </span>
              <span className="font-serif text-[18px] tracking-[0.02em] text-[#f4f1ea]">
                {activeStage.longevity}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
