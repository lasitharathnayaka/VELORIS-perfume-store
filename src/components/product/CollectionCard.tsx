import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import type { Perfume } from '@/types';
import { formatPrice } from '@/utils/formatPrice';
import { useCart } from '@/hooks/useCart';

interface CollectionCardProps {
  perfume: Perfume;
  variant?: 'wide' | 'portrait';
}

export default function CollectionCard({
  perfume,
  variant = 'portrait',
}: CollectionCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const primaryVariant = perfume.variants[perfume.variants.length - 1];

  const handleQuickAdd = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!primaryVariant) return;

    addItem(perfume, primaryVariant.sizeMl, primaryVariant.price, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Link
      to={`/product/${perfume.slug}`}
      className="group flex flex-col rounded-md bg-[#121212] border border-white/[0.05] hover:border-white/[0.13] p-4 transition-all duration-500"
    >
      {/* Image Frame */}
      <div
        className={`relative w-full overflow-hidden rounded-[3px] bg-[#0a0a0a] ${
          variant === 'wide' ? 'aspect-[4/3]' : 'aspect-[4/5]'
        }`}
      >
        <img
          src={perfume.images[0]}
          alt={perfume.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Card Footer */}
      <div className="pt-4 pb-0.5 px-0.5 flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[18px] sm:text-[19px] font-normal tracking-[0.02em] text-[#f4f1ea] group-hover:text-white transition-colors">
            {perfume.name}
          </h3>
          {primaryVariant && (
            <span className="text-[12px] font-medium tracking-[0.04em] text-[#f4f1ea]">
              {formatPrice(primaryVariant.price)}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] tracking-[0.18em] uppercase text-[#7a766f]">
            {perfume.keyNote}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[9px] font-medium tracking-[0.16em] uppercase transition-all duration-200 cursor-pointer ${
              justAdded
                ? 'bg-[#e2be7d] text-[#090909] border border-[#e2be7d]'
                : 'bg-white/[0.05] text-[#ded9d0] border border-white/[0.08] hover:bg-[#e2be7d] hover:text-[#090909] hover:border-[#e2be7d]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-2.5 h-2.5" strokeWidth={2.2} />
                Added
              </>
            ) : (
              <>
                <Plus className="w-2.5 h-2.5" strokeWidth={2} />
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
