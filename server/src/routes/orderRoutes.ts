import { Router } from 'express';
import { OrderModel } from '../models/Order.js';
import { PromoCodeModel } from '../models/PromoCode.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = Router();

function serialize(doc: ReturnType<typeof OrderModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: obj.orderNumber,
    _id: String(obj._id),
    customerName: obj.customerName,
    customerEmail: obj.customerEmail,
    customerPhone: obj.customerPhone,
    date: obj.date,
    status: obj.status,
    subtotal: obj.subtotal,
    discountAmount: obj.discountAmount,
    promoCode: obj.promoCode,
    deliveryFee: obj.deliveryFee,
    total: obj.total,
    address: obj.address,
    notes: obj.notes,
    items: obj.items,
  };
}

// GET /api/orders
router.get('/', async (_req, res) => {
  const docs = await OrderModel.find().sort({ createdAt: -1 });
  res.json(docs.map(serialize));
});

// POST /api/orders (Authenticated Customer Checkout or Admin Walk-in)
router.post('/', requireAuth, async (req, res) => {
  try {
    const body = req.body;
    const orderNumber =
      body.id || `VL-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (body.promoCode) {
      await PromoCodeModel.findOneAndUpdate(
        { code: String(body.promoCode).toUpperCase() },
        { $inc: { usageCount: 1 } }
      );
    }

    const created = await OrderModel.create({
      ...body,
      orderNumber,
    });
    res.status(201).json(serialize(created));
  } catch (err) {
    console.error('[CREATE ORDER]', err);
    res.status(400).json({ error: 'Failed to create order.' });
  }
});

// PUT /api/orders/:orderNumber (Admin)
router.put('/:orderNumber', requireAdmin, async (req, res) => {
  const updated = await OrderModel.findOneAndUpdate(
    { orderNumber: req.params.orderNumber },
    req.body,
    { new: true }
  );
  if (!updated) {
    res.status(404).json({ error: 'Order not found.' });
    return;
  }
  res.json(serialize(updated));
});

// PATCH /api/orders/:orderNumber/status (Admin)
router.patch('/:orderNumber/status', requireAdmin, async (req, res) => {
  const updated = await OrderModel.findOneAndUpdate(
    { orderNumber: req.params.orderNumber },
    { status: req.body.status },
    { new: true }
  );
  if (!updated) {
    res.status(404).json({ error: 'Order not found.' });
    return;
  }
  res.json(serialize(updated));
});

// DELETE /api/orders/:orderNumber (Admin)
router.delete('/:orderNumber', requireAdmin, async (req, res) => {
  await OrderModel.findOneAndDelete({ orderNumber: req.params.orderNumber });
  res.json({ deleted: true });
});

export default router;
