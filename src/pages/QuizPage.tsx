import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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
        tags: ['oud-nocturne', 'rose-dobsidienne', 'cedre-fumee'],
      },
      {
        id: 'sunlit-mineral',
        title: 'Sunlit Mineral',
        description: 'Warm limestone, golden hour, and dry amber resin.',
        tags: ['ambre-solaire', 'cedre-fumee'],
      },
      {
        id: 'misty-atelier',
        title: 'Misty Atelier',
        description: 'Cool rain on glass, botanical iris, and raw linen.',
        tags: ['iris-cendre', 'vetiver-noir'],
      },
      {
        id: 'mediterranean-dusk',
        title: 'Mediterranean Dusk',
        description: 'Bitter citrus groves, sea salt, and coastal cedar.',
        tags: ['neroli-blanc', 'vetiver-noir'],
      },
    ],
  },
  {
    number: '02',
    category: 'SIGNATURE ACCORD',
    question: 'Which raw material draws you closer?',
    options: [
      {
        id: 'smoked-oud',
        title: 'Smoked Oud & Resin',
        description: 'Deep charred heartwood layered with warm labdanum.',
        tags: ['oud-nocturne', 'ambre-solaire', 'cedre-fumee'],
      },
      {
        id: 'velvet-petals',
        title: 'Dark Florals & Spice',
        description: 'Damask rose petals brushed with crimson saffron.',
        tags: ['rose-dobsidienne', 'iris-cendre'],
      },
      {
        id: 'orris-mineral',
        title: 'Powdery Orris & Suede',
        description: 'Silky Florentine iris butter and dry cedarwood ash.',
        tags: ['iris-cendre', 'vetiver-noir'],
      },
      {
        id: 'luminous-citrus',
        title: 'Bitter Citrus & Blossom',
        description: 'Sun-ripened neroli, petitgrain, and crisp white musk.',
        tags: ['neroli-blanc', 'ambre-solaire'],
      },
    ],
  },
  {
    number: '03',
    category: 'PRESENCE',
    question: 'How should your trail linger in a room?',
    options: [
      {
        id: 'intimate-veil',
        title: 'Intimate Skin Veil',
        description: 'A quiet whisper discovered only in close conversation.',
        tags: ['neroli-blanc', 'iris-cendre'],
      },
      {
        id: 'tailored-aura',
        title: 'Tailored Silhouette',
        description: 'Balanced, architectural clarity from morning to night.',
        tags: ['vetiver-noir', 'cedre-fumee', 'ambre-solaire'],
      },
      {
        id: 'magnetic-sillage',
        title: 'Magnetic Sillage',
        description: 'Rich, enveloping warmth that lingers long after you leave.',
        tags: ['rose-dobsidienne', 'oud-nocturne', 'ambre-solaire'],
      },
      {
        id: 'dramatic-extrait',
        title: 'Nocturnal Statement',
        description: 'Unapologetically dark, smoky, and deeply hypnotic.',
        tags: ['oud-nocturne', 'rose-dobsidienne'],
      },
    ],
  },
  {
    number: '04',
    category: 'OCCASION',
    question: 'When will this fragrance become your signature?',
    options: [
      {
        id: 'daily-ritual',
        title: 'Daily Ritual',
        description: 'Effortless elegance tailored for sunlit hours and ateliers.',
        tags: ['neroli-blanc', 'iris-cendre', 'vetiver-noir'],
      },
      {
        id: 'autumn-winter',
        title: 'Fireside & Cashmere',
        description: 'Crisp evenings, heavy wool coats, and amber warmth.',
        tags: ['ambre-solaire', 'cedre-fumee', 'oud-nocturne'],
      },
      {
        id: 'after-midnight',
        title: 'After Midnight',
        description: 'Private dinners, velvet interiors, and late-night intrigue.',
        tags: ['oud-nocturne', 'rose-dobsidienne'],
      },
      {
        id: 'timeless-all',
        title: 'Every Season',
        description: 'A singular, unmistakable signature worn year-round.',
        tags: ['rose-dobsidienne', 'vetiver-noir', 'ambre-solaire'],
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
      <section className="min-h-[calc(100vh-5rem)] bg-[#090909] flex items-center justify-center pt-28 pb-20 px-6">
        <div className="w-full max-w-[820px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#c8a464] font-medium">
              Scent Finder Consultation
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a857e]">
              Your Signature Match
            </span>
          </div>
          <div className="mt-2.5 h-[1.5px] w-full bg-[#c8a464]" />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 items-center rounded-xl bg-[#111111] border border-white/[0.06] p-6 sm:p-8">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-[#0a0a0a]">
              <img
                src={recommendedPerfume.images[0]}
                alt={recommendedPerfume.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#c8a464]">
                {recommendedPerfume.family} · {recommendedPerfume.concentration}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#f4f1ea]">
                {recommendedPerfume.name}
              </h1>
              <p className="mt-3 text-[13px] leading-relaxed text-[#a8a39b]">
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
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[10px] tracking-[0.12em] text-[#d6d1c9]"
                  >
                    {note}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddRecommended}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e2be7d] hover:bg-[#edd19b] px-7 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#090909] transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] hover:border-[#e2be7d]/60 px-6 py-3 text-[10px] tracking-[0.2em] uppercase text-[#f4f1ea] transition-colors"
                >
                  Explore Notes
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </Link>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#7a766f] hover:text-[#f4f1ea] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
                Retake Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-5rem)] bg-[#090909] flex items-center justify-center pt-28 pb-20 px-6">
      <div className="w-full max-w-[740px]">
        {/* Consultation Progress Header */}
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#c8a464]">
            Scent Finder Consultation
          </span>
          <span className="text-[10px] tracking-[0.2em] text-[#8a857e]">
            {currentStep.number} / 0{quizSteps.length}
          </span>
        </div>

        {/* Thin Gold Progress Bar */}
        <div className="mt-2.5 h-[1.5px] w-full bg-white/[0.08] overflow-hidden">
          <div
            className="h-full bg-[#c8a464] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question Header */}
        <div className="mt-10">
          <p className="text-[9px] tracking-[0.22em] uppercase text-[#7a766f]">
            {currentStep.number} · {currentStep.category}
          </p>
          <h1 className="mt-2.5 font-serif text-[32px] sm:text-[42px] font-light tracking-[0.01em] text-[#f4f1ea] leading-tight">
            {currentStep.question}
          </h1>
        </div>

        {/* 2x2 Option Grid */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentStep.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(option.id)}
                className={`group rounded-lg p-6 text-left transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#161310] border-[#e2be7d]/60 shadow-[0_0_0_1px_rgba(226,190,125,0.18)]'
                    : 'bg-[#111111] border-white/[0.06] hover:border-white/[0.15] hover:bg-[#141414]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-serif text-[19px] font-normal tracking-[0.01em] text-[#f4f1ea]">
                    {option.title}
                  </h2>

                  {/* Minimal Circular Radio Indicator */}
                  <span
                    className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#e2be7d]'
                        : 'border-white/[0.18] group-hover:border-white/[0.35]'
                    }`}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-[#e2be7d]" />
                    )}
                  </span>
                </div>

                <p className="mt-2.5 text-[11px] leading-relaxed text-[#7a766f]">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStepIndex === 0}
            className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${
              currentStepIndex === 0
                ? 'text-[#4a4743] cursor-not-allowed'
                : 'text-[#9a958d] hover:text-[#f4f1ea] cursor-pointer'
            }`}
          >
            Previous
          </button>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedOptionId}
            className={`rounded-full px-8 py-3 text-[10px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 ${
              selectedOptionId
                ? 'bg-[#e2be7d] hover:bg-[#edd19b] text-[#090909] cursor-pointer shadow-[0_8px_28px_rgba(226,190,125,0.2)]'
                : 'bg-[#5a4c36] text-[#1a1611] cursor-not-allowed opacity-85'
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
