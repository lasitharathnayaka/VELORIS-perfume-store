export type OrderStatus =
  | 'Processing'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled';

export interface AdminOrderItem {
  slug: string;
  name: string;
  image: string;
  sizeMl: number;
  unitPrice: number;
  quantity: number;
}

export interface AdminOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  date: string;
  status: OrderStatus;
  subtotal?: number;
  discountAmount?: number;
  promoCode?: string;
  deliveryFee?: number;
  total: number;
  address: string;
  notes?: string;
  items: AdminOrderItem[];
}

export interface AdminCollection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  shopFilter: string;
  fragranceSlugs: string[];
  notes: string[];
}

export interface AdminJournalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  featured?: boolean;
  recommendedSlug: string;
  recommendedName: string;
  paragraphs: string[];
}

export type TicketStatus =
  | 'Sent to Admin'
  | 'In Progress'
  | 'Replied'
  | 'Resolved';

export interface AdminSupportTicket {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  orderNumber?: string;
  message: string;
  createdAt: string;
  status: TicketStatus;
  adminReply?: string;
  repliedAt?: string;
}

export interface LiveChatMessage {
  id: string;
  sender: 'admin' | 'customer';
  text: string;
  time: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  tier: 'VIP' | 'Member';
  totalOrders: number;
  totalSpent: number;
  joinedDate: string;
  notes?: string;
}

export interface PromoCode {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  active: boolean;
  usageCount: number;
  description: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  announcementLeft: string;
  announcementRight: string;
  supportEmail: string;
  supportPhone: string;
  studioAddress: string;
  openingHours: string;
  expressDeliveryFee: number;
}
