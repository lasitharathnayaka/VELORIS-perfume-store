import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { UserModel } from '../models/User.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

function serialize(doc: ReturnType<typeof UserModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: String(obj._id),
    name: obj.name,
    email: obj.email,
    phone: obj.phone,
    city: obj.city,
    address: obj.address || [obj.street, obj.city].filter(Boolean).join(', '),
    tier: obj.tier,
    totalOrders: obj.totalOrders,
    totalSpent: obj.totalSpent,
    joinedDate: obj.joinedDate,
    notes: obj.notes,
  };
}

// GET /api/customers (Admin)
router.get('/', requireAdmin, async (_req, res) => {
  const docs = await UserModel.find({ role: 'customer' }).sort({
    createdAt: -1,
  });
  res.json(docs.map(serialize));
});

// POST /api/customers (Admin)
router.post('/', requireAdmin, async (req, res) => {
  try {
    const body = req.body;
    const passwordHash = await bcrypt.hash('veloris_client_2026', 10);
    const created = await UserModel.create({
      ...body,
      email: String(body.email).toLowerCase().trim(),
      passwordHash,
      role: 'customer',
    });
    res.status(201).json(serialize(created));
  } catch {
    res.status(400).json({ error: 'Failed to create customer record.' });
  }
});

// PUT /api/customers/:id (Admin)
router.put('/:id', requireAdmin, async (req, res) => {
  const updated = await UserModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updated) {
    res.status(404).json({ error: 'Customer not found.' });
    return;
  }
  res.json(serialize(updated));
});

// DELETE /api/customers/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res) => {
  await UserModel.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

export default router;
