import { Router } from 'express';
import { CollectionModel } from '../models/Collection.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

function serialize(doc: ReturnType<typeof CollectionModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: String(obj._id),
    number: obj.number,
    title: obj.title,
    subtitle: obj.subtitle,
    description: obj.description,
    image: obj.image,
    shopFilter: obj.shopFilter,
    fragranceSlugs: obj.fragranceSlugs,
    notes: obj.notes,
  };
}

router.get('/', async (_req, res) => {
  const docs = await CollectionModel.find().sort({ createdAt: 1 });
  res.json(docs.map(serialize));
});

router.post('/', requireAdmin, async (req, res) => {
  const created = await CollectionModel.create(req.body);
  res.status(201).json(serialize(created));
});

router.put('/:id', requireAdmin, async (req, res) => {
  const updated = await CollectionModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  if (!updated) {
    res.status(404).json({ error: 'Collection not found.' });
    return;
  }
  res.json(serialize(updated));
});

router.delete('/:id', requireAdmin, async (req, res) => {
  await CollectionModel.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

export default router;
