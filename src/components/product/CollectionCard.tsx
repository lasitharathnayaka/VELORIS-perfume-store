import { useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Heart, Plus } from 'lucide-react';
import type { Perfume } from '@/types';
import { formatPrice } from '@/utils/formatPrice';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/hooks/useCart';
import Tilt3D from '@/components/common/Tilt3D';

interface CollectionCardProps {
  perfume: Perfume;
}

export default function CollectionCard({ perfume }: CollectionCardProps) {
  const { addItem } = useCart();
  const { user, isPerfumeSaved, toggleSavedPerfume } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [justAdded, setJustAdded] = useState(false);

  const primaryVariant = perfume.variants[perfume.variants.length - 1];
  const saved = isPerfumeSaved(perfume.slug);

  const handleToggleSave = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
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
  };

  const handleQuickAdd = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!primaryVariant) return;

    addItem(perfume, primaryVariant.sizeMl, primaryVariant.price, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Tilt3D maxTilt={6} liftY={-5} className="h-full">
      <Link
        to={`/product/${perfume.slug}`}
        className="group flex h-full flex-col rounded-md bg-[#141416]/80 backdrop-blur-md border border-white/[0.14] hover:border-[#E8C57B]/65 hover:shadow-[0_16px_36px_rgba(232,197,123,0.12)] p-3 transition-all duration-500"
      >
        {/* Compact Portrait Image Frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[#09090A]">
          <img
            src={perfume.images[0]}
            alt={perfume.name}
            loading="lazy"
            className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />

          <button
            type="button"
            onClick={handleToggleSave}
            aria-label={
              saved ? `Remove ${perfume.name} from saved` : `Save ${perfume.name}`
            }
            title={saved ? 'Saved in your account' : 'Save perfume'}
            className={`absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md border transition-all duration-200 cursor-pointer ${
              saved
                ? 'bg-[#1D1811]/90 border-[#E8C57B] text-[#E8C57B] shadow-[0_4px_14px_rgba(232,197,123,0.28)]'
                : 'bg-black/55 border-white/[0.18] text-[#FAF7F2]/85 hover:border-[#E8C57B]/70 hover:text-[#E8C57B]'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 transition-transform ${
                saved ? 'fill-[#E8C57B] scale-110' : ''
              }`}
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* Compact Card Footer */}
        <div className="pt-3.5 pb-0.5 px-0.5 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-[18px] font-normal tracking-[0.01em] text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors truncate">
              {perfume.name}
            </h3>
            {primaryVariant && (
              <span className="text-[13px] font-semibold tracking-[0.02em] text-[#FAF7F2] shrink-0">
                {formatPrice(primaryVariant.price)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#A39C92] truncate">
              {perfume.keyNote}
            </span>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.12em] uppercase transition-all duration-200 cursor-pointer shrink-0 ${
                justAdded
                  ? 'bg-[#E8C57B] text-[#0A0A0B] border border-[#E8C57B]'
                  : 'bg-[#1D1D21] text-[#FAF7F2] border border-white/[0.18] hover:bg-[#E8C57B] hover:text-[#0A0A0B] hover:border-[#E8C57B]'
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
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </Link>
    </Tilt3D>
  );
}
