import mongoose, { Schema } from 'mongoose';

export interface IPerfume {
  slug: string;
  name: string;
  brand: string;
  keyNote: string;
  concentration: 'Eau de Parfum' | 'Eau de Toilette' | 'Parfum' | 'Extrait de Parfum';
  family: 'Woody' | 'Floral' | 'Oud' | 'Citrus' | 'Fresh' | 'Oriental';
  gender: 'Women' | 'Men' | 'Unisex';
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  intensity: number;
  longevity: string;
  variants: {
    sizeMl: number;
    price: number;
    inStock: boolean;
  }[];
  images: string[];
  featured: boolean;
  isNewArrival: boolean;
}

const perfumeSchema = new Schema<IPerfume>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: 'VELORIS' },
    keyNote: { type: String, required: true },
    concentration: {
      type: String,
      enum: ['Eau de Parfum', 'Eau de Toilette', 'Parfum', 'Extrait de Parfum'],
      default: 'Eau de Parfum',
    },
    family: {
      type: String,
      enum: ['Woody', 'Floral', 'Oud', 'Citrus', 'Fresh', 'Oriental'],
      default: 'Oud',
    },
    gender: {
      type: String,
      enum: ['Women', 'Men', 'Unisex'],
      default: 'Unisex',
    },
    description: { type: String, required: true },
    notes: {
      top: { type: [String], default: [] },
      heart: { type: [String], default: [] },
      base: { type: [String], default: [] },
    },
    intensity: { type: Number, default: 80 },
    longevity: { type: String, default: '10+ hrs' },
    variants: [
      {
        sizeMl: { type: Number, required: true },
        price: { type: Number, required: true },
        inStock: { type: Boolean, default: true },
      },
    ],
    images: { type: [String], default: ['/images/oud-nocturne.jpg'] },
    featured: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const PerfumeModel = mongoose.model<IPerfume>('Perfume', perfumeSchema);
