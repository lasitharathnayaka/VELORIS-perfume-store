import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatPrice';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CartDrawer() {
  const { user } = useAuth();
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

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={closeDrawer}
            aria-hidden="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-[3px]"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            role="dialog"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="relative z-10 flex h-full w-full max-w-[430px] flex-col bg-[#121214] text-[#FAF7F2] border-l border-white/[0.14] shadow-[0_0_80px_rgba(0,0,0,0.9)] will-change-transform"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/[0.12] px-6 py-5">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-serif text-[24px] font-light tracking-[0.03em] text-[#FAF7F2]">
                  Your Bag
                </h2>
                <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4]">
                  ({totalCount})
                </span>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="text-[#C9C3B9] hover:text-[#E8C57B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-16">
                  <ShoppingBag
                    className="w-9 h-9 text-[#8E877D] mb-4"
                    strokeWidth={1.3}
                  />
                  <p className="font-serif text-2xl text-[#FAF7F2]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 text-[13px] text-[#B5AEA4] max-w-[260px]">
                    Discover our Colombo-crafted Eau de Parfum collection.
                  </p>
                  <Link
                    to="/collections"
                    onClick={closeDrawer}
                    className="mt-6 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={`${item.perfume.id}-${item.sizeMl}`}
                      className="flex gap-4 pb-5 border-b border-white/[0.1] last:border-b-0"
                    >
                      <Link
                        to={`/product/${item.perfume.slug}`}
                        onClick={closeDrawer}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-[4px] bg-[#09090A] border border-white/[0.12]"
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
                              className="font-serif text-[19px] text-[#FAF7F2] hover:text-[#E8C57B] transition-colors"
                            >
                              {item.perfume.name}
                            </Link>
                            <p className="mt-0.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#A39C92]">
                              {item.sizeMl}ML · Eau de Parfum
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.perfume.id, item.sizeMl)}
                            aria-label={`Remove ${item.perfume.name}`}
                            className="text-[#A39C92] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          {/* Quantity Stepper */}
                          <div className="inline-flex items-center rounded-full border border-white/[0.18] bg-[#1B1B1E]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.perfume.id, item.sizeMl, -1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[#D4CEC4] hover:text-[#E8C57B] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" strokeWidth={1.8} />
                            </button>
                            <span className="min-w-6 text-center text-[12px] font-medium text-[#FAF7F2]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.perfume.id, item.sizeMl, 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[#D4CEC4] hover:text-[#E8C57B] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" strokeWidth={1.8} />
                            </button>
                          </div>

                          <span className="text-[14px] font-semibold text-[#FAF7F2]">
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
              <div className="border-t border-white/[0.12] bg-[#0D0D0F] px-6 py-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B5AEA4]">
                    Subtotal
                  </span>
                  <span className="font-serif text-[24px] text-[#FAF7F2]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] text-[#B5AEA4]">
                  Free gift box &amp; 2ml sample vial included with your order.
                </p>

                <Link
                  to={user ? '/checkout' : '/login'}
                  state={
                    user
                      ? undefined
                      : {
                          from: '/checkout',
                          message:
                            'Please sign in or create an account to complete your purchase.',
                        }
                  }
                  onClick={closeDrawer}
                  className="mt-5 flex w-full items-center justify-center rounded-full bg-[#E8C57B] hover:bg-[#F3D797] active:scale-[0.99] py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-all duration-200 shadow-[0_8px_28px_rgba(232,197,123,0.28)]"
                >
                  {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
