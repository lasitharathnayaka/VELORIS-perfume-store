import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Eye,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import { formatPrice } from '@/utils/formatPrice';
import type { AdminOrder, AdminOrderItem, OrderStatus } from '@/types/admin';

const STATUS_FILTERS: ('ALL' | OrderStatus)[] = [
  'ALL',
  'Processing',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

export default function AdminOrdersTab() {
  const {
    orders,
    perfumes,
    addOrder,
    updateOrder,
    updateOrderStatus,
    deleteOrder,
  } = useStoreData();

  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [search, setSearch] = useState('');
  const [viewingOrder, setViewingOrder] = useState<AdminOrder | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Manual Studio Order Form
  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(
    perfumes[0]?.slug ?? 'midnight-oud'
  );
  const [selectedSize, setSelectedSize] = useState(50);
  const [selectedQty, setSelectedQty] = useState(1);
  const [draftItems, setDraftItems] = useState<AdminOrderItem[]>([]);
  const [deliveryFee, setDeliveryFee] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'ALL' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q) ||
        o.address.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, search]);

  const handleAddDraftItem = () => {
    const found = perfumes.find((p) => p.slug === selectedSlug);
    if (!found) return;
    const variant =
      found.variants.find((v) => v.sizeMl === selectedSize) ??
      found.variants[0];
    if (!variant) return;

    setDraftItems((prev) => [
      ...prev,
      {
        slug: found.slug,
        name: found.name,
        image: found.images[0],
        sizeMl: variant.sizeMl,
        unitPrice: variant.price,
        quantity: Math.max(1, selectedQty),
      },
    ]);
  };

  const handleCreateOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || draftItems.length === 0) return;

    const subtotal = draftItems.reduce(
      (s, i) => s + i.unitPrice * i.quantity,
      0
    );

    const newOrder: AdminOrder = {
      id: `VL-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: custName.trim(),
      customerEmail: custEmail.trim() || 'walkin@veloris.lk',
      customerPhone: custPhone.trim(),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Processing',
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      address: custAddress.trim() || 'Colombo 07 Studio Pickup',
      items: draftItems,
    };

    addOrder(newOrder);
    setCustName('');
    setCustEmail('');
    setCustPhone('');
    setCustAddress('');
    setDraftItems([]);
    setCreateOpen(false);
  };

  const handleSaveEditedOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!viewingOrder) return;
    updateOrder(viewingOrder.id, viewingOrder);
    setViewingOrder(null);
  };

  const statusBadgeClass = (status: OrderStatus) => {
    if (status === 'Delivered')
      return 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300';
    if (status === 'Dispatched')
      return 'bg-sky-500/15 border-sky-400/40 text-sky-300';
    if (status === 'Cancelled')
      return 'bg-red-500/15 border-red-400/40 text-red-300';
    return 'bg-[#E8C57B]/15 border-[#E8C57B]/45 text-[#E8C57B]';
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none';

  return (
    <div className="space-y-6">
      {/* Status Tabs & Create Button */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            const count =
              st === 'ALL'
                ? orders.length
                : orders.filter((o) => o.status === st).length;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B]'
                    : 'bg-[#141417] border-white/[0.12] text-[#C9C3B9] hover:border-white/[0.3]'
                }`}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID, client, city..."
              className="w-64 rounded-lg bg-[#141417] border border-white/[0.14] focus:border-[#E8C57B] pl-10 pr-3.5 py-2 text-[13px] text-[#FAF7F2] outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0D0C0B] cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={2.2} />
            Create Studio Order
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-xl bg-[#141417] border border-white/[0.12]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/[0.1] bg-[#18181C] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#A39C92]">
              <th className="py-3.5 px-4">Order</th>
              <th className="py-3.5 px-4">Customer &amp; Destination</th>
              <th className="py-3.5 px-4">Items</th>
              <th className="py-3.5 px-4">Total</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.08]">
            {filtered.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-white/[0.02] transition-colors"
              >
                <td className="py-4 px-4">
                  <p className="font-semibold text-[#FAF7F2]">{order.id}</p>
                  <p className="text-[11px] text-[#8E877D]">{order.date}</p>
                </td>

                <td className="py-4 px-4">
                  <p className="font-medium text-[#FAF7F2]">
                    {order.customerName}
                  </p>
                  <p className="text-[11px] text-[#A39C92]">{order.address}</p>
                </td>

                <td className="py-4 px-4">
                  <div className="space-y-1">
                    {order.items.map((item, i) => (
                      <p key={i} className="text-[12px] text-[#D4CEC4]">
                        {item.quantity}× {item.name}{' '}
                        <span className="text-[#8E877D]">({item.sizeMl}ml)</span>
                      </p>
                    ))}
                  </div>
                </td>

                <td className="py-4 px-4 font-semibold text-[#FAF7F2]">
                  {formatPrice(order.total)}
                  {order.promoCode && (
                    <span className="block text-[10px] font-normal text-[#E8C57B]">
                      Promo: {order.promoCode}
                    </span>
                  )}
                </td>

                <td className="py-4 px-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    aria-label={`Update status for ${order.id}`}
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold outline-none cursor-pointer ${statusBadgeClass(
                      order.status
                    )}`}
                  >
                    <option value="Processing" className="bg-[#141417] text-white">
                      Processing
                    </option>
                    <option value="Dispatched" className="bg-[#141417] text-white">
                      Dispatched
                    </option>
                    <option value="Delivered" className="bg-[#141417] text-white">
                      Delivered
                    </option>
                    <option value="Cancelled" className="bg-[#141417] text-white">
                      Cancelled
                    </option>
                  </select>
                </td>

                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setViewingOrder({ ...order })}
                      title="View / Edit Order"
                      className="p-2 rounded-lg text-[#E8C57B] hover:bg-[#E8C57B]/15 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {confirmDeleteId === order.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteOrder(order.id);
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
                        onClick={() => setConfirmDeleteId(order.id)}
                        title="Delete Order"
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

      {/* VIEW / EDIT ORDER MODAL */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.1]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                  Order Details · {viewingOrder.date}
                </p>
                <h3 className="mt-1 font-serif text-[26px] text-[#FAF7F2]">
                  {viewingOrder.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingOrder(null)}
                className="p-2 text-[#A39C92] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedOrder} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    required
                    value={viewingOrder.customerName}
                    onChange={(e) =>
                      setViewingOrder({
                        ...viewingOrder,
                        customerName: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Order Status
                  </label>
                  <select
                    value={viewingOrder.status}
                    onChange={(e) =>
                      setViewingOrder({
                        ...viewingOrder,
                        status: e.target.value as OrderStatus,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Processing">Processing</option>
                    <option value="Dispatched">Dispatched</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Customer Email
                  </label>
                  <input
                    type="email"
                    value={viewingOrder.customerEmail}
                    onChange={(e) =>
                      setViewingOrder({
                        ...viewingOrder,
                        customerEmail: e.target.value,
                      })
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
                    value={viewingOrder.customerPhone ?? ''}
                    onChange={(e) =>
                      setViewingOrder({
                        ...viewingOrder,
                        customerPhone: e.target.value,
                      })
                    }
                    placeholder="+94 77 ..."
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
                  required
                  value={viewingOrder.address}
                  onChange={(e) =>
                    setViewingOrder({
                      ...viewingOrder,
                      address: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Admin Dispatch Notes
                </label>
                <input
                  type="text"
                  value={viewingOrder.notes ?? ''}
                  onChange={(e) =>
                    setViewingOrder({
                      ...viewingOrder,
                      notes: e.target.value,
                    })
                  }
                  placeholder="Courier tracking number or gift message..."
                  className={inputClass}
                />
              </div>

              <div className="rounded-xl bg-[#18181D] border border-white/[0.1] p-4 space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C57B]">
                  Ordered Perfumes
                </p>
                {viewingOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-[13px]"
                  >
                    <span>
                      {item.quantity}× {item.name} ({item.sizeMl}ML)
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-white/[0.1] flex items-center justify-between font-semibold text-[#FAF7F2]">
                  <span>Total Paid</span>
                  <span>{formatPrice(viewingOrder.total)}</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setViewingOrder(null)}
                  className="rounded-full border border-white/[0.18] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#C9C3B9] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Update Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE MANUAL STUDIO ORDER MODAL */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.1]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                  Walk-In / Phone Order
                </p>
                <h3 className="mt-1 font-serif text-[26px] text-[#FAF7F2]">
                  Create Studio Order
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-2 text-[#A39C92] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="e.g. Tharindu Bandara"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={custEmail}
                    onChange={(e) => setCustEmail(e.target.value)}
                    placeholder="client@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Delivery Fee (Rs.)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={deliveryFee}
                    onChange={(e) => setDeliveryFee(Number(e.target.value))}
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
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder="Colombo 07 Studio Pickup or street address..."
                  className={inputClass}
                />
              </div>

              {/* Add Line Item Picker */}
              <div className="rounded-xl bg-[#18181D] border border-white/[0.1] p-4 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C57B]">
                  Add Perfumes to Order
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-[1fr_100px_70px_auto] gap-2">
                  <select
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className={inputClass}
                  >
                    {perfumes.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(Number(e.target.value))}
                    className={inputClass}
                  >
                    <option value={30}>30ML</option>
                    <option value={50}>50ML</option>
                    <option value={100}>100ML</option>
                  </select>

                  <input
                    type="number"
                    min={1}
                    value={selectedQty}
                    onChange={(e) => setSelectedQty(Number(e.target.value))}
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={handleAddDraftItem}
                    className="rounded-lg bg-[#221D15] border border-[#E8C57B]/50 hover:bg-[#E8C57B] hover:text-[#0D0C0B] px-3.5 py-2 text-[11px] font-semibold uppercase text-[#E8C57B] cursor-pointer"
                  >
                    + Add
                  </button>
                </div>

                {draftItems.length > 0 && (
                  <div className="pt-2 space-y-2 border-t border-white/[0.08]">
                    {draftItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-[12.5px]"
                      >
                        <span>
                          {item.quantity}× {item.name} ({item.sizeMl}ML)
                        </span>
                        <div className="flex items-center gap-3">
                          <span>
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setDraftItems((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="text-red-300 hover:text-red-200 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-full border border-white/[0.18] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#C9C3B9] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={draftItems.length === 0}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] disabled:opacity-40 px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Save Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
