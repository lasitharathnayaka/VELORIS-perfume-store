import { Router } from 'express';
import { JournalArticleModel } from '../models/JournalArticle.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

function serialize(doc: ReturnType<typeof JournalArticleModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: String(obj._id),
    category: obj.category,
    title: obj.title,
    excerpt: obj.excerpt,
    readTime: obj.readTime,
    date: obj.date,
    image: obj.image,
    featured: obj.featured,
    recommendedSlug: obj.recommendedSlug,
    recommendedName: obj.recommendedName,
    paragraphs: obj.paragraphs,
  };
}

router.get('/', async (_req, res) => {
  const docs = await JournalArticleModel.find().sort({ createdAt: -1 });
  res.json(docs.map(serialize));
});

router.post('/', requireAdmin, async (req, res) => {
  const created = await JournalArticleModel.create(req.body);
  res.status(201).json(serialize(created));
});

router.put('/:id', requireAdmin, async (req, res) => {
  const updated = await JournalArticleModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  if (!updated) {
    res.status(404).json({ error: 'Article not found.' });
    return;
  }
  res.json(serialize(updated));
});

router.delete('/:id', requireAdmin, async (req, res) => {
  await JournalArticleModel.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

export default router;
