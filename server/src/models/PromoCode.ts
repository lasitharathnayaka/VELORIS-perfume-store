import mongoose, { Schema } from 'mongoose';

export interface IPromoCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  active: boolean;
  usageCount: number;
  description: string;
}

const promoCodeSchema = new Schema<IPromoCode>(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    type: { type: String, enum: ['percentage', 'fixed'], required: true },
    value: { type: Number, required: true },
    minOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
    usageCount: { type: Number, default: 0 },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

export const PromoCodeModel = mongoose.model<IPromoCode>(
  'PromoCode',
  promoCodeSchema
);
