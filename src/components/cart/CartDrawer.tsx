import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatPrice';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    subtotal,
    totalCount,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-label="Shopping Bag"
        className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-[#0d0d0d] border-l border-white/[0.08] shadow-[0_0_80px_rgba(0,0,0,0.85)]"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-serif text-[22px] font-light tracking-[0.04em] text-[#f4f1ea]">
              Your Bag
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a857e]">
              ({totalCount})
            </span>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="text-[#8a857e] hover:text-[#f4f1ea] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-16">
              <ShoppingBag
                className="w-8 h-8 text-[#4a4743] mb-4"
                strokeWidth={1.2}
              />
              <p className="font-serif text-xl text-[#f4f1ea]">
                Your bag is empty
              </p>
              <p className="mt-2 text-[12px] text-[#7a766f] max-w-[240px]">
                Discover our Grasse-crafted Eau de Parfum collection.
              </p>
              <Link
                to="/collections"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-[#e2be7d] hover:bg-[#edd19b] px-7 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#090909] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li
                  key={`${item.perfume.id}-${item.sizeMl}`}
                  className="flex gap-4 pb-6 border-b border-white/[0.06] last:border-b-0"
                >
                  <Link
                    to={`/product/${item.perfume.slug}`}
                    onClick={closeDrawer}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-[3px] bg-[#070707] border border-white/[0.06]"
                  >
                    <img
                      src={item.perfume.images[0]}
                      alt={item.perfume.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.perfume.slug}`}
                          onClick={closeDrawer}
                          className="font-serif text-[17px] text-[#f4f1ea] hover:text-[#e2be7d] transition-colors"
                        >
                          {item.perfume.name}
                        </Link>
                        <p className="mt-0.5 text-[9px] tracking-[0.18em] uppercase text-[#7a766f]">
                          {item.sizeMl}ML · Eau de Parfum
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.perfume.id, item.sizeMl)}
                        aria-label={`Remove ${item.perfume.name}`}
                        className="text-[#6e6a64] hover:text-[#f4f1ea] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#141414]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.perfume.id, item.sizeMl, -1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-[#a39e96] hover:text-[#f4f1ea] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.6} />
                        </button>
                        <span className="min-w-6 text-center text-[11px] text-[#f4f1ea]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.perfume.id, item.sizeMl, 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-[#a39e96] hover:text-[#f4f1ea] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.6} />
                        </button>
                      </div>

                      <span className="text-[13px] font-medium text-[#f4f1ea]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/[0.07] bg-[#0a0a0a] px-6 py-6">
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#8a857e]">
                Subtotal
              </span>
              <span className="font-serif text-[22px] text-[#f4f1ea]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#7a766f]">
              Complimentary wax-sealed gift box &amp; 2ml discovery vial included.
            </p>

            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="mt-5 flex w-full items-center justify-center rounded-full bg-[#e2be7d] hover:bg-[#edd19b] active:scale-[0.99] py-3.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#090909] transition-all duration-200 shadow-[0_8px_28px_rgba(226,190,125,0.2)]"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
