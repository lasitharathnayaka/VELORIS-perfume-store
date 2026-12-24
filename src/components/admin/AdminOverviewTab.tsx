import {
  AlertTriangle,
  ArrowUpRight,
  Banknote,
  MessageSquare,
  Package,
  ShoppingBag,
  Sparkles,
  Tag,
  Users,
} from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import { formatPrice } from '@/utils/formatPrice';
import type { OrderStatus } from '@/types/admin';

interface AdminOverviewTabProps {
  onNavigateTab: (tab: string) => void;
}

export default function AdminOverviewTab({
  onNavigateTab,
}: AdminOverviewTabProps) {
  const { perfumes, orders, customers, tickets, promoCodes, updateOrderStatus } =
    useStoreData();

  const validOrders = orders.filter((o) => o.status !== 'Cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.total, 0);
  const processingOrders = orders.filter(
    (o) => o.status === 'Processing'
  ).length;
  const openTickets = tickets.filter(
    (t) => t.status === 'Sent to Admin' || t.status === 'In Progress'
  ).length;
  const soldOutVariants = perfumes.reduce(
    (acc, p) => acc + p.variants.filter((v) => !v.inStock).length,
    0
  );
  const activePromos = promoCodes.filter((p) => p.active).length;

  // Revenue breakdown by Scent Family
  const familySales: Record<string, number> = {
    Oud: 0,
    Floral: 0,
    Oriental: 0,
    Woody: 0,
    Fresh: 0,
    Citrus: 0,
  };

  validOrders.forEach((order) => {
    order.items.forEach((item) => {
      const found = perfumes.find((p) => p.slug === item.slug);
      const fam = found?.family ?? 'Oud';
      familySales[fam] =
        (familySales[fam] ?? 0) + item.unitPrice * item.quantity;
    });
  });

  const maxFamilyRevenue = Math.max(1, ...Object.values(familySales));

  const kpis = [
    {
      label: 'Total Revenue',
      value: formatPrice(totalRevenue),
      sub: `${validOrders.length} completed & active orders`,
      icon: Banknote,
      action: () => onNavigateTab('orders'),
    },
    {
      label: 'Orders to Dispatch',
      value: String(processingOrders),
      sub: `${orders.length} total orders recorded`,
      icon: ShoppingBag,
      action: () => onNavigateTab('orders'),
    },
    {
      label: 'Perfume Catalog',
      value: `${perfumes.length} Scents`,
      sub:
        soldOutVariants > 0
          ? `${soldOutVariants} bottle size(s) out of stock`
          : 'All bottle sizes in stock',
      icon: Package,
      alert: soldOutVariants > 0,
      action: () => onNavigateTab('products'),
    },
    {
      label: 'Open Enquiries',
      value: String(openTickets),
      sub: `${tickets.length} total customer messages`,
      icon: MessageSquare,
      alert: openTickets > 0,
      action: () => onNavigateTab('support'),
    },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={kpi.action}
              className="group rounded-xl bg-[#141417] border border-white/[0.12] hover:border-[#E8C57B]/60 p-5 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A39C92]">
                  {kpi.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D1812] border border-[#E8C57B]/35 text-[#E8C57B]">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </div>
              </div>

              <p className="mt-3 font-serif text-[30px] font-light text-[#FAF7F2] leading-tight">
                {kpi.value}
              </p>

              <div className="mt-2 flex items-center justify-between gap-2">
                <span
                  className={`text-[12px] flex items-center gap-1 ${
                    kpi.alert ? 'text-[#E8C57B]' : 'text-[#9A9389]'
                  }`}
                >
                  {kpi.alert && <AlertTriangle className="w-3.5 h-3.5" />}
                  {kpi.sub}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8E877D] group-hover:text-[#E8C57B] transition-colors" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Middle Row: Sales by Scent Family + Quick Studio Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-6">
        {/* Revenue by Scent Family Bar Chart */}
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                Colombo Studio Analytics
              </p>
              <h3 className="mt-1 font-serif text-[23px] font-light text-[#FAF7F2]">
                Sales by Scent Family
              </h3>
            </div>
            <span className="text-[12px] text-[#A39C92]">LKR (Rs.)</span>
          </div>

          <div className="space-y-4">
            {Object.entries(familySales).map(([family, amount]) => {
              const pct = Math.round((amount / maxFamilyRevenue) * 100);
              return (
                <div key={family}>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium text-[#EAE5DC]">{family}</span>
                    <span className="text-[#C9C3B9]">{formatPrice(amount)}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1E1E24]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B89047] to-[#E8C57B] transition-all duration-500"
                      style={{ width: `${Math.max(amount > 0 ? 6 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Operational Snapshot */}
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6 flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
              Store Operations
            </p>
            <h3 className="mt-1 font-serif text-[23px] font-light text-[#FAF7F2]">
              Quick Actions
            </h3>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={() => onNavigateTab('products')}
                className="w-full flex items-center justify-between rounded-lg bg-[#1A1A1F] border border-white/[0.1] hover:border-[#E8C57B]/50 p-3.5 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#E8C57B]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#FAF7F2]">
                      Add or Edit Perfumes
                    </p>
                    <p className="text-[11px] text-[#9A9389]">
                      Manage pricing, bottle stock &amp; featured scents
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A39C92]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('customers')}
                className="w-full flex items-center justify-between rounded-lg bg-[#1A1A1F] border border-white/[0.1] hover:border-[#E8C57B]/50 p-3.5 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-[#E8C57B]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#FAF7F2]">
                      Client Directory ({customers.length})
                    </p>
                    <p className="text-[11px] text-[#9A9389]">
                      Manage VIP members &amp; delivery addresses
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A39C92]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('settings')}
                className="w-full flex items-center justify-between rounded-lg bg-[#1A1A1F] border border-white/[0.1] hover:border-[#E8C57B]/50 p-3.5 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Tag className="w-4 h-4 text-[#E8C57B]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#FAF7F2]">
                      Promo Codes ({activePromos} Active)
                    </p>
                    <p className="text-[11px] text-[#9A9389]">
                      Create LKR or % discount codes for checkout
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A39C92]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Orders + Latest Customer Enquiries */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.9fr] gap-6">
        {/* Recent Orders Table */}
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif text-[23px] font-light text-[#FAF7F2]">
              Recent Orders
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B] hover:text-[#F3D797] cursor-pointer"
            >
              View All Orders →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-white/[0.1] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#9A9389]">
                  <th className="pb-3 pr-3">Order ID</th>
                  <th className="pb-3 pr-3">Customer</th>
                  <th className="pb-3 pr-3">Total</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="py-3.5 pr-3 font-medium text-[#FAF7F2]">
                      {order.id}
                      <span className="block text-[11px] font-normal text-[#8E877D]">
                        {order.date}
                      </span>
                    </td>
                    <td className="py-3.5 pr-3 text-[#D4CEC4]">
                      {order.customerName}
                    </td>
                    <td className="py-3.5 pr-3 font-semibold text-[#FAF7F2]">
                      {formatPrice(order.total)}
                    </td>
                    <td className="py-3.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        aria-label={`Status for ${order.id}`}
                        className="rounded-full bg-[#1C1C21] border border-white/[0.15] px-3 py-1 text-[11px] font-medium text-[#EAE5DC] outline-none focus:border-[#E8C57B] cursor-pointer"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Latest Support Tickets */}
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif text-[23px] font-light text-[#FAF7F2]">
              Customer Questions
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('support')}
              className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B] hover:text-[#F3D797] cursor-pointer"
            >
              Reply in Inbox →
            </button>
          </div>

          <div className="space-y-3.5">
            {tickets.slice(0, 3).map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => onNavigateTab('support')}
                className="rounded-lg bg-[#1A1A1F] border border-white/[0.1] hover:border-[#E8C57B]/50 p-4 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#FAF7F2]">
                    {ticket.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      ticket.status === 'Replied' || ticket.status === 'Resolved'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-[#E8C57B]/15 text-[#E8C57B]'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#E8C57B]">{ticket.topic}</p>
                <p className="mt-1.5 text-[12.5px] text-[#C9C3B9] line-clamp-2">
                  {ticket.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
