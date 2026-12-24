import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ExternalLink,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import { useAuth } from '@/context/AuthContext';
import AdminOverviewTab from '@/components/admin/AdminOverviewTab';
import AdminProductsTab from '@/components/admin/AdminProductsTab';
import AdminCollectionsTab from '@/components/admin/AdminCollectionsTab';
import AdminOrdersTab from '@/components/admin/AdminOrdersTab';
import AdminCustomersTab from '@/components/admin/AdminCustomersTab';
import AdminSupportTab from '@/components/admin/AdminSupportTab';
import AdminJournalTab from '@/components/admin/AdminJournalTab';
import AdminSettingsTab from '@/components/admin/AdminSettingsTab';

type AdminSection =
  | 'overview'
  | 'products'
  | 'collections'
  | 'orders'
  | 'customers'
  | 'support'
  | 'journal'
  | 'settings';

export default function AdminDashboardPage() {
  const { perfumes, orders, tickets } = useStoreData();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  // Require signed-in Admin via unified /login & /signup
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const handleAdminLogout = () => {
    signOut();
    navigate('/login');
  };

  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'Processing'
  ).length;
  const openTicketsCount = tickets.filter(
    (t) => t.status === 'Sent to Admin' || t.status === 'In Progress'
  ).length;

  const menuItems: {
    id: AdminSection;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'products',
      label: 'Perfumes (CRUD)',
      icon: Package,
      badge: perfumes.length,
    },
    { id: 'collections', label: 'Collections', icon: Layers },
    {
      id: 'orders',
      label: 'Orders',
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    { id: 'customers', label: 'Customers', icon: Users },
    {
      id: 'support',
      label: 'Support & Chat',
      icon: MessageSquare,
      badge: openTicketsCount > 0 ? openTicketsCount : undefined,
    },
    { id: 'journal', label: 'Journal Guides', icon: BookOpen },
    { id: 'settings', label: 'Promos & Settings', icon: Settings },
  ];

  const sectionTitles: Record<AdminSection, { title: string; sub: string }> = {
    overview: {
      title: 'Dashboard Overview',
      sub: 'Live sales, inventory health, and Colombo studio operations.',
    },
    products: {
      title: 'Perfume Catalog Management',
      sub: 'Create, edit, feature, adjust LKR pricing, or delete fragrances.',
    },
    collections: {
      title: 'Fragrance Collections',
      sub: 'Manage curated scent collections displayed on /collections.',
    },
    orders: {
      title: 'Order Management',
      sub: 'Process online orders, update courier status, or create walk-in orders.',
    },
    customers: {
      title: 'Customer Directory',
      sub: 'Manage VIP clients, contact records, and delivery addresses.',
    },
    support: {
      title: 'Customer Support & Live Chat',
      sub: 'Reply directly to customer enquiries and live website chat.',
    },
    journal: {
      title: 'Journal & Scent Guides',
      sub: 'Publish and manage editorial perfume care articles.',
    },
    settings: {
      title: 'Promo Codes & Store Settings',
      sub: 'Configure discount codes, announcement banners, and studio details.',
    },
  };

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-[#FAF7F2] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[265px] shrink-0 bg-[#101014] border-r border-white/[0.1] flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-[72px] px-6 border-b border-white/[0.1] flex items-center justify-between">
          <Link to="/" className="block">
            <span className="font-serif text-[21px] font-medium tracking-[0.28em] uppercase text-[#FAF7F2] leading-none">
              VELORIS
            </span>
            <span className="block mt-1 text-[8.5px] font-semibold tracking-[0.32em] uppercase text-[#E8C57B]">
              Admin Console
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#A39C92] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3.5 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1F1A13] border border-[#E8C57B]/45 text-[#E8C57B]'
                    : 'border border-transparent text-[#C9C3B9] hover:bg-white/[0.04] hover:text-[#FAF7F2]'
                }`}
              >
                <span className="flex items-center gap-3 text-[12px] font-medium tracking-[0.1em] uppercase">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  {item.label}
                </span>

                {typeof item.badge === 'number' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-[#E8C57B] text-[#0D0C0B]'
                        : 'bg-white/[0.1] text-[#EAE5DC]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/[0.1] space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between rounded-xl bg-[#18181D] border border-white/[0.12] hover:border-[#E8C57B]/50 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#EAE5DC] transition-colors"
          >
            <span>View Storefront</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#E8C57B]" />
          </Link>

          <button
            type="button"
            onClick={handleAdminLogout}
            className="w-full flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A39C92] hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out Admin
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-30 h-[72px] bg-[#0B0B0E]/92 backdrop-blur-xl border-b border-white/[0.1] px-6 sm:px-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 -ml-2 text-[#EAE5DC] hover:text-[#E8C57B]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <h1 className="font-serif text-[22px] sm:text-[26px] font-light text-[#FAF7F2] leading-tight">
                {sectionTitles[activeTab].title}
              </h1>
              <p className="hidden sm:block text-[12px] text-[#9A9389]">
                {sectionTitles[activeTab].sub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full bg-[#151519] border border-white/[0.1] px-3.5 py-1.5 text-[11px] text-[#C9C3B9]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Colombo Studio Live
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C57B]/45 bg-[#E8C57B]/10 hover:bg-[#E8C57B] hover:text-[#0D0C0B] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C57B] transition-colors"
            >
              Live Shop
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Active Tab Workspace */}
        <main className="flex-1 p-6 sm:p-9 max-w-[1440px] w-full mx-auto">
          {activeTab === 'overview' && (
            <AdminOverviewTab
              onNavigateTab={(t) => setActiveTab(t as AdminSection)}
            />
          )}
          {activeTab === 'products' && <AdminProductsTab />}
          {activeTab === 'collections' && <AdminCollectionsTab />}
          {activeTab === 'orders' && <AdminOrdersTab />}
          {activeTab === 'customers' && <AdminCustomersTab />}
          {activeTab === 'support' && <AdminSupportTab />}
          {activeTab === 'journal' && <AdminJournalTab />}
          {activeTab === 'settings' && <AdminSettingsTab />}
        </main>
      </div>
    </div>
  );
}
