import { Router } from 'express';
import { PerfumeModel } from '../models/Perfume.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

function serializePerfume(doc: ReturnType<typeof PerfumeModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: String(obj._id),
    slug: obj.slug,
    name: obj.name,
    brand: obj.brand,
    keyNote: obj.keyNote,
    concentration: obj.concentration,
    family: obj.family,
    gender: obj.gender,
    description: obj.description,
    notes: obj.notes,
    intensity: obj.intensity,
    longevity: obj.longevity,
    variants: obj.variants,
    images: obj.images,
    featured: obj.featured,
    isNew: obj.isNewArrival,
  };
}

// GET /api/perfumes
router.get('/', async (_req, res) => {
  const docs = await PerfumeModel.find().sort({ createdAt: -1 });
  res.json(docs.map(serializePerfume));
});

// GET /api/perfumes/:slug
router.get('/:slug', async (req, res) => {
  const doc = await PerfumeModel.findOne({ slug: req.params.slug });
  if (!doc) {
    res.status(404).json({ error: 'Perfume not found.' });
    return;
  }
  res.json(serializePerfume(doc));
});

// POST /api/perfumes (Admin)
router.post('/', requireAdmin, async (req, res) => {
  try {
    const body = req.body;
    const created = await PerfumeModel.create({
      ...body,
      isNewArrival: Boolean(body.isNew),
    });
    res.status(201).json(serializePerfume(created));
  } catch (err) {
    console.error('[CREATE PERFUME]', err);
    res.status(400).json({ error: 'Failed to create perfume.' });
  }
});

// PUT /api/perfumes/:id (Admin)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const body = req.body;
    const updated = await PerfumeModel.findByIdAndUpdate(
      req.params.id,
      {
        ...body,
        isNewArrival: Boolean(body.isNew),
      },
      { new: true }
    );
    if (!updated) {
      res.status(404).json({ error: 'Perfume not found.' });
      return;
    }
    res.json(serializePerfume(updated));
  } catch {
    res.status(400).json({ error: 'Failed to update perfume.' });
  }
});

// PATCH /api/perfumes/:id/featured (Admin)
router.patch('/:id/featured', requireAdmin, async (req, res) => {
  const doc = await PerfumeModel.findById(req.params.id);
  if (!doc) {
    res.status(404).json({ error: 'Perfume not found.' });
    return;
  }
  doc.featured = !doc.featured;
  await doc.save();
  res.json(serializePerfume(doc));
});

// DELETE /api/perfumes/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res) => {
  await PerfumeModel.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

export default router;
