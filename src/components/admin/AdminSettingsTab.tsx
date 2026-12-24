import { useState, type FormEvent } from 'react';
import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import { formatPrice } from '@/utils/formatPrice';
import type { PromoCode, StoreSettings } from '@/types/admin';

export default function AdminSettingsTab() {
  const {
    promoCodes,
    settings,
    addPromoCode,
    updatePromoCode,
    deletePromoCode,
    updateSettings,
    resetAllStoreData,
  } = useStoreData();

  const [code, setCode] = useState('');
  const [type, setType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState(10);
  const [minOrder, setMinOrder] = useState(10000);
  const [description, setDescription] = useState('');

  const [settingsForm, setSettingsForm] = useState<StoreSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleCreatePromo = (e: FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) return;

    const newPromo: PromoCode = {
      id: `promo-${Date.now()}`,
      code: cleanCode,
      type,
      value: Number(value),
      minOrder: Number(minOrder),
      active: true,
      usageCount: 0,
      description:
        description.trim() ||
        (type === 'percentage'
          ? `${value}% off orders above ${formatPrice(minOrder)}`
          : `${formatPrice(value)} off orders above ${formatPrice(minOrder)}`),
    };

    addPromoCode(newPromo);
    setCode('');
    setDescription('');
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#FAF7F2] outline-none';

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
      {/* LEFT: PROMO & DISCOUNT CODES CRUD */}
      <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6 space-y-6">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
            Checkout Discounts
          </p>
          <h3 className="mt-1 font-serif text-[25px] font-light text-[#FAF7F2]">
            Promo Codes
          </h3>
          <p className="text-[12.5px] text-[#A39C92]">
            Codes created here work immediately on the customer Checkout page.
          </p>
        </div>

        {/* Create Promo Form */}
        <form
          onSubmit={handleCreatePromo}
          className="rounded-xl bg-[#19191E] border border-white/[0.1] p-4 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                Promo Code *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. CEYLON15"
                className={`${inputClass} uppercase`}
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                Discount Type
              </label>
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as 'percentage' | 'fixed')
                }
                className={inputClass}
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (Rs.)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                {type === 'percentage' ? 'Percentage Off (%)' : 'Amount Off (Rs.)'}
              </label>
              <input
                type="number"
                min={1}
                required
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                Minimum Order (Rs.)
              </label>
              <input
                type="number"
                min={0}
                value={minOrder}
                onChange={(e) => setMinOrder(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D0C0B] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
            Create Promo Code
          </button>
        </form>

        {/* Active Promo Codes List */}
        <div className="space-y-3">
          {promoCodes.map((promo) => (
            <div
              key={promo.id}
              className="flex items-center justify-between gap-3 rounded-lg bg-[#1A1A1F] border border-white/[0.1] p-4"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[14px] font-semibold text-[#E8C57B]">
                    {promo.code}
                  </span>
                  <span className="text-[11px] text-[#8E877D]">
                    Used {promo.usageCount}×
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] text-[#C9C3B9]">
                  {promo.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updatePromoCode(promo.id, {
                      ...promo,
                      active: !promo.active,
                    })
                  }
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] border cursor-pointer ${
                    promo.active
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                      : 'bg-white/[0.05] border-white/[0.14] text-[#8E877D]'
                  }`}
                >
                  {promo.active ? 'Active' : 'Paused'}
                </button>

                <button
                  type="button"
                  onClick={() => deletePromoCode(promo.id)}
                  aria-label={`Delete ${promo.code}`}
                  className="p-2 text-[#A39C92] hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: LIVE STORE CONFIGURATION */}
      <div className="space-y-6">
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6">
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
            Live Storefront Settings
          </p>
          <h3 className="mt-1 font-serif text-[25px] font-light text-[#FAF7F2]">
            Colombo Studio &amp; Banner
          </h3>

          {savedNotice && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/50 px-4 py-1.5 text-[12px] text-[#E8C57B]">
              <Check className="w-3.5 h-3.5" />
              Store settings updated live
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Top Banner (Left Text)
                </label>
                <input
                  type="text"
                  value={settingsForm.announcementLeft}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      announcementLeft: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Express Delivery Fee (Rs.)
                </label>
                <input
                  type="number"
                  min={0}
                  value={settingsForm.expressDeliveryFee}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      expressDeliveryFee: Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                Top Banner (Right Text)
              </label>
              <input
                type="text"
                value={settingsForm.announcementRight}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    announcementRight: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Support Email
                </label>
                <input
                  type="email"
                  value={settingsForm.supportEmail}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      supportEmail: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Support Phone / WhatsApp
                </label>
                <input
                  type="text"
                  value={settingsForm.supportPhone}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      supportPhone: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                Studio Address
              </label>
              <input
                type="text"
                value={settingsForm.studioAddress}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    studioAddress: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
            >
              Save Store Settings
            </button>
          </form>
        </div>

        {/* Reset Demo Data Card */}
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="font-serif text-[20px] text-[#FAF7F2]">
              Reset Default Store Data
            </h4>
            <p className="text-[12px] text-[#A39C92]">
              Restore original VELORIS perfumes, collections, orders, and promo
              codes.
            </p>
          </div>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetAllStoreData();
                  setConfirmReset(false);
                }}
                className="rounded-full bg-red-500 hover:bg-red-400 px-5 py-2 text-[11px] font-semibold uppercase text-white cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-full border border-white/[0.16] px-4 py-2 text-[11px] uppercase text-[#C9C3B9] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.18] hover:border-red-400/50 hover:text-red-300 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9C3B9] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
