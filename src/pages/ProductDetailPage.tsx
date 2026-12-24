import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Plus, ShoppingBag, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useStoreData } from '@/context/StoreDataContext';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatPrice';
import ScentNotesShowcase from '@/components/product/ScentNotesShowcase';

type AccordionKey = 'notes' | 'craftsmanship' | 'shipping';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isPerfumeSaved, toggleSavedPerfume } = useAuth();
  const { perfumes } = useStoreData();
  const perfume =
    (slug ? perfumes.find((p) => p.slug === slug) : undefined) ??
    perfumes.find((p) => p.slug === 'velvet-rose') ??
    perfumes[0];

  const { addItem } = useCart();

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
      title: 'FRAGRANCE NOTES',
      content: `Top: ${perfume.notes.top.join(', ')}. Heart: ${perfume.notes.heart.join(', ')}. Base: ${perfume.notes.base.join(', ')}.`,
    },
    {
      key: 'craftsmanship',
      title: 'CRAFTSMANSHIP & INGREDIENTS',
      content:
        'Blended in Colombo at 22% perfume oil strength using fine Ceylon spices and global botanicals, then slow-aged for eight weeks in small batches. Cruelty-free, paraben-free, and bottled in heavy crystal glass.',
    },
    {
      key: 'shipping',
      title: 'DELIVERY & GIFT BOXING',
      content:
        'Packed in our signature gift box with a free 2ml sample vial so you can try the fragrance on your skin before opening the full bottle.',
    },
  ];

  return (
    <div className="bg-transparent text-[#FAF7F2]">
      {/* Primary Product Detail Section */}
      <section className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-32 pb-20">
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#B5AEA4] hover:text-[#E8C57B] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Left: Main Image + 3-Thumbnail Gallery */}
          <div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#060607] border border-white/[0.14]">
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
                      className={`aspect-[4/3] overflow-hidden rounded-[4px] bg-[#09090A] border-2 transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#E8C57B] opacity-100'
                          : 'border-white/[0.1] opacity-75 hover:opacity-100 hover:border-white/[0.3]'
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
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
              {perfume.concentration} · Colombo
            </p>

            <h1 className="mt-2 font-serif text-[38px] sm:text-[46px] font-light tracking-[0.01em] text-[#FAF7F2] leading-tight">
              {perfume.name}
            </h1>

            {activeVariant && (
              <p className="mt-2 text-[18px] font-semibold tracking-[0.02em] text-[#FAF7F2]">
                {formatPrice(activeVariant.price)}
              </p>
            )}

            <p className="mt-6 text-[14px] leading-relaxed text-[#C9C3B9]">
              {perfume.description}
            </p>

            {/* Flacon Size Selector */}
            <div className="mt-8">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B5AEA4]">
                Select Bottle Size
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                {perfume.variants.map((variant) => {
                  const isSelected = variant.sizeMl === selectedSizeMl;
                  return (
                    <button
                      key={variant.sizeMl}
                      type="button"
                      onClick={() => setSelectedSizeMl(variant.sizeMl)}
                      className={`rounded-full px-6 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-all duration-200 cursor-pointer border ${
                        isSelected
                          ? 'bg-[#221C13] border-[#E8C57B] text-[#E8C57B]'
                          : 'bg-[#1B1B1E] border-white/[0.16] text-[#D4CEC4] hover:border-white/[0.4] hover:text-[#FAF7F2]'
                      } ${!variant.inStock ? 'opacity-50' : ''}`}
                    >
                      {variant.sizeMl}ML{!variant.inStock ? ' · Sold Out' : ''}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to Bag & Save Buttons */}
            <div className="mt-7">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={activeVariant ? !activeVariant.inStock : false}
                  onClick={handleAddToBag}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.98] px-9 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-all duration-300 shadow-[0_10px_32px_rgba(232,197,123,0.28)] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
                  {activeVariant && !activeVariant.inStock
                    ? 'Currently Out of Stock'
                    : `Add to Bag — ${activeVariant ? formatPrice(activeVariant.price) : ''}`}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!user) {
                      navigate('/login', {
                        state: {
                          from: `${location.pathname}${location.search}`,
                          message:
                            'Please sign in or create an account to save your favourite perfumes.',
                        },
                      });
                      return;
                    }
                    toggleSavedPerfume(perfume.slug);
                  }}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-4 text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-200 cursor-pointer ${
                    isPerfumeSaved(perfume.slug)
                      ? 'bg-[#221C13] border-[#E8C57B] text-[#E8C57B]'
                      : 'bg-[#1B1B1E] border-white/[0.18] text-[#FAF7F2] hover:border-[#E8C57B]/70 hover:text-[#E8C57B]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isPerfumeSaved(perfume.slug) ? 'fill-[#E8C57B]' : ''
                    }`}
                    strokeWidth={1.8}
                  />
                  {isPerfumeSaved(perfume.slug) ? 'Saved' : 'Save'}
                </button>
              </div>
              <p className="mt-3 text-[12px] text-[#A39C92]">
                Includes a free 2ml sample vial &amp; free island-wide delivery.
              </p>
            </div>

            {/* Details Accordion */}
            <div className="mt-9 border-t border-white/[0.14]">
              {accordionItems.map((item) => {
                const isOpen = openAccordion === item.key;
                return (
                  <div
                    key={item.key}
                    className="border-b border-white/[0.14]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className="flex w-full items-center justify-between py-4 text-left cursor-pointer group"
                    >
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors">
                        {item.title}
                      </span>
                      {isOpen ? (
                        <X
                          className="w-4 h-4 text-[#B5AEA4]"
                          strokeWidth={1.7}
                        />
                      ) : (
                        <Plus
                          className="w-4 h-4 text-[#B5AEA4]"
                          strokeWidth={1.7}
                        />
                      )}
                    </button>

                    {isOpen && (
                      <p className="pb-5 text-[13px] leading-relaxed text-[#C9C3B9]">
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

      {/* Interactive Scent Notes Breakdown */}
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
