import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Crown,
  Eye,
  Mail,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import { formatPrice } from '@/utils/formatPrice';
import type { AdminCustomer } from '@/types/admin';

export default function AdminCustomersTab() {
  const { customers, updateCustomer, deleteCustomer } = useStoreData();

  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | 'VIP' | 'Member'>('ALL');
  const [viewingCustomer, setViewingCustomer] = useState<AdminCustomer | null>(
    null
  );
  const [selectedTier, setSelectedTier] = useState<'VIP' | 'Member'>('Member');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (tierFilter !== 'ALL' && c.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
      );
    });
  }, [customers, search, tierFilter]);

  const openCustomerDetails = (customer: AdminCustomer) => {
    setViewingCustomer(customer);
    setSelectedTier(customer.tier);
  };

  const handleQuickTierChange = (
    customer: AdminCustomer,
    tier: 'VIP' | 'Member'
  ) => {
    updateCustomer(customer.id, { ...customer, tier });
  };

  const handleSaveTier = (e: FormEvent) => {
    e.preventDefault();
    if (!viewingCustomer) return;
    updateCustomer(viewingCustomer.id, {
      ...viewingCustomer,
      tier: selectedTier,
    });
    setViewingCustomer(null);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client name, email, city..."
              className="w-64 rounded-lg bg-[#141417] border border-white/[0.14] focus:border-[#E8C57B] pl-10 pr-3.5 py-2.5 text-[13px] text-[#FAF7F2] outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(['ALL', 'VIP', 'Member'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] border cursor-pointer ${
                  tierFilter === tier
                    ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B]'
                    : 'bg-[#141417] border-white/[0.12] text-[#C9C3B9]'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[12px] text-[#8E877D]">
          Showing {filtered.length} registered client
          {filtered.length === 1 ? '' : 's'}
        </p>
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto rounded-xl bg-[#141417] border border-white/[0.12]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/[0.1] bg-[#18181C] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#A39C92]">
              <th className="py-3.5 px-4">Client</th>
              <th className="py-3.5 px-4">Contact &amp; Location</th>
              <th className="py-3.5 px-4">Membership Tier</th>
              <th className="py-3.5 px-4">Orders &amp; Spend</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.08]">
            {filtered.map((c) => (
              <tr
                key={c.id}
                onClick={() => openCustomerDetails(c)}
                className="hover:bg-[#E8C57B]/[0.04] transition-colors cursor-pointer group"
              >
                <td className="py-4 px-4">
                  <p className="font-serif text-[18px] text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors">
                    {c.name}
                  </p>
                  <p className="text-[11px] text-[#8E877D]">
                    Joined {c.joinedDate}
                  </p>
                </td>

                <td className="py-4 px-4">
                  <p className="text-[#EAE5DC]">{c.email}</p>
                  <p className="text-[12px] text-[#A39C92]">
                    {c.phone} · {c.city}
                  </p>
                </td>

                <td
                  className="py-4 px-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <select
                    value={c.tier}
                    onChange={(e) =>
                      handleQuickTierChange(
                        c,
                        e.target.value as 'VIP' | 'Member'
                      )
                    }
                    aria-label={`Change membership tier for ${c.name}`}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] border outline-none cursor-pointer ${
                      c.tier === 'VIP'
                        ? 'bg-[#E8C57B]/15 border-[#E8C57B]/45 text-[#E8C57B]'
                        : 'bg-white/[0.05] border-white/[0.16] text-[#C9C3B9]'
                    }`}
                  >
                    <option value="Member" className="bg-[#141417] text-white">
                      Member
                    </option>
                    <option value="VIP" className="bg-[#141417] text-white">
                      VIP
                    </option>
                  </select>
                </td>

                <td className="py-4 px-4">
                  <p className="font-semibold text-[#FAF7F2]">
                    {formatPrice(c.totalSpent)}
                  </p>
                  <p className="text-[11px] text-[#A39C92]">
                    {c.totalOrders} order(s)
                  </p>
                </td>

                <td
                  className="py-4 px-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => openCustomerDetails(c)}
                      title="View Customer Details"
                      className="p-2 rounded-lg text-[#E8C57B] hover:bg-[#E8C57B]/15 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {confirmDeleteId === c.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteCustomer(c.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded bg-red-500 px-2.5 py-1 text-[10px] font-semibold uppercase text-white cursor-pointer"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="p-1 text-[#A39C92] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(c.id)}
                        title="Delete Customer"
                        className="p-2 rounded-lg text-[#A39C92] hover:bg-red-500/15 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VIEW CUSTOMER DETAILS & UPDATE TIER MODAL */}
      {viewingCustomer && (
        <div
          onClick={() => setViewingCustomer(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[580px] overflow-y-auto overscroll-contain rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.1]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                  Client Profile · Joined {viewingCustomer.joinedDate}
                </p>
                <h3 className="mt-1 font-serif text-[28px] text-[#FAF7F2] leading-tight">
                  {viewingCustomer.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingCustomer(null)}
                aria-label="Close client profile"
                className="p-2 text-[#A39C92] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Client Information (View-Only) */}
            <div className="mt-5 rounded-xl bg-[#18181D] border border-white/[0.1] p-4 sm:p-5">
              <p className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C57B]">
                Customer Information
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13px]">
                <div className="rounded-lg bg-[#121216] border border-white/[0.08] px-3.5 py-2.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E877D]">
                    <User className="w-3 h-3 text-[#E8C57B]" />
                    Full Name
                  </p>
                  <p className="mt-1 font-medium text-[#FAF7F2]">
                    {viewingCustomer.name}
                  </p>
                </div>

                <div className="rounded-lg bg-[#121216] border border-white/[0.08] px-3.5 py-2.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E877D]">
                    <Mail className="w-3 h-3 text-[#E8C57B]" />
                    Email Address
                  </p>
                  <p className="mt-1 font-medium text-[#FAF7F2] break-all">
                    {viewingCustomer.email}
                  </p>
                </div>

                <div className="rounded-lg bg-[#121216] border border-white/[0.08] px-3.5 py-2.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E877D]">
                    <Phone className="w-3 h-3 text-[#E8C57B]" />
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 font-medium text-[#FAF7F2]">
                    {viewingCustomer.phone || 'Not provided'}
                  </p>
                </div>

                <div className="rounded-lg bg-[#121216] border border-white/[0.08] px-3.5 py-2.5">
                  <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E877D]">
                    <MapPin className="w-3 h-3 text-[#E8C57B]" />
                    Location &amp; Address
                  </p>
                  <p className="mt-1 font-medium text-[#FAF7F2]">
                    {viewingCustomer.address || viewingCustomer.city || 'Not provided'}
                  </p>
                </div>

                <div className="sm:col-span-2 rounded-lg bg-[#121216] border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E877D]">
                      <ShoppingBag className="w-3 h-3 text-[#E8C57B]" />
                      Order History
                    </p>
                    <p className="mt-1 font-medium text-[#FAF7F2]">
                      {viewingCustomer.totalOrders} completed order
                      {viewingCustomer.totalOrders === 1 ? '' : 's'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E877D]">
                      Total Spend
                    </p>
                    <p className="mt-1 text-[16px] font-semibold text-[#E8C57B]">
                      {formatPrice(viewingCustomer.totalSpent)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Membership Tier Control (Editable by Admin) */}
            <form onSubmit={handleSaveTier} className="mt-5 space-y-4">
              <div>
                <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B5AEA4] mb-2">
                  <Crown className="w-3.5 h-3.5 text-[#E8C57B]" />
                  Membership Tier
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(['Member', 'VIP'] as const).map((tierOption) => {
                    const active = selectedTier === tierOption;
                    return (
                      <button
                        key={tierOption}
                        type="button"
                        onClick={() => setSelectedTier(tierOption)}
                        className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#E8C57B]/15 border-[#E8C57B] text-[#FAF7F2]'
                            : 'bg-[#18181D] border-white/[0.12] text-[#A39C92] hover:border-white/[0.28]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-semibold uppercase tracking-[0.16em]">
                            {tierOption === 'VIP' ? 'VIP Client' : 'Member'}
                          </span>
                          {tierOption === 'VIP' && (
                            <Crown className="w-4 h-4 text-[#E8C57B]" />
                          )}
                        </div>
                        <p className="mt-1 text-[11px] text-[#8E877D]">
                          {tierOption === 'VIP'
                            ? 'Priority studio service & exclusive perks'
                            : 'Standard registered VELORIS client'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setViewingCustomer(null)}
                  className="rounded-full border border-white/[0.18] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#C9C3B9] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Update Tier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
