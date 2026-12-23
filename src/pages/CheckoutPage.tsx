import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Lock } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { perfumes } from '@/data/perfumes';
import { formatPrice } from '@/utils/formatPrice';
import type { CartItem } from '@/types';

type CheckoutStep = 1 | 2 | 3 | 4;
type DeliveryMethod = 'complimentary' | 'express';

const stepLabels: { step: CheckoutStep; number: string; label: string }[] = [
  { step: 1, number: '01', label: 'SHIPPING' },
  { step: 2, number: '02', label: 'DELIVERY' },
  { step: 3, number: '03', label: 'PAYMENT' },
  { step: 4, number: '04', label: 'CONFIRMATION' },
];

const fallbackPreviewItems: CartItem[] = [
  {
    perfume:
      perfumes.find((p) => p.slug === 'rose-dobsidienne') ?? perfumes[0],
    sizeMl: 50,
    unitPrice: 220,
    quantity: 1,
  },
  {
    perfume: perfumes.find((p) => p.slug === 'oud-nocturne') ?? perfumes[0],
    sizeMl: 50,
    unitPrice: 220,
    quantity: 1,
  },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, openDrawer, clearCart } = useCart();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [fullName, setFullName] = useState('Camille Laurent');
  const [email, setEmail] = useState('camille.laurent@atelier-mail.fr');
  const [street, setStreet] = useState('14 Rue Saint-Honoré');
  const [city, setCity] = useState('Paris');
  const [postalCode, setPostalCode] = useState('75001');
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>('complimentary');
  const [sampleChoice, setSampleChoice] = useState('Iris Cendré (2ml)');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8914');
  const [expiry, setExpiry] = useState('09 / 29');
  const [cvc, setCvc] = useState('842');
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    items: CartItem[];
    total: number;
    orderId: string;
  } | null>(null);

  const displayItems =
    step === 4 && confirmedSnapshot
      ? confirmedSnapshot.items
      : items.length > 0
        ? items
        : fallbackPreviewItems;

  const baseSubtotal =
    items.length > 0
      ? subtotal
      : displayItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  const deliveryCost = deliveryMethod === 'express' ? 25 : 0;
  const total =
    step === 4 && confirmedSnapshot
      ? confirmedSnapshot.total
      : baseSubtotal + deliveryCost;

  const handleReturnToBag = () => {
    navigate('/collections');
    window.setTimeout(() => openDrawer(), 50);
  };

  const handleShippingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleDeliverySubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmedSnapshot({
      items: displayItems,
      total: baseSubtotal + deliveryCost,
      orderId: `VL-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    clearCart();
    setStep(4);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090909] text-[#f4f1ea]">
      {/* Dedicated Private Checkout Header */}
      <header className="border-b border-white/[0.06] bg-[#090909]">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 h-16 grid grid-cols-3 items-center">
          <div className="flex items-center">
            <button
              type="button"
              onClick={handleReturnToBag}
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#9a958d] hover:text-[#f4f1ea] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span className="hidden sm:inline">Return to Bag</span>
            </button>
          </div>

          <div className="flex justify-center">
            <Link
              to="/"
              className="font-serif text-[16px] sm:text-[18px] font-medium tracking-[0.25em] uppercase text-[#f4f1ea] whitespace-nowrap"
            >
              VELORIS
            </Link>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Lock className="w-3.5 h-3.5 text-[#c8a464]" strokeWidth={1.6} />
            <span className="hidden sm:inline text-[10px] tracking-[0.2em] uppercase text-[#8a857e]">
              Private Checkout
            </span>
          </div>
        </div>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 mx-auto w-full max-w-[1200px] px-6 sm:px-10 pt-10 pb-20">
        {/* 4-Step Progress Breadcrumb */}
        <nav
          aria-label="Checkout progress"
          className="flex flex-wrap items-center gap-3 sm:gap-4 pb-6 border-b border-white/[0.05]"
        >
          {stepLabels.map((item, idx) => {
            const isActive = step === item.step;
            const isPast = step > item.step;
            return (
              <div key={item.step} className="flex items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  disabled={item.step > step || step === 4}
                  onClick={() => {
                    if (item.step < step && step !== 4) setStep(item.step);
                  }}
                  className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#c8a464] font-medium'
                      : isPast
                        ? 'text-[#a8a39b] hover:text-[#f4f1ea] cursor-pointer'
                        : 'text-[#5c5853] cursor-default'
                  }`}
                >
                  {item.number} {item.label}
                </button>
                {idx < stepLabels.length - 1 && (
                  <span className="block w-4 h-px bg-white/[0.12]" />
                )}
              </div>
            );
          })}
        </nav>

        {/* 2-Column Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_410px] gap-12 lg:gap-16 items-start">
          {/* Left Column: Step Forms */}
          <div>
            {step === 1 && (
              <form onSubmit={handleShippingSubmit} className="space-y-5">
                <h1 className="font-serif text-[28px] sm:text-[34px] font-light tracking-[0.01em] text-[#f4f1ea] mb-6">
                  Shipping Destination
                </h1>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-street"
                    className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                  >
                    Street Address
                  </label>
                  <input
                    id="checkout-street"
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                    >
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                    >
                      Postal Code
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-full bg-[#e2be7d] hover:bg-[#edd19b] active:scale-[0.98] px-8 py-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] transition-all duration-200 cursor-pointer shadow-[0_8px_28px_rgba(226,190,125,0.2)]"
                  >
                    Continue to Delivery
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleDeliverySubmit} className="space-y-6">
                <h1 className="font-serif text-[28px] sm:text-[34px] font-light tracking-[0.01em] text-[#f4f1ea]">
                  Courier &amp; Presentation
                </h1>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('complimentary')}
                    className={`w-full rounded-lg p-5 text-left border transition-all cursor-pointer flex items-center justify-between ${
                      deliveryMethod === 'complimentary'
                        ? 'bg-[#161310] border-[#c8a464]/60'
                        : 'bg-[#111111] border-white/[0.06] hover:border-white/[0.16]'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-[18px] text-[#f4f1ea]">
                        Atelier Courier Delivery
                      </p>
                      <p className="mt-1 text-[11px] text-[#7a766f]">
                        Insured white-glove delivery · 2–4 business days
                      </p>
                    </div>
                    <span className="text-[11px] tracking-[0.12em] uppercase text-[#c8a464]">
                      Complimentary
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('express')}
                    className={`w-full rounded-lg p-5 text-left border transition-all cursor-pointer flex items-center justify-between ${
                      deliveryMethod === 'express'
                        ? 'bg-[#161310] border-[#c8a464]/60'
                        : 'bg-[#111111] border-white/[0.06] hover:border-white/[0.16]'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-[18px] text-[#f4f1ea]">
                        Express Priority Air
                      </p>
                      <p className="mt-1 text-[11px] text-[#7a766f]">
                        Next-day signature delivery in wax-sealed coffret
                      </p>
                    </div>
                    <span className="text-[12px] font-medium text-[#f4f1ea]">
                      $25
                    </span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="sample-select"
                    className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                  >
                    Complimentary 2ml Discovery Vial
                  </label>
                  <select
                    id="sample-select"
                    value={sampleChoice}
                    onChange={(e) => setSampleChoice(e.target.value)}
                    className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none"
                  >
                    <option value="Iris Cendré (2ml)">Iris Cendré (2ml)</option>
                    <option value="Ambre Solaire (2ml)">
                      Ambre Solaire (2ml)
                    </option>
                    <option value="Cèdre Fumée (2ml)">Cèdre Fumée (2ml)</option>
                    <option value="Néroli Blanc (2ml)">
                      Néroli Blanc (2ml)
                    </option>
                  </select>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[10px] tracking-[0.2em] uppercase text-[#8a857e] hover:text-[#f4f1ea] transition-colors cursor-pointer"
                  >
                    Back to Shipping
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#e2be7d] hover:bg-[#edd19b] px-8 py-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] transition-colors cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-5">
                <h1 className="font-serif text-[28px] sm:text-[34px] font-light tracking-[0.01em] text-[#f4f1ea] mb-6">
                  Private Payment
                </h1>

                <div>
                  <label
                    htmlFor="card-number"
                    className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                  >
                    Card Number
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="card-expiry"
                      className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                    >
                      Expiration
                    </label>
                    <input
                      id="card-expiry"
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-cvc"
                      className="block text-[9px] tracking-[0.2em] uppercase text-[#7a766f] mb-2"
                    >
                      Security Code
                    </label>
                    <input
                      id="card-cvc"
                      type="text"
                      required
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className="w-full rounded-[5px] bg-[#121212] border border-white/[0.07] focus:border-[#c8a464]/60 px-4 py-3.5 text-[13px] text-[#f4f1ea] outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-[10px] tracking-[0.2em] uppercase text-[#8a857e] hover:text-[#f4f1ea] transition-colors cursor-pointer"
                  >
                    Back to Delivery
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#e2be7d] hover:bg-[#edd19b] px-8 py-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] transition-colors cursor-pointer shadow-[0_8px_28px_rgba(226,190,125,0.2)]"
                  >
                    Complete Order — {formatPrice(total)}
                  </button>
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2be7d]/15 border border-[#e2be7d]/40 text-[#e2be7d]">
                  <Check className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <p className="mt-5 text-[10px] tracking-[0.22em] uppercase text-[#c8a464]">
                  Order Confirmed · {confirmedSnapshot?.orderId}
                </p>
                <h1 className="mt-2 font-serif text-[32px] font-light text-[#f4f1ea]">
                  Thank you, {fullName.split(' ')[0]}
                </h1>
                <p className="mt-3 text-[13px] leading-relaxed text-[#9a958d]">
                  Your VELORIS parcel is being hand-prepared in our Paris
                  atelier with your complimentary{' '}
                  <span className="text-[#f4f1ea]">{sampleChoice}</span> vial. A
                  confirmation has been dispatched to{' '}
                  <span className="text-[#f4f1ea]">{email}</span>.
                </p>

                <div className="mt-6 rounded-md bg-[#0c0c0c] border border-white/[0.05] p-4 text-[12px] text-[#9a958d]">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#6e6a64] mb-1.5">
                    Delivering To
                  </p>
                  <p className="text-[#f4f1ea]">{fullName}</p>
                  <p>
                    {street}, {postalCode} {city}
                  </p>
                </div>

                <Link
                  to="/collections"
                  className="mt-7 inline-flex items-center justify-center rounded-full bg-[#e2be7d] hover:bg-[#edd19b] px-8 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#111111] transition-colors"
                >
                  Continue Exploring
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary Card */}
          <aside className="rounded-xl bg-[#111111] border border-white/[0.06] p-7 sm:p-8">
            <h2 className="font-serif text-[22px] font-light tracking-[0.02em] text-[#f4f1ea]">
              Order Summary
            </h2>

            <ul className="mt-6 space-y-5">
              {displayItems.map((item) => (
                <li
                  key={`${item.perfume.id}-${item.sizeMl}`}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-12 shrink-0 overflow-hidden rounded-[3px] bg-[#070707] border border-white/[0.06]">
                      <img
                        src={item.perfume.images[0]}
                        alt={item.perfume.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#f4f1ea]">
                        {item.perfume.name}
                      </p>
                      <p className="mt-0.5 text-[9px] tracking-[0.18em] uppercase text-[#7a766f]">
                        EDP · {item.sizeMl}ML
                        {item.quantity > 1 ? ` × ${item.quantity}` : ''}
                      </p>
                    </div>
                  </div>

                  <span className="text-[13px] font-medium text-[#f4f1ea]">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="my-6 border-t border-white/[0.07]" />

            <div className="space-y-3 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-[#8a857e]">Complimentary 2ml Sample</span>
                <span className="text-[9px] font-medium tracking-[0.2em] uppercase text-[#c8a464]">
                  Included
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8a857e]">Courier Delivery</span>
                <span className="text-[#f4f1ea]">
                  {deliveryCost === 0 ? 'Complimentary' : formatPrice(deliveryCost)}
                </span>
              </div>
            </div>

            <div className="my-6 border-t border-white/[0.07]" />

            <div className="flex items-baseline justify-between">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#7a766f]">
                Total
              </span>
              <span className="font-serif text-[28px] font-light text-[#f4f1ea]">
                {formatPrice(total)}
              </span>
            </div>
          </aside>
        </div>
      </main>

      {/* Dedicated Checkout Footer */}
      <footer className="border-t border-white/[0.06] bg-[#090909]">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[9px] tracking-[0.2em] uppercase text-[#6e6a64]">
            © 2026 VELORIS · Paris &amp; Grasse
          </p>
          <p className="text-[9px] tracking-[0.2em] uppercase text-[#6e6a64]">
            Encrypted Atelier Checkout
          </p>
        </div>
      </footer>
    </div>
  );
}
