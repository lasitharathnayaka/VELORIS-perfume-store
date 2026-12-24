import { useMemo, useState, type FormEvent } from 'react';
import { Check, Crown, Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import { formatPrice } from '@/utils/formatPrice';
import type { AdminCustomer } from '@/types/admin';

const emptyCustomer: AdminCustomer = {
  id: '',
  name: '',
  email: '',
  phone: '+94 77 ',
  city: 'Colombo 07',
  address: '',
  tier: 'Member',
  totalOrders: 0,
  totalSpent: 0,
  joinedDate: 'Dec 2026',
  notes: '',
};

export default function AdminCustomersTab() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } =
    useStoreData();

  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | 'VIP' | 'Member'>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AdminCustomer>(emptyCustomer);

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

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyCustomer);
    setModalOpen(true);
  };

  const openEdit = (customer: AdminCustomer) => {
    setEditingId(customer.id);
    setForm({ ...customer });
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    const built: AdminCustomer = {
      ...form,
      id: editingId ?? `cust-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
    };

    if (editingId) {
      updateCustomer(editingId, built);
    } else {
      addCustomer(built);
    }
    setModalOpen(false);
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#FAF7F2] outline-none';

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

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          Add Customer
        </button>
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto rounded-xl bg-[#141417] border border-white/[0.12]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/[0.1] bg-[#18181C] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#A39C92]">
              <th className="py-3.5 px-4">Client</th>
              <th className="py-3.5 px-4">Contact &amp; Location</th>
              <th className="py-3.5 px-4">Tier</th>
              <th className="py-3.5 px-4">Orders &amp; Spend</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.08]">
            {filtered.map((c) => (
              <tr
                key={c.id}
                className="hover:bg-white/[0.02] transition-colors"
              >
                <td className="py-4 px-4">
                  <p className="font-serif text-[18px] text-[#FAF7F2]">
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

                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] border ${
                      c.tier === 'VIP'
                        ? 'bg-[#E8C57B]/15 border-[#E8C57B]/45 text-[#E8C57B]'
                        : 'bg-white/[0.05] border-white/[0.14] text-[#C9C3B9]'
                    }`}
                  >
                    {c.tier === 'VIP' && <Crown className="w-3 h-3" />}
                    {c.tier}
                  </span>
                </td>

                <td className="py-4 px-4">
                  <p className="font-semibold text-[#FAF7F2]">
                    {formatPrice(c.totalSpent)}
                  </p>
                  <p className="text-[11px] text-[#A39C92]">
                    {c.totalOrders} order(s)
                  </p>
                </td>

                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      title="Edit Customer"
                      className="p-2 rounded-lg text-[#E8C57B] hover:bg-[#E8C57B]/15 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustomer(c.id)}
                      title="Delete Customer"
                      className="p-2 rounded-lg text-[#A39C92] hover:bg-red-500/15 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD / EDIT CUSTOMER MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.1]">
              <h3 className="font-serif text-[26px] text-[#FAF7F2]">
                {editingId ? 'Edit Client Record' : 'Add New Client'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 text-[#A39C92] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Membership Tier
                  </label>
                  <select
                    value={form.tier}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        tier: e.target.value as 'VIP' | 'Member',
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Member">Member</option>
                    <option value="VIP">VIP Client</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Total Spend (Rs.)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.totalSpent}
                    onChange={(e) =>
                      setForm({ ...form, totalSpent: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Delivery Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Client Scent Preferences / Notes
                </label>
                <textarea
                  rows={2}
                  value={form.notes ?? ''}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-white/[0.18] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#C9C3B9] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Save Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
