import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Heart,
  LogOut,
  MapPin,
  MessageSquare,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { perfumes } from '@/data/perfumes';
import { useCart } from '@/hooks/useCart';
import { useAuth, type AuthUser } from '@/context/AuthContext';
import { formatPrice } from '@/utils/formatPrice';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ORDERS_STORAGE_KEY = 'veloris_orders';
const WISHLIST_STORAGE_KEY = 'veloris_wishlist';
const SUPPORT_STORAGE_KEY = 'veloris_support_tickets';

type AccountTab = 'orders' | 'wishlist' | 'addresses' | 'support' | 'profile';

export interface StoredOrderItem {
  slug: string;
  name: string;
  image: string;
  sizeMl: number;
  unitPrice: number;
  quantity: number;
}

export interface StoredOrder {
  id: string;
  date: string;
  status: 'Processing' | 'Dispatched' | 'Delivered';
  total: number;
  address: string;
  items: StoredOrderItem[];
}

interface StoredTicket {
  id: string;
  topic: string;
  message: string;
  createdAt: string;
  status: string;
}

const sampleOrders: StoredOrder[] = [
  {
    id: 'VL-2026-7314',
    date: '18 Dec 2026',
    status: 'Delivered',
    total: 32000,
    address: '42 Ward Place, Cinnamon Gardens, Colombo 07',
    items: [
      {
        slug: 'velvet-rose',
        name: 'Velvet Rose',
        image: '/images/rose-dobsidienne.jpg',
        sizeMl: 50,
        unitPrice: 16500,
        quantity: 1,
      },
      {
        slug: 'midnight-oud',
        name: 'Midnight Oud',
        image: '/images/oud-nocturne.jpg',
        sizeMl: 50,
        unitPrice: 15500,
        quantity: 1,
      },
    ],
  },
  {
    id: 'VL-2026-5190',
    date: '02 Nov 2026',
    status: 'Delivered',
    total: 12500,
    address: '42 Ward Place, Cinnamon Gardens, Colombo 07',
    items: [
      {
        slug: 'white-neroli',
        name: 'White Neroli',
        image: '/images/neroli-blanc.jpg',
        sizeMl: 50,
        unitPrice: 12500,
        quantity: 1,
      },
    ],
  },
];

const defaultWishlistSlugs = ['velvet-rose', 'midnight-oud', 'golden-amber'];

export default function AccountPage() {
  const { addItem } = useCart();
  const { user, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [orders, setOrders] = useState<StoredOrder[]>(sampleOrders);
  const [wishlistSlugs, setWishlistSlugs] =
    useState<string[]>(defaultWishlistSlugs);
  const [tickets, setTickets] = useState<StoredTicket[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  const [profileForm, setProfileForm] = useState<AuthUser>(
    user ?? {
      name: '',
      email: '',
      phone: '',
      preferredFamily: 'Oud & Warm Woods',
      street: '',
      city: '',
      postcode: '',
    }
  );

  useEffect(() => {
    if (user) setProfileForm(user);
  }, [user]);

  useEffect(() => {
    try {
      const savedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders) as StoredOrder[];
        setOrders([...parsedOrders, ...sampleOrders]);
      }

      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        setWishlistSlugs(JSON.parse(savedWishlist) as string[]);
      }

      const savedTickets = window.localStorage.getItem(SUPPORT_STORAGE_KEY);
      if (savedTickets) {
        setTickets(JSON.parse(savedTickets) as StoredTicket[]);
      }
    } catch {
      // ignore localStorage errors
    }
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  const handleRemoveWishlist = (slug: string) => {
    const updated = wishlistSlugs.filter((item) => item !== slug);
    setWishlistSlugs(updated);
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const handleAddMissingWishlist = () => {
    setWishlistSlugs(defaultWishlistSlugs);
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(defaultWishlistSlugs)
      );
    } catch {
      // ignore storage errors
    }
  };

  const handleReorder = (order: StoredOrder) => {
    order.items.forEach((item) => {
      const found = perfumes.find((p) => p.slug === item.slug);
      if (found) {
        addItem(found, item.sizeMl, item.unitPrice, true);
      }
    });
  };

  const wishlistPerfumes = perfumes.filter((p) =>
    wishlistSlugs.includes(p.slug)
  );

  const inputClass =
    'w-full rounded-md bg-[#1B1B1E] border border-white/[0.16] focus:border-[#E8C57B] focus:ring-1 focus:ring-[#E8C57B]/35 px-4 py-3 text-[14px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none transition-colors';

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navTabs: {
    id: AccountTab;
    label: string;
    count?: number;
    icon: typeof Package;
  }[] = [
    { id: 'orders', label: 'My Orders', count: orders.length, icon: Package },
    {
      id: 'wishlist',
      label: 'Saved Perfumes',
      count: wishlistPerfumes.length,
      icon: Heart,
    },
    { id: 'addresses', label: 'Delivery Address', icon: MapPin },
    {
      id: 'support',
      label: 'Support Enquiries',
      count: tickets.length,
      icon: MessageSquare,
    },
    { id: 'profile', label: 'Profile Details', icon: User },
  ];

  return (
    <section className="min-h-screen bg-transparent text-[#FAF7F2] pt-32 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Top Account Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl bg-[#141416]/85 backdrop-blur-md border border-white/[0.14] p-6 sm:p-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1D1812] border border-[#E8C57B]/60 font-serif text-[22px] text-[#E8C57B]">
              {initials}
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
                VELORIS Member · Colombo
              </p>
              <h1 className="mt-0.5 font-serif text-[28px] sm:text-[34px] font-light text-[#FAF7F2] leading-tight">
                {user.name}
              </h1>
              <p className="text-[13px] text-[#B5AEA4]">
                {user.email} · {user.phone}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/[0.18] bg-[#1B1B1E] hover:border-[#E8C57B] hover:text-[#E8C57B] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#D4CEC4] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.8} />
            Sign Out
          </button>
        </motion.div>

        {/* Dashboard Sidebar + Main Panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          <nav
            aria-label="Account sections"
            className="rounded-xl bg-[#141416]/85 backdrop-blur-md border border-white/[0.14] p-2.5 flex lg:flex-col gap-1 overflow-x-auto"
          >
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-left transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#1F1A13] border border-[#E8C57B]/45 text-[#E8C57B]'
                      : 'border border-transparent text-[#C9C3B9] hover:bg-white/[0.04] hover:text-[#FAF7F2]'
                  }`}
                >
                  <span className="flex items-center gap-3 text-[12px] font-medium tracking-[0.12em] uppercase">
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                    {tab.label}
                  </span>
                  {typeof tab.count === 'number' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isActive
                          ? 'bg-[#E8C57B] text-[#0D0C0B]'
                          : 'bg-white/[0.08] text-[#B5AEA4]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="rounded-xl bg-[#141416]/85 backdrop-blur-md border border-white/[0.14] p-6 sm:p-8"
            >
              {activeTab === 'orders' && (
                <div>
                  <div className="flex items-baseline justify-between mb-6">
                    <h2 className="font-serif text-[26px] font-light text-[#FAF7F2]">
                      Order History
                    </h2>
                    <Link
                      to="/shop"
                      className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B] hover:text-[#F3D797]"
                    >
                      Shop Perfumes →
                    </Link>
                  </div>

                  <div className="space-y-5">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="rounded-xl bg-[#19191D] border border-white/[0.12] p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.1]">
                          <div>
                            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FAF7F2]">
                              Order {order.id}
                            </p>
                            <p className="mt-0.5 text-[12px] text-[#A39C92]">
                              Placed on {order.date} · {order.address}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase border ${
                                order.status === 'Delivered'
                                  ? 'bg-emerald-500/12 border-emerald-400/40 text-emerald-300'
                                  : 'bg-[#E8C57B]/15 border-[#E8C57B]/45 text-[#E8C57B]'
                              }`}
                            >
                              {order.status}
                            </span>
                            <span className="font-serif text-[20px] text-[#FAF7F2]">
                              {formatPrice(order.total)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 space-y-3">
                          {order.items.map((item, idx) => (
                            <div
                              key={`${order.id}-${item.slug}-${idx}`}
                              className="flex items-center justify-between gap-4"
                            >
                              <div className="flex items-center gap-3.5">
                                <Link
                                  to={`/product/${item.slug}`}
                                  className="h-14 w-11 shrink-0 overflow-hidden rounded-[3px] bg-[#09090A] border border-white/[0.1]"
                                >
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-full w-full object-contain"
                                  />
                                </Link>
                                <div>
                                  <Link
                                    to={`/product/${item.slug}`}
                                    className="font-serif text-[18px] text-[#FAF7F2] hover:text-[#E8C57B] transition-colors"
                                  >
                                    {item.name}
                                  </Link>
                                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A39C92]">
                                    {item.sizeMl}ML · Qty {item.quantity}
                                  </p>
                                </div>
                              </div>

                              <span className="text-[13px] font-medium text-[#EAE5DC]">
                                {formatPrice(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-5 pt-4 border-t border-white/[0.08] flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleReorder(order)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-5 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0D0C0B] transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.9} />
                            Order Again
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <div className="flex items-baseline justify-between mb-6">
                    <h2 className="font-serif text-[26px] font-light text-[#FAF7F2]">
                      Saved Perfumes
                    </h2>
                    {wishlistPerfumes.length < defaultWishlistSlugs.length && (
                      <button
                        type="button"
                        onClick={handleAddMissingWishlist}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B] hover:text-[#F3D797] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Restore Favourites
                      </button>
                    )}
                  </div>

                  {wishlistPerfumes.length === 0 ? (
                    <div className="py-14 text-center">
                      <Heart
                        className="w-8 h-8 text-[#8E877D] mx-auto mb-3"
                        strokeWidth={1.4}
                      />
                      <p className="font-serif text-2xl text-[#FAF7F2]">
                        No saved perfumes yet
                      </p>
                      <Link
                        to="/shop"
                        className="mt-6 inline-flex rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B]"
                      >
                        Browse Shop
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {wishlistPerfumes.map((perfume) => {
                        const v50 =
                          perfume.variants.find((v) => v.sizeMl === 50) ??
                          perfume.variants[0];
                        return (
                          <div
                            key={perfume.id}
                            className="flex flex-col rounded-lg bg-[#19191D] border border-white/[0.12] p-3.5"
                          >
                            <Link
                              to={`/product/${perfume.slug}`}
                              className="aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-[#09090A]"
                            >
                              <img
                                src={perfume.images[0]}
                                alt={perfume.name}
                                className="h-full w-full object-contain"
                              />
                            </Link>

                            <div className="pt-3 flex-1 flex flex-col">
                              <Link
                                to={`/product/${perfume.slug}`}
                                className="font-serif text-[19px] text-[#FAF7F2] hover:text-[#E8C57B]"
                              >
                                {perfume.name}
                              </Link>
                              <p className="text-[10px] tracking-[0.14em] uppercase text-[#A39C92]">
                                {perfume.keyNote} · 50ML
                              </p>
                              {v50 && (
                                <p className="mt-1.5 text-[13px] font-semibold text-[#FAF7F2]">
                                  {formatPrice(v50.price)}
                                </p>
                              )}

                              <div className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    v50 &&
                                    addItem(perfume, v50.sizeMl, v50.price, true)
                                  }
                                  className="flex-1 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0D0C0B] cursor-pointer"
                                >
                                  Add to Bag
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveWishlist(perfume.slug)
                                  }
                                  aria-label={`Remove ${perfume.name}`}
                                  className="p-1.5 text-[#A39C92] hover:text-[#FAF7F2] cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'addresses' && (
                <div>
                  <h2 className="font-serif text-[26px] font-light text-[#FAF7F2] mb-6">
                    Saved Delivery Address
                  </h2>

                  {savedNotice && (
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/50 px-4 py-2 text-[12px] text-[#E8C57B]">
                      <Check className="w-3.5 h-3.5" />
                      Delivery address saved
                    </div>
                  )}

                  <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
                    <div>
                      <label
                        htmlFor="addr-street"
                        className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                      >
                        Street Address
                      </label>
                      <input
                        id="addr-street"
                        type="text"
                        required
                        value={profileForm.street}
                        onChange={(e) =>
                          setProfileForm({
                            ...profileForm,
                            street: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="addr-city"
                          className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                        >
                          City / Town
                        </label>
                        <input
                          id="addr-city"
                          type="text"
                          required
                          value={profileForm.city}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              city: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="addr-postcode"
                          className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                        >
                          Postcode
                        </label>
                        <input
                          id="addr-postcode"
                          type="text"
                          required
                          value={profileForm.postcode}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              postcode: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-8 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors cursor-pointer"
                      >
                        Save Address
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'support' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h2 className="font-serif text-[26px] font-light text-[#FAF7F2]">
                      Support Enquiries
                    </h2>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          window.dispatchEvent(
                            new CustomEvent('veloris:open-chat')
                          )
                        }
                        className="rounded-full border border-[#E8C57B]/50 bg-[#E8C57B]/10 hover:bg-[#E8C57B] hover:text-[#0D0C0B] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B] transition-colors cursor-pointer"
                      >
                        Open Live Chat
                      </button>
                      <Link
                        to="/support"
                        className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0D0C0B] transition-colors"
                      >
                        Ask Admin
                      </Link>
                    </div>
                  </div>

                  {tickets.length === 0 ? (
                    <div className="rounded-xl bg-[#19191D] border border-white/[0.1] p-8 text-center">
                      <MessageSquare
                        className="w-8 h-8 text-[#8E877D] mx-auto mb-3"
                        strokeWidth={1.4}
                      />
                      <p className="font-serif text-xl text-[#FAF7F2]">
                        No support enquiries yet
                      </p>
                      <p className="mt-1.5 text-[13px] text-[#B5AEA4]">
                        Any questions you send our Colombo admin team will appear
                        here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {tickets.map((ticket) => (
                        <div
                          key={ticket.id}
                          className="rounded-xl bg-[#19191D] border border-white/[0.12] p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FAF7F2]">
                              {ticket.id} · {ticket.topic}
                            </span>
                            <span className="rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E8C57B]">
                              {ticket.status}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[13px] text-[#D4CEC4]">
                            {ticket.message}
                          </p>
                          <p className="mt-2 text-[11px] text-[#8E877D]">
                            Sent {ticket.createdAt}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <div>
                  <h2 className="font-serif text-[26px] font-light text-[#FAF7F2] mb-6">
                    Profile Preferences
                  </h2>

                  {savedNotice && (
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/50 px-4 py-2 text-[12px] text-[#E8C57B]">
                      <Check className="w-3.5 h-3.5" />
                      Profile details updated
                    </div>
                  )}

                  <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
                    <div>
                      <label
                        htmlFor="prof-name"
                        className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, name: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="prof-email"
                          className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="prof-email"
                          type="email"
                          required
                          value={profileForm.email}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              email: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="prof-phone"
                          className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                        >
                          Mobile / WhatsApp
                        </label>
                        <input
                          id="prof-phone"
                          type="tel"
                          value={profileForm.phone}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              phone: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="prof-scent"
                        className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                      >
                        Favourite Scent Family
                      </label>
                      <select
                        id="prof-scent"
                        value={profileForm.preferredFamily}
                        onChange={(e) =>
                          setProfileForm({
                            ...profileForm,
                            preferredFamily: e.target.value,
                          })
                        }
                        className={inputClass}
                      >
                        <option value="Oud & Warm Woods">
                          Oud &amp; Warm Woods
                        </option>
                        <option value="Golden Amber & Vanilla">
                          Golden Amber &amp; Vanilla
                        </option>
                        <option value="Damask Rose & Soft Florals">
                          Damask Rose &amp; Soft Florals
                        </option>
                        <option value="Fresh Citrus & Vetiver">
                          Fresh Citrus &amp; Vetiver
                        </option>
                      </select>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-8 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
