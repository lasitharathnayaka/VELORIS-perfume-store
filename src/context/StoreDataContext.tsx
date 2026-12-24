import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { perfumes as initialPerfumes } from '@/data/perfumes';
import { apiRequest, getAuthToken } from '@/services/api';
import type { Perfume } from '@/types';
import type {
  AdminCollection,
  AdminCustomer,
  AdminJournalArticle,
  AdminOrder,
  AdminSupportTicket,
  LiveChatMessage,
  OrderStatus,
  PromoCode,
  StoreSettings,
  TicketStatus,
} from '@/types/admin';

const KEYS = {
  PERFUMES: 'veloris_store_perfumes',
  COLLECTIONS: 'veloris_store_collections',
  ORDERS: 'veloris_orders',
  CUSTOMERS: 'veloris_store_customers',
  TICKETS: 'veloris_support_tickets',
  CHAT: 'veloris_live_chat_messages',
  ARTICLES: 'veloris_store_articles',
  PROMOS: 'veloris_store_promos',
  SETTINGS: 'veloris_store_settings',
} as const;

const defaultCollections: AdminCollection[] = [
  {
    id: 'col-1',
    number: 'COLLECTION 01',
    title: 'Dark Oud & Woods',
    subtitle: 'Smoked Resins · Rich Timber',
    description:
      'Bold woody scents built around aged smoked oud, roasted cedarwood, and black cardamom — ideal for evenings and special occasions.',
    image: '/images/oud-nocturne.jpg',
    shopFilter: '/shop?family=oud',
    fragranceSlugs: ['midnight-oud', 'smoked-cedar'],
    notes: ['Smoked Oud', 'Cedarwood', 'Dark Leather'],
  },
  {
    id: 'col-2',
    number: 'COLLECTION 02',
    title: 'Warm Ambers',
    subtitle: 'Golden Amber · Earthy Vetiver',
    description:
      'Smooth golden amber and creamy vanilla balanced with crisp earthy vetiver and fresh mandarin peel for a warm, lasting finish.',
    image: '/images/ambre-solaire.jpg',
    shopFilter: '/shop',
    fragranceSlugs: ['golden-amber', 'black-vetiver'],
    notes: ['Warm Amber', 'Vanilla', 'Vetiver'],
  },
  {
    id: 'col-3',
    number: 'COLLECTION 03',
    title: 'Soft Florals & Citrus',
    subtitle: 'Damask Rose · Soft Iris · Neroli',
    description:
      'Fresh, refined florals made with Damask rose petals, powdery iris, and crisp bitter orange blossom for effortless daily wear.',
    image: '/images/iris-cendre.jpg',
    shopFilter: '/shop?family=floral',
    fragranceSlugs: ['velvet-rose', 'silver-iris', 'white-neroli'],
    notes: ['Damask Rose', 'Soft Iris', 'Bitter Orange'],
  },
];

const defaultOrders: AdminOrder[] = [
  {
    id: 'VL-2026-7314',
    customerName: 'Kasun Perera',
    customerEmail: 'kasun.perera@veloris.lk',
    customerPhone: '+94 77 245 8910',
    date: '18 Dec 2026',
    status: 'Delivered',
    subtotal: 32000,
    deliveryFee: 0,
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
    id: 'VL-2026-6820',
    customerName: 'Amaya Jayawardena',
    customerEmail: 'amaya.j@gmail.com',
    customerPhone: '+94 71 884 1920',
    date: '21 Dec 2026',
    status: 'Dispatched',
    subtotal: 21000,
    deliveryFee: 1200,
    total: 22200,
    address: '18 Gregorys Road, Colombo 07',
    items: [
      {
        slug: 'golden-amber',
        name: 'Golden Amber',
        image: '/images/ambre-solaire.jpg',
        sizeMl: 100,
        unitPrice: 21000,
        quantity: 1,
      },
    ],
  },
  {
    id: 'VL-2026-6905',
    customerName: 'Nuwan Fernando',
    customerEmail: 'nuwan.fernando@outlook.com',
    customerPhone: '+94 76 412 3309',
    date: '23 Dec 2026',
    status: 'Processing',
    subtotal: 26700,
    deliveryFee: 0,
    total: 26700,
    address: '115 Peradeniya Road, Kandy',
    items: [
      {
        slug: 'smoked-cedar',
        name: 'Smoked Cedar',
        image: '/images/cedre-fumee.jpg',
        sizeMl: 50,
        unitPrice: 13200,
        quantity: 1,
      },
      {
        slug: 'black-vetiver',
        name: 'Black Vetiver',
        image: '/images/vetiver-noir.jpg',
        sizeMl: 50,
        unitPrice: 13500,
        quantity: 1,
      },
    ],
  },
  {
    id: 'VL-2026-5190',
    customerName: 'Kasun Perera',
    customerEmail: 'kasun.perera@veloris.lk',
    customerPhone: '+94 77 245 8910',
    date: '02 Nov 2026',
    status: 'Delivered',
    subtotal: 12500,
    deliveryFee: 0,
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

const defaultCustomers: AdminCustomer[] = [
  {
    id: 'cust-1',
    name: 'Kasun Perera',
    email: 'kasun.perera@veloris.lk',
    phone: '+94 77 245 8910',
    city: 'Colombo 07',
    address: '42 Ward Place, Cinnamon Gardens, Colombo 07',
    tier: 'VIP',
    totalOrders: 2,
    totalSpent: 44500,
    joinedDate: 'Oct 2026',
    notes: 'Prefers smoky oud and rose scents.',
  },
  {
    id: 'cust-2',
    name: 'Amaya Jayawardena',
    email: 'amaya.j@gmail.com',
    phone: '+94 71 884 1920',
    city: 'Colombo 07',
    address: '18 Gregorys Road, Colombo 07',
    tier: 'VIP',
    totalOrders: 1,
    totalSpent: 22200,
    joinedDate: 'Nov 2026',
    notes: 'Requests gift wrapping for orders.',
  },
  {
    id: 'cust-3',
    name: 'Nuwan Fernando',
    email: 'nuwan.fernando@outlook.com',
    phone: '+94 76 412 3309',
    city: 'Kandy',
    address: '115 Peradeniya Road, Kandy',
    tier: 'Member',
    totalOrders: 1,
    totalSpent: 26700,
    joinedDate: 'Dec 2026',
  },
];

const defaultTickets: AdminSupportTicket[] = [
  {
    id: 'SUP-2026-4108',
    name: 'Dilani Silva',
    email: 'dilani.silva@gmail.com',
    phone: '+94 77 912 4401',
    topic: 'Perfume Recommendation',
    message:
      'Hi team, which perfume would you recommend as an anniversary gift that lasts well in Colombo evening weather?',
    createdAt: '23 Dec, 18:20',
    status: 'Sent to Admin',
  },
  {
    id: 'SUP-2026-3952',
    name: 'Amaya Jayawardena',
    email: 'amaya.j@gmail.com',
    phone: '+94 71 884 1920',
    topic: 'Gift Boxing & Bulk Orders',
    orderNumber: 'VL-2026-6820',
    message: 'Could you please include a blank gift card inside my parcel?',
    createdAt: '21 Dec, 14:05',
    status: 'Replied',
    adminReply:
      'Of course, Amaya! We have included a gold-embossed blank gift card inside your Velvet gift box before dispatch.',
    repliedAt: '21 Dec, 14:40',
  },
];

const defaultArticles: AdminJournalArticle[] = [
  {
    id: 'tropical-longevity',
    category: 'Scent Care',
    title: "How to Make Perfume Last Longer in Sri Lanka's Warm Climate",
    excerpt:
      'Heat and humidity cause lighter notes to evaporate faster. Learn five simple habits to keep your fragrance fresh from morning to evening.',
    readTime: '3 min read',
    date: 'December 2026',
    image: '/images/hero-bottle.jpg',
    featured: true,
    recommendedSlug: 'midnight-oud',
    recommendedName: 'Midnight Oud',
    paragraphs: [
      "In Sri Lanka's warm coastal climate, higher temperatures accelerate how quickly perfume evaporates from your skin. Choosing an Eau de Parfum (EDP) with a rich base of woods, amber, or musk makes an immediate difference in longevity.",
      'Always apply fragrance right after a shower onto lightly moisturised skin. Dry skin absorbs perfume rapidly, whereas an unscented lotion creates a smooth barrier that holds scent molecules for hours longer.',
      'Spray directly onto pulse points — wrists, neck, and behind the ears — without rubbing your wrists together. Rubbing generates friction heat that breaks down delicate top notes within minutes.',
      'For humid afternoons in Colombo, one light mist on your clothing collar or scarf (from 20cm away) helps carry the fragrance trail well into the evening.',
    ],
  },
  {
    id: 'understanding-notes',
    category: 'Perfume Guide',
    title: 'Understanding Top, Heart, and Base Notes — A Simple Guide',
    excerpt:
      'Why does a perfume smell different after two hours? Discover how the three layers of a fragrance unfold on your skin.',
    readTime: '4 min read',
    date: 'December 2026',
    image: '/images/rose-dobsidienne.jpg',
    recommendedSlug: 'velvet-rose',
    recommendedName: 'Velvet Rose',
    paragraphs: [
      'Every fine perfume is built in three stages, often called the fragrance pyramid. This structure is what gives a luxury scent depth instead of smelling flat from start to finish.',
      'Top notes are your first impression — bright citrus, bergamot, or crisp spice that greet you immediately and last around 15 to 30 minutes.',
      'Heart notes form the true character of the perfume, appearing as the top notes settle. Damask rose, iris, saffron, and jasmine typically sit here for three to five hours.',
      'Base notes provide lasting warmth and depth. Oud, sandalwood, amber, vanilla, and white musk cling gently to skin and fabric for 10 hours or more.',
    ],
  },
  {
    id: 'occasion-scent-guide',
    category: 'Style Guide',
    title: 'Choosing the Right Perfume: Office, Evenings & Weddings',
    excerpt:
      'From crisp daytime citrus for work to bold smoked oud for formal celebrations, match your fragrance to the moment.',
    readTime: '3 min read',
    date: 'November 2026',
    image: '/images/neroli-blanc.jpg',
    recommendedSlug: 'white-neroli',
    recommendedName: 'White Neroli',
    paragraphs: [
      'Just like tailoring your outfit for the occasion, rotating two or three perfumes lets you match the mood and setting effortlessly.',
      'For office wear and daytime meetings, choose clean, breathable scents with bitter orange, bergamot, or powdery iris. White Neroli and Silver Iris feel refined without overwhelming close spaces.',
      'For evening dinners and weddings, deeper woody and amber profiles shine. Midnight Oud and Velvet Rose project a warm, memorable trail that pairs naturally with formal attire.',
    ],
  },
  {
    id: 'inside-colombo-studio',
    category: 'Our Story',
    title: 'Inside VELORIS Colombo: Blending Ceylon Spice & Global Botanicals',
    excerpt:
      'Step inside our Colombo 07 studio to see how we slow-age small batches of Eau de Parfum for clarity, balance, and strength.',
    readTime: '4 min read',
    date: 'November 2026',
    image: '/images/ambre-solaire.jpg',
    recommendedSlug: 'golden-amber',
    recommendedName: 'Golden Amber',
    paragraphs: [
      'At VELORIS, every batch begins in our Colombo studio with carefully sourced raw ingredients — from aromatic Ceylon cinnamon and cardamom to Damask rose and aged oud.',
      'Rather than rushing bottles to shelves, each blend is slow-aged for eight weeks in temperature-controlled dark vessels. This resting period allows the oils and alcohol to marry smoothly, removing any sharp edge.',
      'The result is a balanced 22% Eau de Parfum designed to perform beautifully in both tropical daytime warmth and air-conditioned evening spaces.',
    ],
  },
];

const defaultPromos: PromoCode[] = [
  {
    id: 'promo-1',
    code: 'VELORIS10',
    type: 'percentage',
    value: 10,
    minOrder: 10000,
    active: true,
    usageCount: 14,
    description: '10% off orders above Rs. 10,000',
  },
  {
    id: 'promo-2',
    code: 'COLOMBO1500',
    type: 'fixed',
    value: 1500,
    minOrder: 15000,
    active: true,
    usageCount: 8,
    description: 'Rs. 1,500 off orders above Rs. 15,000',
  },
];

const defaultSettings: StoreSettings = {
  storeName: 'VELORIS',
  tagline: 'Colombo · Sri Lanka',
  announcementLeft: 'Free 2ml Sample',
  announcementRight: 'Free Island-Wide Delivery Across Sri Lanka',
  supportEmail: 'support@veloris.lk',
  supportPhone: '+94 11 268 4500',
  studioAddress: '42 Ward Place, Colombo 07, Sri Lanka',
  openingHours: 'Mon – Sat · 10:00 – 19:00',
  expressDeliveryFee: 1200,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

interface StoreDataContextValue {
  perfumes: Perfume[];
  collections: AdminCollection[];
  orders: AdminOrder[];
  customers: AdminCustomer[];
  tickets: AdminSupportTicket[];
  chatMessages: LiveChatMessage[];
  articles: AdminJournalArticle[];
  promoCodes: PromoCode[];
  settings: StoreSettings;

  // Perfume CRUD
  addPerfume: (perfume: Perfume) => void;
  updatePerfume: (id: string, perfume: Perfume) => void;
  deletePerfume: (id: string) => void;
  toggleFeaturedPerfume: (id: string) => void;

  // Collection CRUD
  addCollection: (collection: AdminCollection) => void;
  updateCollection: (id: string, collection: AdminCollection) => void;
  deleteCollection: (id: string) => void;

  // Order CRUD
  addOrder: (order: AdminOrder) => void;
  updateOrder: (id: string, order: AdminOrder) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;

  // Customer CRUD
  addCustomer: (customer: AdminCustomer) => void;
  updateCustomer: (id: string, customer: AdminCustomer) => void;
  deleteCustomer: (id: string) => void;

  // Support Tickets & Live Chat CRUD
  addTicket: (ticket: AdminSupportTicket) => void;
  replyToTicket: (id: string, adminReply: string) => void;
  updateTicketStatus: (id: string, status: TicketStatus) => void;
  deleteTicket: (id: string) => void;
  appendChatMessage: (msg: LiveChatMessage) => void;
  clearChatMessages: () => void;

  // Journal Articles CRUD
  addArticle: (article: AdminJournalArticle) => void;
  updateArticle: (id: string, article: AdminJournalArticle) => void;
  deleteArticle: (id: string) => void;

  // Promo Codes & Settings CRUD
  addPromoCode: (promo: PromoCode) => void;
  updatePromoCode: (id: string, promo: PromoCode) => void;
  deletePromoCode: (id: string) => void;
  incrementPromoUsage: (code: string) => void;
  updateSettings: (next: StoreSettings) => void;
  resetAllStoreData: () => void;
}

const StoreDataContext = createContext<StoreDataContextValue | undefined>(
  undefined
);

export function StoreDataProvider({ children }: { children: ReactNode }) {
  const [perfumes, setPerfumes] = useState<Perfume[]>(() =>
    readStorage(KEYS.PERFUMES, initialPerfumes)
  );
  const [collections, setCollections] = useState<AdminCollection[]>(() =>
    readStorage(KEYS.COLLECTIONS, defaultCollections)
  );
  const [orders, setOrders] = useState<AdminOrder[]>(() => {
    const stored = readStorage<AdminOrder[]>(KEYS.ORDERS, []);
    if (stored.length === 0) return defaultOrders;
    // Normalize legacy orders that may not have customerName
    const normalized = stored.map((o) => ({
      ...o,
      customerName: o.customerName || 'Kasun Perera',
      customerEmail: o.customerEmail || 'kasun.perera@veloris.lk',
    }));
    const existingIds = new Set(normalized.map((o) => o.id));
    return [
      ...normalized,
      ...defaultOrders.filter((d) => !existingIds.has(d.id)),
    ];
  });
  const [customers, setCustomers] = useState<AdminCustomer[]>(() =>
    readStorage(KEYS.CUSTOMERS, defaultCustomers)
  );
  const [tickets, setTickets] = useState<AdminSupportTicket[]>(() => {
    const stored = readStorage<AdminSupportTicket[]>(KEYS.TICKETS, []);
    if (stored.length === 0) return defaultTickets;
    const existingIds = new Set(stored.map((t) => t.id));
    return [
      ...stored,
      ...defaultTickets.filter((d) => !existingIds.has(d.id)),
    ];
  });
  const [chatMessages, setChatMessages] = useState<LiveChatMessage[]>(() =>
    readStorage(KEYS.CHAT, [
      {
        id: 'welcome-1',
        sender: 'admin',
        text: 'Welcome to VELORIS Colombo! How can our team help you choose or track a perfume today?',
        time: new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ])
  );
  const [articles, setArticles] = useState<AdminJournalArticle[]>(() =>
    readStorage(KEYS.ARTICLES, defaultArticles)
  );
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>(() =>
    readStorage(KEYS.PROMOS, defaultPromos)
  );
  const [settings, setSettings] = useState<StoreSettings>(() =>
    readStorage(KEYS.SETTINGS, defaultSettings)
  );

  // Hydrate live data from Express + MongoDB backend on load (graceful offline fallback)
  useEffect(() => {
    let active = true;

    async function hydrateFromApi() {
      try {
        const [
          apiPerfumes,
          apiCollections,
          apiOrders,
          apiTickets,
          apiChat,
          apiArticles,
          apiPromos,
          apiSettings,
        ] = await Promise.all([
          apiRequest<Perfume[]>('/perfumes'),
          apiRequest<AdminCollection[]>('/collections'),
          apiRequest<AdminOrder[]>('/orders'),
          apiRequest<AdminSupportTicket[]>('/support/tickets'),
          apiRequest<LiveChatMessage[]>('/support/chat'),
          apiRequest<AdminJournalArticle[]>('/articles'),
          apiRequest<PromoCode[]>('/promos'),
          apiRequest<StoreSettings | null>('/settings'),
        ]);

        if (!active) return;

        if (apiPerfumes.length > 0) {
          setPerfumes(apiPerfumes);
          writeStorage(KEYS.PERFUMES, apiPerfumes);
        }
        if (apiCollections.length > 0) {
          setCollections(apiCollections);
          writeStorage(KEYS.COLLECTIONS, apiCollections);
        }
        if (apiOrders.length > 0) {
          setOrders(apiOrders);
          writeStorage(KEYS.ORDERS, apiOrders);
        }
        if (apiTickets.length > 0) {
          setTickets(apiTickets);
          writeStorage(KEYS.TICKETS, apiTickets);
        }
        if (apiChat.length > 0) {
          setChatMessages(apiChat);
          writeStorage(KEYS.CHAT, apiChat);
        }
        if (apiArticles.length > 0) {
          setArticles(apiArticles);
          writeStorage(KEYS.ARTICLES, apiArticles);
        }
        if (apiPromos.length > 0) {
          setPromoCodes(apiPromos);
          writeStorage(KEYS.PROMOS, apiPromos);
        }
        if (apiSettings) {
          setSettings(apiSettings);
          writeStorage(KEYS.SETTINGS, apiSettings);
        }

        const syncCustomers = () => {
          if (!getAuthToken()) return;
          apiRequest<AdminCustomer[]>('/customers')
            .then((apiCustomers) => {
              if (active && apiCustomers.length > 0) {
                setCustomers(apiCustomers);
                writeStorage(KEYS.CUSTOMERS, apiCustomers);
              }
            })
            .catch(() => {
              // non-admin user or offline
            });
        };

        syncCustomers();
      } catch {
        // Backend server not running yet — keep localStorage state seamlessly
      }
    }

    const onAuthChanged = () => {
      if (!getAuthToken()) return;
      apiRequest<AdminCustomer[]>('/customers')
        .then((apiCustomers) => {
          if (active && apiCustomers.length > 0) {
            setCustomers(apiCustomers);
            writeStorage(KEYS.CUSTOMERS, apiCustomers);
          }
        })
        .catch(() => {
          // non-admin user or offline
        });
    };

    hydrateFromApi();
    window.addEventListener('veloris-auth-changed', onAuthChanged);
    return () => {
      active = false;
      window.removeEventListener('veloris-auth-changed', onAuthChanged);
    };
  }, []);

  // Sync across tabs if edited in another tab
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEYS.PERFUMES)
        setPerfumes(readStorage(KEYS.PERFUMES, initialPerfumes));
      if (e.key === KEYS.ORDERS)
        setOrders(readStorage(KEYS.ORDERS, defaultOrders));
      if (e.key === KEYS.TICKETS)
        setTickets(readStorage(KEYS.TICKETS, defaultTickets));
      if (e.key === KEYS.CHAT)
        setChatMessages(readStorage(KEYS.CHAT, chatMessages));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [chatMessages]);

  // Perfume CRUD
  const addPerfume = (perfume: Perfume) => {
    setPerfumes((prev) => {
      const next = [perfume, ...prev];
      writeStorage(KEYS.PERFUMES, next);
      return next;
    });
    apiRequest<Perfume>('/perfumes', {
      method: 'POST',
      body: JSON.stringify(perfume),
    })
      .then((saved) => {
        setPerfumes((prev) => {
          const next = prev.map((p) => (p.id === perfume.id ? saved : p));
          writeStorage(KEYS.PERFUMES, next);
          return next;
        });
      })
      .catch(() => {});
  };

  const updatePerfume = (id: string, perfume: Perfume) => {
    setPerfumes((prev) => {
      const next = prev.map((p) => (p.id === id ? perfume : p));
      writeStorage(KEYS.PERFUMES, next);
      return next;
    });
    apiRequest(`/perfumes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(perfume),
    }).catch(() => {});
  };

  const deletePerfume = (id: string) => {
    setPerfumes((prev) => {
      const next = prev.filter((p) => p.id !== id);
      writeStorage(KEYS.PERFUMES, next);
      return next;
    });
    apiRequest(`/perfumes/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  const toggleFeaturedPerfume = (id: string) => {
    setPerfumes((prev) => {
      const next = prev.map((p) =>
        p.id === id ? { ...p, featured: !p.featured } : p
      );
      writeStorage(KEYS.PERFUMES, next);
      return next;
    });
    apiRequest(`/perfumes/${id}/featured`, { method: 'PATCH' }).catch(() => {});
  };

  // Collection CRUD
  const addCollection = (collection: AdminCollection) => {
    setCollections((prev) => {
      const next = [...prev, collection];
      writeStorage(KEYS.COLLECTIONS, next);
      return next;
    });
    apiRequest<AdminCollection>('/collections', {
      method: 'POST',
      body: JSON.stringify(collection),
    })
      .then((saved) => {
        setCollections((prev) => {
          const next = prev.map((c) => (c.id === collection.id ? saved : c));
          writeStorage(KEYS.COLLECTIONS, next);
          return next;
        });
      })
      .catch(() => {});
  };

  const updateCollection = (id: string, collection: AdminCollection) => {
    setCollections((prev) => {
      const next = prev.map((c) => (c.id === id ? collection : c));
      writeStorage(KEYS.COLLECTIONS, next);
      return next;
    });
    apiRequest(`/collections/${id}`, {
      method: 'PUT',
      body: JSON.stringify(collection),
    }).catch(() => {});
  };

  const deleteCollection = (id: string) => {
    setCollections((prev) => {
      const next = prev.filter((c) => c.id !== id);
      writeStorage(KEYS.COLLECTIONS, next);
      return next;
    });
    apiRequest(`/collections/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  // Order CRUD
  const addOrder = (order: AdminOrder) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      writeStorage(KEYS.ORDERS, next);
      return next;
    });
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    }).catch(() => {});
  };

  const updateOrder = (id: string, order: AdminOrder) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === id ? order : o));
      writeStorage(KEYS.ORDERS, next);
      return next;
    });
    apiRequest(`/orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(order),
    }).catch(() => {});
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === id ? { ...o, status } : o));
      writeStorage(KEYS.ORDERS, next);
      return next;
    });
    apiRequest(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => {
      const next = prev.filter((o) => o.id !== id);
      writeStorage(KEYS.ORDERS, next);
      return next;
    });
    apiRequest(`/orders/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  // Customer CRUD
  const addCustomer = (customer: AdminCustomer) => {
    setCustomers((prev) => {
      const next = [customer, ...prev];
      writeStorage(KEYS.CUSTOMERS, next);
      return next;
    });
    apiRequest<AdminCustomer>('/customers', {
      method: 'POST',
      body: JSON.stringify(customer),
    })
      .then((saved) => {
        setCustomers((prev) => {
          const next = prev.map((c) => (c.id === customer.id ? saved : c));
          writeStorage(KEYS.CUSTOMERS, next);
          return next;
        });
      })
      .catch(() => {});
  };

  const updateCustomer = (id: string, customer: AdminCustomer) => {
    setCustomers((prev) => {
      const next = prev.map((c) => (c.id === id ? customer : c));
      writeStorage(KEYS.CUSTOMERS, next);
      return next;
    });
    apiRequest(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customer),
    }).catch(() => {});
  };

  const deleteCustomer = (id: string) => {
    setCustomers((prev) => {
      const next = prev.filter((c) => c.id !== id);
      writeStorage(KEYS.CUSTOMERS, next);
      return next;
    });
    apiRequest(`/customers/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  // Support Tickets & Chat CRUD
  const addTicket = (ticket: AdminSupportTicket) => {
    setTickets((prev) => {
      const next = [ticket, ...prev];
      writeStorage(KEYS.TICKETS, next);
      return next;
    });
    apiRequest('/support/tickets', {
      method: 'POST',
      body: JSON.stringify(ticket),
    }).catch(() => {});
  };

  const replyToTicket = (id: string, adminReply: string) => {
    const repliedAt = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    setTickets((prev) => {
      const next = prev.map((t) =>
        t.id === id
          ? {
              ...t,
              adminReply,
              repliedAt,
              status: 'Replied' as TicketStatus,
            }
          : t
      );
      writeStorage(KEYS.TICKETS, next);
      return next;
    });
    apiRequest(`/support/tickets/${id}/reply`, {
      method: 'PATCH',
      body: JSON.stringify({ adminReply }),
    }).catch(() => {});
  };

  const updateTicketStatus = (id: string, status: TicketStatus) => {
    setTickets((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, status } : t));
      writeStorage(KEYS.TICKETS, next);
      return next;
    });
    apiRequest(`/support/tickets/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const deleteTicket = (id: string) => {
    setTickets((prev) => {
      const next = prev.filter((t) => t.id !== id);
      writeStorage(KEYS.TICKETS, next);
      return next;
    });
    apiRequest(`/support/tickets/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  const appendChatMessage = (msg: LiveChatMessage) => {
    setChatMessages((prev) => {
      const next = [...prev, msg];
      writeStorage(KEYS.CHAT, next);
      return next;
    });
    apiRequest('/support/chat', {
      method: 'POST',
      body: JSON.stringify(msg),
    }).catch(() => {});
  };

  const clearChatMessages = () => {
    const reset: LiveChatMessage[] = [
      {
        id: `welcome-${Date.now()}`,
        sender: 'admin',
        text: 'Welcome to VELORIS Colombo! How can our team help you choose or track a perfume today?',
        time: new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ];
    setChatMessages(reset);
    writeStorage(KEYS.CHAT, reset);
    apiRequest('/support/chat', { method: 'DELETE' }).catch(() => {});
  };

  // Articles CRUD
  const addArticle = (article: AdminJournalArticle) => {
    setArticles((prev) => {
      const next = [article, ...prev];
      writeStorage(KEYS.ARTICLES, next);
      return next;
    });
    apiRequest<AdminJournalArticle>('/articles', {
      method: 'POST',
      body: JSON.stringify(article),
    })
      .then((saved) => {
        setArticles((prev) => {
          const next = prev.map((a) => (a.id === article.id ? saved : a));
          writeStorage(KEYS.ARTICLES, next);
          return next;
        });
      })
      .catch(() => {});
  };

  const updateArticle = (id: string, article: AdminJournalArticle) => {
    setArticles((prev) => {
      const next = prev.map((a) => (a.id === id ? article : a));
      writeStorage(KEYS.ARTICLES, next);
      return next;
    });
    apiRequest(`/articles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(article),
    }).catch(() => {});
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => {
      const next = prev.filter((a) => a.id !== id);
      writeStorage(KEYS.ARTICLES, next);
      return next;
    });
    apiRequest(`/articles/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  // Promo Codes & Settings CRUD
  const addPromoCode = (promo: PromoCode) => {
    setPromoCodes((prev) => {
      const next = [promo, ...prev];
      writeStorage(KEYS.PROMOS, next);
      return next;
    });
    apiRequest<PromoCode>('/promos', {
      method: 'POST',
      body: JSON.stringify(promo),
    })
      .then((saved) => {
        setPromoCodes((prev) => {
          const next = prev.map((p) => (p.id === promo.id ? saved : p));
          writeStorage(KEYS.PROMOS, next);
          return next;
        });
      })
      .catch(() => {});
  };

  const updatePromoCode = (id: string, promo: PromoCode) => {
    setPromoCodes((prev) => {
      const next = prev.map((p) => (p.id === id ? promo : p));
      writeStorage(KEYS.PROMOS, next);
      return next;
    });
    apiRequest(`/promos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(promo),
    }).catch(() => {});
  };

  const deletePromoCode = (id: string) => {
    setPromoCodes((prev) => {
      const next = prev.filter((p) => p.id !== id);
      writeStorage(KEYS.PROMOS, next);
      return next;
    });
    apiRequest(`/promos/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  const incrementPromoUsage = (code: string) => {
    setPromoCodes((prev) => {
      const next = prev.map((p) =>
        p.code.toUpperCase() === code.toUpperCase()
          ? { ...p, usageCount: p.usageCount + 1 }
          : p
      );
      writeStorage(KEYS.PROMOS, next);
      return next;
    });
  };

  const updateSettings = (next: StoreSettings) => {
    setSettings(next);
    writeStorage(KEYS.SETTINGS, next);
    apiRequest('/settings', {
      method: 'PUT',
      body: JSON.stringify(next),
    }).catch(() => {});
  };

  const resetAllStoreData = () => {
    Object.values(KEYS).forEach((k) => {
      try {
        window.localStorage.removeItem(k);
      } catch {
        // ignore
      }
    });
    setPerfumes(initialPerfumes);
    setCollections(defaultCollections);
    setOrders(defaultOrders);
    setCustomers(defaultCustomers);
    setTickets(defaultTickets);
    setArticles(defaultArticles);
    setPromoCodes(defaultPromos);
    setSettings(defaultSettings);
    clearChatMessages();
    apiRequest('/admin/reset', { method: 'POST' }).catch(() => {});
  };

  return (
    <StoreDataContext.Provider
      value={{
        perfumes,
        collections,
        orders,
        customers,
        tickets,
        chatMessages,
        articles,
        promoCodes,
        settings,
        addPerfume,
        updatePerfume,
        deletePerfume,
        toggleFeaturedPerfume,
        addCollection,
        updateCollection,
        deleteCollection,
        addOrder,
        updateOrder,
        updateOrderStatus,
        deleteOrder,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addTicket,
        replyToTicket,
        updateTicketStatus,
        deleteTicket,
        appendChatMessage,
        clearChatMessages,
        addArticle,
        updateArticle,
        deleteArticle,
        addPromoCode,
        updatePromoCode,
        deletePromoCode,
        incrementPromoUsage,
        updateSettings,
        resetAllStoreData,
      }}
    >
      {children}
    </StoreDataContext.Provider>
  );
}

export function useStoreData() {
  const ctx = useContext(StoreDataContext);
  if (!ctx) {
    throw new Error('useStoreData must be used within a StoreDataProvider');
  }
  return ctx;
}
