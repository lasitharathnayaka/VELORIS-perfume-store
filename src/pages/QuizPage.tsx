import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { perfumes } from '@/data/perfumes';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatPrice';

interface QuizOption {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

interface QuizStep {
  number: string;
  category: string;
  question: string;
  options: QuizOption[];
}

const quizSteps: QuizStep[] = [
  {
    number: '01',
    category: 'ATMOSPHERE',
    question: 'Where does your ideal evening unfold?',
    options: [
      {
        id: 'nocturnal-velvet',
        title: 'Nocturnal Velvet',
        description: 'Candlelit salons, smoked woods, and quiet velvet.',
        tags: ['midnight-oud', 'velvet-rose', 'smoked-cedar'],
      },
      {
        id: 'sunlit-mineral',
        title: 'Warm Golden Hour',
        description: 'Warm amber, sunset air, and smooth vanilla.',
        tags: ['golden-amber', 'smoked-cedar'],
      },
      {
        id: 'misty-atelier',
        title: 'Cool Rain & Linen',
        description: 'Fresh rain, soft iris petals, and crisp cotton.',
        tags: ['silver-iris', 'black-vetiver'],
      },
      {
        id: 'mediterranean-dusk',
        title: 'Coastal Breeze',
        description: 'Fresh citrus, sea air, and light cedarwood.',
        tags: ['white-neroli', 'black-vetiver'],
      },
    ],
  },
  {
    number: '02',
    category: 'FAVOURITE NOTES',
    question: 'Which scent notes appeal to you most?',
    options: [
      {
        id: 'smoked-oud',
        title: 'Smoked Oud & Woods',
        description: 'Deep roasted wood layered with warm amber resin.',
        tags: ['midnight-oud', 'golden-amber', 'smoked-cedar'],
      },
      {
        id: 'velvet-petals',
        title: 'Rich Florals & Spice',
        description: 'Velvet Damask rose petals touched with saffron.',
        tags: ['velvet-rose', 'silver-iris'],
      },
      {
        id: 'orris-mineral',
        title: 'Powdery Iris & Musk',
        description: 'Clean, soft iris root and smooth white musk.',
        tags: ['silver-iris', 'black-vetiver'],
      },
      {
        id: 'luminous-citrus',
        title: 'Fresh Citrus & Blossom',
        description: 'Bright bitter orange, neroli, and light woods.',
        tags: ['white-neroli', 'golden-amber'],
      },
    ],
  },
  {
    number: '03',
    category: 'STRENGTH',
    question: 'How noticeable would you like your scent to be?',
    options: [
      {
        id: 'intimate-veil',
        title: 'Light & Close',
        description: 'A soft, personal scent noticed up close.',
        tags: ['white-neroli', 'silver-iris'],
      },
      {
        id: 'tailored-aura',
        title: 'Balanced & Crisp',
        description: 'Clean, steady presence from morning to evening.',
        tags: ['black-vetiver', 'smoked-cedar', 'golden-amber'],
      },
      {
        id: 'magnetic-sillage',
        title: 'Rich & Lasting',
        description: 'Warm scent trail that stays in the room after you leave.',
        tags: ['velvet-rose', 'midnight-oud', 'golden-amber'],
      },
      {
        id: 'dramatic-extrait',
        title: 'Bold Evening Statement',
        description: 'Deep, smoky, and unmistakable for nights out.',
        tags: ['midnight-oud', 'velvet-rose'],
      },
    ],
  },
  {
    number: '04',
    category: 'OCCASION',
    question: 'When will you wear this perfume most?',
    options: [
      {
        id: 'daily-ritual',
        title: 'Everyday Wear',
        description: 'Effortless freshness suited for work and daytime.',
        tags: ['white-neroli', 'silver-iris', 'black-vetiver'],
      },
      {
        id: 'autumn-winter',
        title: 'Cool Evenings',
        description: 'Cosy nights, dinner dates, and warm amber tones.',
        tags: ['golden-amber', 'smoked-cedar', 'midnight-oud'],
      },
      {
        id: 'after-midnight',
        title: 'Special Occasions',
        description: 'Formal events, celebrations, and late evenings.',
        tags: ['midnight-oud', 'velvet-rose'],
      },
      {
        id: 'timeless-all',
        title: 'All Year Round',
        description: 'A versatile signature scent for any day or night.',
        tags: ['velvet-rose', 'black-vetiver', 'golden-amber'],
      },
    ],
  },
];

export default function QuizPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [completed, setCompleted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);
  const { addItem } = useCart();

  const currentStep = quizSteps[currentStepIndex];
  const selectedOptionId = answers[currentStepIndex];
  const progressPercent = ((currentStepIndex + 1) / quizSteps.length) * 100;

  const recommendedPerfume = useMemo(() => {
    const scores: Record<string, number> = {};

    Object.entries(answers).forEach(([stepIdxStr, optionId]) => {
      const step = quizSteps[Number(stepIdxStr)];
      const option = step?.options.find((o) => o.id === optionId);
      option?.tags.forEach((slug) => {
        scores[slug] = (scores[slug] ?? 0) + 1;
      });
    });

    const bestMatch = [...perfumes].sort(
      (a, b) => (scores[b.slug] ?? 0) - (scores[a.slug] ?? 0)
    )[0];

    return bestMatch ?? perfumes[0];
  }, [answers]);

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentStepIndex]: optionId }));
  };

  const handleContinue = () => {
    if (!selectedOptionId) return;
    if (currentStepIndex < quizSteps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStepIndex(0);
    setCompleted(false);
    setAddedToBag(false);
  };

  const handleAddRecommended = () => {
    const variant =
      recommendedPerfume.variants[recommendedPerfume.variants.length - 1];
    if (!variant) return;
    addItem(recommendedPerfume, variant.sizeMl, variant.price, true);
    setAddedToBag(true);
    window.setTimeout(() => setAddedToBag(false), 1800);
  };

  if (completed) {
    const primaryVariant =
      recommendedPerfume.variants[recommendedPerfume.variants.length - 1];

    return (
      <section className="min-h-[calc(100vh-5rem)] bg-transparent text-[#FAF7F2] flex items-center justify-center pt-32 pb-20 px-6">
        <div className="w-full max-w-[840px]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#E8C57B] font-semibold">
              Fragrance Finder Quiz
            </span>
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#B5AEA4]">
              Your Signature Match
            </span>
          </div>
          <div className="mt-2.5 h-[2px] w-full bg-[#E8C57B]" />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 items-center rounded-xl bg-[#141416] border border-white/[0.14] p-6 sm:p-8">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-[#09090A]">
              <img
                src={recommendedPerfume.images[0]}
                alt={recommendedPerfume.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                {recommendedPerfume.family} · {recommendedPerfume.concentration}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#FAF7F2]">
                {recommendedPerfume.name}
              </h1>
              <p className="mt-3 text-[14px] leading-relaxed text-[#C9C3B9]">
                {recommendedPerfume.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  ...recommendedPerfume.notes.top.slice(0, 1),
                  ...recommendedPerfume.notes.heart.slice(0, 2),
                  ...recommendedPerfume.notes.base.slice(0, 1),
                ].map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-white/[0.16] bg-[#1B1B1E] px-3.5 py-1 text-[11px] font-medium text-[#EAE5DC]"
                  >
                    {note}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddRecommended}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors cursor-pointer shadow-[0_8px_28px_rgba(232,197,123,0.25)]"
                >
                  {addedToBag ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      Add to Bag ·{' '}
                      {primaryVariant ? formatPrice(primaryVariant.price) : ''}
                    </>
                  )}
                </button>

                <Link
                  to={`/product/${recommendedPerfume.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.22] hover:border-[#E8C57B] px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#FAF7F2] transition-colors"
                >
                  Explore Notes
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                </Link>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#A39C92] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.7} />
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-5rem)] bg-transparent text-[#FAF7F2] flex items-center justify-center pt-32 pb-20 px-6">
      <div className="w-full max-w-[760px]">
        {/* Consultation Progress Header */}
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
            Fragrance Finder Quiz
          </span>
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#B5AEA4]">
            {currentStep.number} / 0{quizSteps.length}
          </span>
        </div>

        {/* Gold Progress Bar */}
        <div className="mt-2.5 h-[2px] w-full bg-white/[0.14] overflow-hidden">
          <div
            className="h-full bg-[#E8C57B] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question & 2x2 Option Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.number}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mt-10">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#A39C92]">
                {currentStep.number} · {currentStep.category}
              </p>
              <h1 className="mt-2.5 font-serif text-[34px] sm:text-[44px] font-light tracking-[0.01em] text-[#FAF7F2] leading-tight">
                {currentStep.question}
              </h1>
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentStep.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                return (
                  <motion.button
                    key={option.id}
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleSelectOption(option.id)}
                    className={`group rounded-lg p-6 text-left transition-colors duration-300 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#1D1812] border-[#E8C57B] shadow-[0_0_0_1px_rgba(232,197,123,0.25)]'
                        : 'bg-[#141416] border-white/[0.14] hover:border-white/[0.32] hover:bg-[#19191D]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-serif text-[21px] font-normal tracking-[0.01em] text-[#FAF7F2]">
                        {option.title}
                      </h2>

                      <span
                        className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isSelected
                            ? 'border-[#E8C57B]'
                            : 'border-white/[0.32] group-hover:border-[#E8C57B]'
                        }`}
                      >
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-[#E8C57B]" />
                        )}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#C9C3B9]">
                      {option.description}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer Actions */}
        <div className="mt-10 pt-6 border-t border-white/[0.12] flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStepIndex === 0}
            className={`text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
              currentStepIndex === 0
                ? 'text-[#5C5852] cursor-not-allowed'
                : 'text-[#C9C3B9] hover:text-[#FAF7F2] cursor-pointer'
            }`}
          >
            Previous
          </button>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedOptionId}
            className={`rounded-full px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
              selectedOptionId
                ? 'bg-[#E8C57B] hover:bg-[#F3D797] text-[#0D0C0B] cursor-pointer shadow-[0_8px_28px_rgba(232,197,123,0.26)]'
                : 'bg-[#2C2822] text-[#8E877D] border border-white/[0.08] cursor-not-allowed'
            }`}
          >
            {currentStepIndex === quizSteps.length - 1
              ? 'Reveal Scent'
              : 'Continue'}
          </button>
        </div>
      </div>
    </section>
  );
}
