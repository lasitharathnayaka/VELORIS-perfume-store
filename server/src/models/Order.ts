import mongoose, { Schema } from 'mongoose';

export interface IOrder {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  date: string;
  status: 'Processing' | 'Dispatched' | 'Delivered' | 'Cancelled';
  subtotal: number;
  discountAmount: number;
  promoCode?: string;
  deliveryFee: number;
  total: number;
  address: string;
  notes?: string;
  items: {
    slug: string;
    name: string;
    image: string;
    sizeMl: number;
    unitPrice: number;
    quantity: number;
  }[];
}

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, default: '' },
    date: { type: String, required: true },
    status: {
      type: String,
      enum: ['Processing', 'Dispatched', 'Delivered', 'Cancelled'],
      default: 'Processing',
    },
    subtotal: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    promoCode: { type: String },
    deliveryFee: { type: Number, default: 0 },
    total: { type: Number, required: true },
    address: { type: String, required: true },
    notes: { type: String, default: '' },
    items: [
      {
        slug: { type: String, required: true },
        name: { type: String, required: true },
        image: { type: String, required: true },
        sizeMl: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
        quantity: { type: Number, required: true },
      },
    ],
  },
  { timestamps: true }
);

export const OrderModel = mongoose.model<IOrder>('Order', orderSchema);
