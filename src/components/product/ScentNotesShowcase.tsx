import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Tilt3D from '@/components/common/Tilt3D';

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

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  name = 'Velvet Rose',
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
        <motion.nav
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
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
                  className={`text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'text-[#E8C57B] font-semibold'
                      : 'text-[#A39C92] group-hover:text-[#FAF7F2]'
                  }`}
                >
                  {stage.number} {stage.label}
                </span>
              </button>
            );
          })}
        </motion.nav>

        {/* Center: 3D Levitating Spotlight Bottle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="relative flex items-center justify-center order-1 lg:order-2"
        >
          <Tilt3D maxTilt={9} liftY={0} glare={false} className="w-full max-w-[400px]">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full aspect-[3/4] flex items-center justify-center overflow-hidden rounded-sm will-change-transform"
            >
              {/* Ambient breathing golden glow behind bottle */}
              <motion.div
                animate={{ opacity: [0.65, 1, 0.65], scale: [0.96, 1.04, 0.96] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(212, 165, 116, 0.22) 0%, rgba(12, 9, 10, 0) 68%)',
                }}
              />
              <img
                src={image}
                alt={name}
                className="relative z-10 h-full w-full object-contain select-none"
              />
              {/* Edge feathering */}
              <div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 72% at 50% 48%, rgba(9,9,9,0) 52%, rgba(15,10,11,0.85) 100%)',
                }}
              />
            </motion.div>
          </Tilt3D>
        </motion.div>

        {/* Right: Animated Glass Olfactory Details Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="flex justify-center lg:justify-end order-3"
        >
          <Tilt3D maxTilt={4} liftY={-3} className="w-full max-w-[340px]">
            <div className="w-full rounded-xl bg-[#181314]/90 backdrop-blur-md border border-white/[0.14] p-7 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                    {activeStage.number} · {activeStage.label}
                  </p>

                  <h2 className="mt-2 font-serif text-[28px] sm:text-[32px] font-normal leading-tight tracking-[0.01em] text-[#FAF7F2]">
                    {name}
                  </h2>

                  <div className="mt-6">
                    <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#A39C92]">
                      Key Ingredients
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#EAE5DC]">
                      {activeStage.ingredients.join(', ')}
                    </p>
                  </div>

                  <div className="my-6 border-t border-white/[0.12]" />

                  {/* Animated Intensity Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#A39C92]">
                        Intensity
                      </span>
                      <span className="text-[13px] font-semibold text-[#FAF7F2]">
                        {activeStage.intensity}%
                      </span>
                    </div>
                    <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.14]">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: activeStage.intensity / 100 }}
                        transition={{ duration: 0.65, ease: LUXURY_EASE }}
                        style={{ transformOrigin: 'left' }}
                        className="h-full w-full rounded-full bg-gradient-to-r from-[#C8A464] to-[#F3D797]"
                      />
                    </div>
                  </div>

                  {/* Longevity */}
                  <div className="mt-5 flex items-baseline justify-between">
                    <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#A39C92]">
                      Longevity
                    </span>
                    <span className="font-serif text-[20px] tracking-[0.02em] text-[#FAF7F2]">
                      {activeStage.longevity}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Tilt3D>
        </motion.div>
      </div>
    </section>
  );
}
