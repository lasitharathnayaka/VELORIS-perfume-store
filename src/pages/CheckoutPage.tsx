import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Lock, Tag } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/hooks/useCart';
import { useStoreData } from '@/context/StoreDataContext';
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

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, subtotal, openDrawer, clearCart } = useCart();
  const {
    perfumes,
    promoCodes,
    settings,
    addOrder,
    incrementPromoUsage,
  } = useStoreData();

  const fallbackPreviewItems: CartItem[] = [
    {
      perfume: perfumes.find((p) => p.slug === 'velvet-rose') ?? perfumes[0],
      sizeMl: 50,
      unitPrice: 16500,
      quantity: 1,
    },
    {
      perfume: perfumes.find((p) => p.slug === 'midnight-oud') ?? perfumes[0],
      sizeMl: 50,
      unitPrice: 15500,
      quantity: 1,
    },
  ];

  const [step, setStep] = useState<CheckoutStep>(1);
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [street, setStreet] = useState(
    user?.street || '42 Ward Place, Cinnamon Gardens'
  );
  const [city, setCity] = useState(user?.city || 'Colombo 07');
  const [postalCode, setPostalCode] = useState(user?.postcode || '00700');
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>('complimentary');
  const [sampleChoice, setSampleChoice] = useState('Silver Iris (2ml)');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8914');
  const [expiry, setExpiry] = useState('09 / 29');
  const [cvc, setCvc] = useState('842');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState('');
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    items: CartItem[];
    total: number;
    orderId: string;
  } | null>(null);

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: '/checkout',
          message:
            'Please sign in or create an account to complete your purchase.',
        }}
      />
    );
  }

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

  const deliveryCost =
    deliveryMethod === 'express' ? settings.expressDeliveryFee : 0;

  const matchedPromo = appliedPromoCode
    ? promoCodes.find(
        (p) => p.active && p.code.toUpperCase() === appliedPromoCode.toUpperCase()
      )
    : undefined;

  const discountAmount = matchedPromo
    ? matchedPromo.type === 'percentage'
      ? Math.round((baseSubtotal * matchedPromo.value) / 100)
      : matchedPromo.value
    : 0;

  const total =
    step === 4 && confirmedSnapshot
      ? confirmedSnapshot.total
      : Math.max(0, baseSubtotal - discountAmount) + deliveryCost;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const found = promoCodes.find(
      (p) => p.active && p.code.toUpperCase() === code
    );
    if (!found) {
      setPromoMessage('Invalid or inactive promo code.');
      setAppliedPromoCode(null);
      return;
    }
    if (baseSubtotal < found.minOrder) {
      setPromoMessage(
        `Minimum order of ${formatPrice(found.minOrder)} required for ${found.code}.`
      );
      setAppliedPromoCode(null);
      return;
    }
    setAppliedPromoCode(found.code);
    setPromoMessage(`Applied ${found.code}: ${found.description}`);
  };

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
    const orderId = `VL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const finalTotal = Math.max(0, baseSubtotal - discountAmount) + deliveryCost;

    setConfirmedSnapshot({
      items: displayItems,
      total: finalTotal,
      orderId,
    });

    if (appliedPromoCode) {
      incrementPromoUsage(appliedPromoCode);
    }

    addOrder({
      id: orderId,
      customerName: fullName.trim() || 'VELORIS Client',
      customerEmail: email.trim(),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Processing',
      subtotal: baseSubtotal,
      discountAmount,
      promoCode: appliedPromoCode ?? undefined,
      deliveryFee: deliveryCost,
      total: finalTotal,
      address: `${street}, ${city}`,
      items: displayItems.map((i) => ({
        slug: i.perfume.slug,
        name: i.perfume.name,
        image: i.perfume.images[0],
        sizeMl: i.sizeMl,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
      })),
    });

    clearCart();
    setStep(4);
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B1E] border border-white/[0.16] focus:border-[#E8C57B] focus:ring-1 focus:ring-[#E8C57B]/35 px-4 py-3.5 text-[14px] text-[#FAF7F2] outline-none transition-colors';

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-[#FAF7F2]">
      {/* Dedicated Private Checkout Header */}
      <header className="border-b border-white/[0.12] bg-[#0A0A0B]">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 h-16 grid grid-cols-3 items-center">
          <div className="flex items-center">
            <button
              type="button"
              onClick={handleReturnToBag}
              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9C3B9] hover:text-[#E8C57B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.7} />
              <span className="hidden sm:inline">Return to Bag</span>
            </button>
          </div>

          <div className="flex justify-center">
            <Link
              to="/"
              className="font-serif text-[19px] sm:text-[21px] font-medium tracking-[0.26em] uppercase text-[#FAF7F2] whitespace-nowrap"
            >
              VELORIS
            </Link>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Lock className="w-3.5 h-3.5 text-[#E8C57B]" strokeWidth={1.8} />
            <span className="hidden sm:inline text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9C3B9]">
              Secure Checkout
            </span>
          </div>
        </div>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 mx-auto w-full max-w-[1200px] px-6 sm:px-10 pt-10 pb-20">
        {/* 4-Step Progress Breadcrumb */}
        <nav
          aria-label="Checkout progress"
          className="flex flex-wrap items-center gap-3 sm:gap-4 pb-6 border-b border-white/[0.12]"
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
                  className={`text-[11px] tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#E8C57B] font-semibold'
                      : isPast
                        ? 'text-[#EAE5DC] hover:text-[#E8C57B] cursor-pointer'
                        : 'text-[#847E75] cursor-default'
                  }`}
                >
                  {item.number} {item.label}
                </button>
                {idx < stepLabels.length - 1 && (
                  <span className="block w-4 h-px bg-white/[0.2]" />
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
                <h1 className="font-serif text-[32px] sm:text-[36px] font-light tracking-[0.01em] text-[#FAF7F2] mb-6">
                  Delivery Address
                </h1>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-street"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Street Address
                  </label>
                  <input
                    id="checkout-street"
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                    >
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                    >
                      Postcode
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] active:scale-[0.98] px-9 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-all duration-200 cursor-pointer shadow-[0_8px_28px_rgba(232,197,123,0.28)]"
                  >
                    Continue to Delivery
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleDeliverySubmit} className="space-y-6">
                <h1 className="font-serif text-[32px] sm:text-[36px] font-light tracking-[0.01em] text-[#FAF7F2]">
                  Delivery Options
                </h1>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('complimentary')}
                    className={`w-full rounded-lg p-5 text-left border transition-all cursor-pointer flex items-center justify-between ${
                      deliveryMethod === 'complimentary'
                        ? 'bg-[#1D1812] border-[#E8C57B]'
                        : 'bg-[#141416] border-white/[0.14] hover:border-white/[0.3]'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-[20px] text-[#FAF7F2]">
                        Island-Wide Standard Courier
                      </p>
                      <p className="mt-1 text-[13px] text-[#C9C3B9]">
                        Insured delivery across Sri Lanka · 2–3 business days
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E8C57B]">
                      Complimentary
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('express')}
                    className={`w-full rounded-lg p-5 text-left border transition-all cursor-pointer flex items-center justify-between ${
                      deliveryMethod === 'express'
                        ? 'bg-[#1D1812] border-[#E8C57B]'
                        : 'bg-[#141416] border-white/[0.14] hover:border-white/[0.3]'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-[20px] text-[#FAF7F2]">
                        Colombo Same-Day / Express Courier
                      </p>
                      <p className="mt-1 text-[13px] text-[#C9C3B9]">
                        Same-day Colombo delivery or next-day island-wide express
                      </p>
                    </div>
                    <span className="text-[14px] font-semibold text-[#FAF7F2]">
                      Rs. 1,200
                    </span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="sample-select"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Complimentary 2ml Discovery Vial
                  </label>
                  <select
                    id="sample-select"
                    value={sampleChoice}
                    onChange={(e) => setSampleChoice(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Silver Iris (2ml)">Silver Iris (2ml)</option>
                    <option value="Golden Amber (2ml)">
                      Golden Amber (2ml)
                    </option>
                    <option value="Smoked Cedar (2ml)">Smoked Cedar (2ml)</option>
                    <option value="White Neroli (2ml)">
                      White Neroli (2ml)
                    </option>
                  </select>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9C3B9] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    Back to Shipping
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-9 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-colors cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-5">
                <h1 className="font-serif text-[32px] sm:text-[36px] font-light tracking-[0.01em] text-[#FAF7F2] mb-6">
                  Payment Details
                </h1>

                <div>
                  <label
                    htmlFor="card-number"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Card Number
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="card-expiry"
                      className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                    >
                      Expiry Date
                    </label>
                    <input
                      id="card-expiry"
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-cvc"
                      className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                    >
                      Security Code
                    </label>
                    <input
                      id="card-cvc"
                      type="text"
                      required
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9C3B9] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    Back to Delivery
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-9 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-colors cursor-pointer shadow-[0_8px_28px_rgba(232,197,123,0.28)]"
                  >
                    Complete Order — {formatPrice(total)}
                  </button>
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="rounded-xl bg-[#141416] border border-white/[0.14] p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/50 text-[#E8C57B]">
                  <Check className="w-5 h-5" strokeWidth={2} />
                </div>

                <p className="mt-5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                  Order Confirmed · {confirmedSnapshot?.orderId}
                </p>
                <h1 className="mt-2 font-serif text-[34px] font-light text-[#FAF7F2]">
                  Thank you, {fullName.split(' ')[0]}
                </h1>
                <p className="mt-3 text-[14px] leading-relaxed text-[#C9C3B9]">
                  Your VELORIS parcel is being hand-prepared in our Colombo
                  studio with your complimentary{' '}
                  <span className="font-medium text-[#FAF7F2]">
                    {sampleChoice}
                  </span>{' '}
                  vial. A confirmation has been dispatched to{' '}
                  <span className="font-medium text-[#FAF7F2]">{email}</span>.
                </p>

                <div className="mt-6 rounded-md bg-[#1B1B1E] border border-white/[0.12] p-4 text-[13px] text-[#C9C3B9]">
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A39C92] mb-1.5">
                    Delivering To
                  </p>
                  <p className="font-medium text-[#FAF7F2]">{fullName}</p>
                  <p>
                    {street}, {postalCode} {city}
                  </p>
                </div>

                <Link
                  to="/collections"
                  className="mt-7 inline-flex items-center justify-center rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-colors"
                >
                  Continue Exploring
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary Card */}
          <aside className="rounded-xl bg-[#141416] border border-white/[0.14] p-7 sm:p-8">
            <h2 className="font-serif text-[24px] font-light tracking-[0.02em] text-[#FAF7F2]">
              Order Summary
            </h2>

            <ul className="mt-6 space-y-5">
              {displayItems.map((item) => (
                <li
                  key={`${item.perfume.id}-${item.sizeMl}`}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-12 shrink-0 overflow-hidden rounded-[3px] bg-[#09090A] border border-white/[0.12]">
                      <img
                        src={item.perfume.images[0]}
                        alt={item.perfume.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-[#FAF7F2]">
                        {item.perfume.name}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#A39C92]">
                        EDP · {item.sizeMl}ML
                        {item.quantity > 1 ? ` × ${item.quantity}` : ''}
                      </p>
                    </div>
                  </div>

                  <span className="text-[14px] font-semibold text-[#FAF7F2]">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="my-6 border-t border-white/[0.12]" />

            {/* Promo Code Box */}
            {step !== 4 && (
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8E877D]"
                      strokeWidth={1.7}
                    />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. VELORIS10)"
                      className="w-full rounded-md bg-[#1B1B1E] border border-white/[0.14] focus:border-[#E8C57B] pl-9 pr-3 py-2 text-[12px] uppercase text-[#FAF7F2] placeholder:normal-case placeholder:text-[#8E877D] outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-md bg-[#1F1A13] border border-[#E8C57B]/50 hover:bg-[#E8C57B] hover:text-[#0D0C0B] px-3.5 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`mt-1.5 text-[11px] ${
                      appliedPromoCode ? 'text-[#E8C57B]' : 'text-red-300'
                    }`}
                  >
                    {promoMessage}
                  </p>
                )}

                {promoCodes.some((p) => p.active) && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#8E877D] mr-1">
                      Available:
                    </span>
                    {promoCodes
                      .filter((p) => p.active)
                      .map((promo) => (
                        <button
                          key={promo.id}
                          type="button"
                          onClick={() => {
                            setPromoInput(promo.code);
                            if (baseSubtotal < promo.minOrder) {
                              setPromoMessage(
                                `Minimum order of ${formatPrice(promo.minOrder)} required for ${promo.code}.`
                              );
                              setAppliedPromoCode(null);
                            } else {
                              setAppliedPromoCode(promo.code);
                              setPromoMessage(
                                `Applied ${promo.code}: ${promo.description}`
                              );
                            }
                          }}
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                            appliedPromoCode?.toUpperCase() ===
                            promo.code.toUpperCase()
                              ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B]'
                              : 'bg-[#1B1B1E] border-[#E8C57B]/35 text-[#E8C57B] hover:border-[#E8C57B]'
                          }`}
                        >
                          {promo.code}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-3 text-[13px]">
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-[#E8C57B]">
                  <span>Discount ({appliedPromoCode})</span>
                  <span>− {formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-[#C9C3B9]">Free 2ml Sample</span>
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B]">
                  Included
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#C9C3B9]">Courier Delivery</span>
                <span className="font-medium text-[#FAF7F2]">
                  {deliveryCost === 0 ? 'Complimentary' : formatPrice(deliveryCost)}
                </span>
              </div>
            </div>

            <div className="my-6 border-t border-white/[0.12]" />

            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B5AEA4]">
                Total
              </span>
              <span className="font-serif text-[30px] font-light text-[#FAF7F2]">
                {formatPrice(total)}
              </span>
            </div>
          </aside>
        </div>
      </main>

      {/* Dedicated Checkout Footer */}
      <footer className="border-t border-white/[0.12] bg-[#0A0A0B]">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#A39C92]">
            © 2026 VELORIS · Colombo, Sri Lanka
          </p>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#A39C92]">
            Encrypted Secure Checkout
          </p>
        </div>
      </footer>
    </div>
  );
}
