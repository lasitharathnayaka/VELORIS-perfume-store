import mongoose, { Schema } from 'mongoose';

export interface IStoreSetting {
  key: string;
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

const storeSettingSchema = new Schema<IStoreSetting>(
  {
    key: { type: String, default: 'primary', unique: true },
    storeName: { type: String, default: 'VELORIS' },
    tagline: { type: String, default: 'Colombo · Sri Lanka' },
    announcementLeft: { type: String, default: 'Free 2ml Sample' },
    announcementRight: {
      type: String,
      default: 'Free Island-Wide Delivery Across Sri Lanka',
    },
    supportEmail: { type: String, default: 'support@veloris.lk' },
    supportPhone: { type: String, default: '+94 11 268 4500' },
    studioAddress: {
      type: String,
      default: '42 Ward Place, Colombo 07, Sri Lanka',
    },
    openingHours: { type: String, default: 'Mon – Sat · 10:00 – 19:00' },
    expressDeliveryFee: { type: Number, default: 1200 },
  },
  { timestamps: true }
);

export const StoreSettingModel = mongoose.model<IStoreSetting>(
  'StoreSetting',
  storeSettingSchema
);
