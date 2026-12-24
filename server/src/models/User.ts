import mongoose, { Schema } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  passwordHash: string;
  phone: string;
  role: 'customer' | 'admin';
  tier: 'VIP' | 'Member';
  preferredFamily: string;
  street: string;
  city: string;
  postcode: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  joinedDate: string;
  notes?: string;
  googleId?: string;
  avatar?: string;
  savedPerfumes?: string[];
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    phone: { type: String, default: '+94 77 000 0000' },
    role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
    tier: { type: String, enum: ['VIP', 'Member'], default: 'Member' },
    preferredFamily: { type: String, default: 'Oud & Warm Woods' },
    street: { type: String, default: '' },
    city: { type: String, default: 'Colombo 07' },
    postcode: { type: String, default: '00700' },
    address: { type: String, default: '' },
    totalOrders: { type: Number, default: 0 },
    totalSpent: { type: Number, default: 0 },
    joinedDate: { type: String, default: 'Dec 2026' },
    notes: { type: String, default: '' },
    googleId: { type: String, default: '' },
    avatar: { type: String, default: '' },
    savedPerfumes: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>('User', userSchema);
