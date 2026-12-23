import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, ShoppingBag, X } from 'lucide-react';
import { getPerfumeBySlug } from '@/services/productService';
import { perfumes } from '@/data/perfumes';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatPrice';
import ScentNotesShowcase from '@/components/product/ScentNotesShowcase';

type AccordionKey = 'notes' | 'craftsmanship' | 'shipping';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const perfume =
    (slug ? getPerfumeBySlug(slug) : undefined) ??
    getPerfumeBySlug('rose-dobsidienne') ??
    perfumes[0];

  const { addItem } = useCart();

  // Default to 50ml variant if available, otherwise first variant
  const defaultVariant =
    perfume.variants.find((v) => v.sizeMl === 50) ?? perfume.variants[0];

  const [selectedSizeMl, setSelectedSizeMl] = useState<number>(
    defaultVariant?.sizeMl ?? 50
  );
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>(
    'notes'
  );

  useEffect(() => {
    const nextDefault =
      perfume.variants.find((v) => v.sizeMl === 50) ?? perfume.variants[0];
    setSelectedSizeMl(nextDefault?.sizeMl ?? 50);
    setActiveImageIndex(0);
    setOpenAccordion('notes');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [perfume]);

  const activeVariant =
    perfume.variants.find((v) => v.sizeMl === selectedSizeMl) ??
    perfume.variants[0];

  const activeImage = perfume.images[activeImageIndex] ?? perfume.images[0];

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const handleAddToBag = () => {
    if (!activeVariant) return;
    addItem(perfume, activeVariant.sizeMl, activeVariant.price, true);
  };

  const accordionItems: {
    key: AccordionKey;
    title: string;
    content: string;
  }[] = [
    {
      key: 'notes',
      title: 'OLFACTORY NOTES',
      content: `Top: ${perfume.notes.top.join(', ')}. Heart: ${perfume.notes.heart.join(', ')}. Base: ${perfume.notes.base.join(', ')}.`,
    },
    {
      key: 'craftsmanship',
      title: 'CRAFTSMANSHIP & INGREDIENTS',
      content:
        'Compounded in Grasse at 22% parfum concentration and cold-macerated for eight weeks in small numbered batches. Cruelty-free, paraben-free, and housed in heavy architectural French crystal.',
    },
    {
      key: 'shipping',
      title: 'SHIPPING & PRESENTATION',
      content:
        'Presented in our signature obsidian coffret with a hand-stamped wax seal and complimentary 2ml discovery vial so you may experience the fragrance on skin before unsealing the full flacon.',
    },
  ];

  return (
    <div className="bg-[#090909]">
      {/* Primary Product Detail Section */}
      <section className="mx-auto max-w-[1320px] px-6 sm:px-10 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Left: Main Image + 3-Thumbnail Gallery */}
          <div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-[#060606] border border-white/[0.05]">
              <img
                src={activeImage}
                alt={perfume.name}
                className="h-full w-full object-cover object-center transition-opacity duration-300"
              />
            </div>

            {perfume.images.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3.5">
                {perfume.images.slice(0, 3).map((imgSrc, idx) => {
                  const isActive = idx === activeImageIndex;
                  return (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View ${perfume.name} angle ${idx + 1}`}
                      className={`aspect-[4/3] overflow-hidden rounded-[3px] bg-[#070707] border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#9e9990] opacity-100'
                          : 'border-white/[0.06] opacity-70 hover:opacity-100 hover:border-white/[0.2]'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        className="h-full w-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Purchase & Fragrance Details */}
          <div className="lg:pt-2 max-w-[520px]">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#c8a464]">
              {perfume.concentration} · Grasse
            </p>

            <h1 className="mt-2 font-serif text-[36px] sm:text-[44px] font-light tracking-[0.01em] text-[#f4f1ea] leading-tight">
              {perfume.name}
            </h1>

            {activeVariant && (
              <p className="mt-2 text-[15px] font-medium tracking-[0.04em] text-[#e8e4dc]">
                {formatPrice(activeVariant.price)}
              </p>
            )}

            <p className="mt-6 text-[13px] leading-relaxed text-[#9e9990]">
              {perfume.description}
            </p>

            {/* Flacon Size Selector */}
            <div className="mt-8">
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#7a766f]">
                Select Flacon Size
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {perfume.variants.map((variant) => {
                  const isSelected = variant.sizeMl === selectedSizeMl;
                  return (
                    <button
                      key={variant.sizeMl}
                      type="button"
                      onClick={() => setSelectedSizeMl(variant.sizeMl)}
                      className={`rounded-full px-5 py-2 text-[10px] tracking-[0.18em] uppercase transition-all duration-200 cursor-pointer border ${
                        isSelected
                          ? 'bg-[#1a1510] border-[#c8a464] text-[#e2be7d]'
                          : 'bg-[#121212] border-white/[0.07] text-[#8a857e] hover:border-white/[0.22] hover:text-[#f4f1ea]'
                      }`}
                    >
                      {variant.sizeMl}ML
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to Bag Button */}
            <div className="mt-6">
              <button
                type="button"
                onClick={handleAddToBag}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#e2be7d] hover:bg-[#edd19b] active:scale-[0.98] px-8 py-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] transition-all duration-300 shadow-[0_8px_30px_rgba(226,190,125,0.2)] cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
                Add to Bag — {activeVariant ? formatPrice(activeVariant.price) : ''}
              </button>
            </div>

            {/* Details Accordion */}
            <div className="mt-10 border-t border-white/[0.07]">
              {accordionItems.map((item) => {
                const isOpen = openAccordion === item.key;
                return (
                  <div
                    key={item.key}
                    className="border-b border-white/[0.07]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className="flex w-full items-center justify-between py-4 text-left cursor-pointer group"
                    >
                      <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#e8e4dc] group-hover:text-[#e2be7d] transition-colors">
                        {item.title}
                      </span>
                      {isOpen ? (
                        <X
                          className="w-3.5 h-3.5 text-[#8a857e]"
                          strokeWidth={1.6}
                        />
                      ) : (
                        <Plus
                          className="w-3.5 h-3.5 text-[#8a857e]"
                          strokeWidth={1.6}
                        />
                      )}
                    </button>

                    {isOpen && (
                      <p className="pb-5 text-[12px] leading-relaxed text-[#8a857e]">
                        {item.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Scent Notes Breakdown (Screen #2) */}
      <ScentNotesShowcase
        name={perfume.name}
        image={perfume.images[0]}
        stages={[
          {
            id: 'top',
            number: '01',
            label: 'TOP NOTES',
            ingredients: perfume.notes.top,
            intensity: Math.max(55, perfume.intensity - 18),
            longevity: '2–3 hrs',
          },
          {
            id: 'heart',
            number: '02',
            label: 'HEART NOTES',
            ingredients: perfume.notes.heart,
            intensity: perfume.intensity,
            longevity: perfume.longevity,
          },
          {
            id: 'base',
            number: '03',
            label: 'BASE NOTES',
            ingredients: perfume.notes.base,
            intensity: Math.min(98, perfume.intensity + 7),
            longevity: '14+ hrs',
          },
        ]}
      />
    </div>
  );
}
