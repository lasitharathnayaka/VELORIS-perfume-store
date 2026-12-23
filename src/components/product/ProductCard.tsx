import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Perfume } from '@/types';
import { formatPrice } from '@/utils/formatPrice';
import Tilt3D from '@/components/common/Tilt3D';

interface ProductCardProps {
  perfume: Perfume;
}

export default function ProductCard({ perfume }: ProductCardProps) {
  const primaryVariant = perfume.variants[perfume.variants.length - 1];
  const concentrationShort =
    perfume.concentration === 'Eau de Parfum'
      ? 'EDP'
      : perfume.concentration === 'Eau de Toilette'
        ? 'EDT'
        : perfume.concentration.toUpperCase();

  return (
    <Tilt3D maxTilt={6} liftY={-6}>
      <Link
        to={`/product/${perfume.slug}`}
        className="group block rounded-md bg-[#141416]/80 backdrop-blur-md border border-white/[0.14] hover:border-[#E8C57B]/65 hover:shadow-[0_16px_36px_rgba(232,197,123,0.12)] p-3 transition-all duration-500"
      >
        {/* Bottle Portrait Frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[#09090A]">
          <img
            src={perfume.images[0]}
            alt={perfume.name}
            loading="lazy"
            className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </div>

        {/* Card Footer */}
        <div className="pt-3.5 pb-0.5 px-0.5">
          <h3 className="font-serif text-[19px] font-normal tracking-[0.02em] text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors">
            {perfume.name}
          </h3>

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#A39C92]">
                {concentrationShort}
              </span>
              {primaryVariant && (
                <span className="text-[14px] font-semibold tracking-[0.02em] text-[#FAF7F2]">
                  {formatPrice(primaryVariant.price)}
                </span>
              )}
            </div>

            <ArrowRight
              className="w-4 h-4 text-[#B5AEA4] group-hover:text-[#E8C57B] group-hover:translate-x-1 transition-all duration-300"
              strokeWidth={1.7}
            />
          </div>
        </div>
      </Link>
    </Tilt3D>
  );
}
