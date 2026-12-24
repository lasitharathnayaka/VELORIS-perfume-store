import { Router } from 'express';
import { PromoCodeModel } from '../models/PromoCode.js';
import { StoreSettingModel } from '../models/StoreSetting.js';
import { requireAdmin } from '../middleware/auth.js';
import { seedDatabase } from '../seed/seedData.js';

const router = Router();

function serializePromo(doc: ReturnType<typeof PromoCodeModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: String(obj._id),
    code: obj.code,
    type: obj.type,
    value: obj.value,
    minOrder: obj.minOrder,
    active: obj.active,
    usageCount: obj.usageCount,
    description: obj.description,
  };
}

// --- PROMO CODES ---
router.get('/promos', async (_req, res) => {
  const docs = await PromoCodeModel.find().sort({ createdAt: -1 });
  res.json(docs.map(serializePromo));
});

router.post('/promos', requireAdmin, async (req, res) => {
  const created = await PromoCodeModel.create({
    ...req.body,
    code: String(req.body.code).toUpperCase().trim(),
  });
  res.status(201).json(serializePromo(created));
});

router.put('/promos/:id', requireAdmin, async (req, res) => {
  const updated = await PromoCodeModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  if (!updated) {
    res.status(404).json({ error: 'Promo code not found.' });
    return;
  }
  res.json(serializePromo(updated));
});

router.delete('/promos/:id', requireAdmin, async (req, res) => {
  await PromoCodeModel.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

// --- STORE SETTINGS ---
router.get('/settings', async (_req, res) => {
  const doc = await StoreSettingModel.findOne({ key: 'primary' });
  res.json(doc ? doc.toObject() : null);
});

router.put('/settings', requireAdmin, async (req, res) => {
  const updated = await StoreSettingModel.findOneAndUpdate(
    { key: 'primary' },
    req.body,
    { new: true, upsert: true }
  );
  res.json(updated.toObject());
});

// --- ADMIN RESET DEMO DATA ---
router.post('/admin/reset', requireAdmin, async (_req, res) => {
  await seedDatabase(true);
  res.json({ reset: true });
});

export default router;
