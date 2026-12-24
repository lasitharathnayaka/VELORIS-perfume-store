import mongoose, { Schema } from 'mongoose';

export interface ICollection {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  shopFilter: string;
  fragranceSlugs: string[];
  notes: string[];
}

const collectionSchema = new Schema<ICollection>(
  {
    number: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '' },
    description: { type: String, required: true },
    image: { type: String, default: '/images/oud-nocturne.jpg' },
    shopFilter: { type: String, default: '/shop' },
    fragranceSlugs: { type: [String], default: [] },
    notes: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const CollectionModel = mongoose.model<ICollection>(
  'Collection',
  collectionSchema
);
