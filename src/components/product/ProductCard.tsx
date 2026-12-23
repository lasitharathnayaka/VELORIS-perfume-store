import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Perfume } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

interface ProductCardProps {
  perfume: Perfume;
}

export default function ProductCard({ perfume }: ProductCardProps) {
  // Display the signature 100ml price (or highest variant) to match the luxury catalog pricing
  const primaryVariant = perfume.variants[perfume.variants.length - 1];
  const concentrationShort =
    perfume.concentration === 'Eau de Parfum'
      ? 'EDP'
      : perfume.concentration === 'Eau de Toilette'
        ? 'EDT'
        : perfume.concentration.toUpperCase();

  return (
    <Link
      to={`/product/${perfume.slug}`}
      className="group block rounded-md bg-[#121212] border border-white/[0.05] hover:border-white/[0.14] p-4 transition-all duration-500"
    >
      {/* Bottle Portrait Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[#0a0a0a]">
        <img
          src={perfume.images[0]}
          alt={perfume.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Card Footer */}
      <div className="pt-5 pb-1 px-0.5">
        <h3 className="font-serif text-[19px] font-normal tracking-[0.02em] text-[#f4f1ea] group-hover:text-white transition-colors">
          {perfume.name}
        </h3>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="text-[9px] tracking-[0.18em] uppercase text-[#7a766f]">
              {concentrationShort}
            </span>
            {primaryVariant && (
              <span className="text-[12px] font-medium tracking-[0.04em] text-[#e8e4dc]">
                {formatPrice(primaryVariant.price)}
              </span>
            )}
          </div>

          <ArrowRight
            className="w-3.5 h-3.5 text-[#7a766f] group-hover:text-[#e2be7d] group-hover:translate-x-1 transition-all duration-300"
            strokeWidth={1.6}
          />
        </div>
      </div>
    </Link>
  );
}
