import mongoose, { Schema } from 'mongoose';

export interface IJournalArticle {
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  featured: boolean;
  recommendedSlug: string;
  recommendedName: string;
  paragraphs: string[];
}

const journalArticleSchema = new Schema<IJournalArticle>(
  {
    category: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true },
    readTime: { type: String, default: '3 min read' },
    date: { type: String, default: 'December 2026' },
    image: { type: String, default: '/images/hero-bottle.jpg' },
    featured: { type: Boolean, default: false },
    recommendedSlug: { type: String, default: 'midnight-oud' },
    recommendedName: { type: String, default: 'Midnight Oud' },
    paragraphs: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const JournalArticleModel = mongoose.model<IJournalArticle>(
  'JournalArticle',
  journalArticleSchema
);
