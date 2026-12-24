import { Router } from 'express';
import { SupportTicketModel } from '../models/SupportTicket.js';
import { ChatMessageModel } from '../models/ChatMessage.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

function serializeTicket(doc: ReturnType<typeof SupportTicketModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: obj.ticketNumber,
    name: obj.name,
    email: obj.email,
    phone: obj.phone,
    topic: obj.topic,
    orderNumber: obj.orderNumber,
    message: obj.message,
    createdAt: obj.createdAtLabel,
    status: obj.status,
    adminReply: obj.adminReply,
    repliedAt: obj.repliedAt,
  };
}

function serializeChat(doc: ReturnType<typeof ChatMessageModel.hydrate>) {
  const obj = doc.toObject();
  return {
    id: String(obj._id),
    sender: obj.sender,
    text: obj.text,
    time: obj.time,
  };
}

// --- SUPPORT TICKETS ---
router.get('/tickets', async (_req, res) => {
  const docs = await SupportTicketModel.find().sort({ createdAt: -1 });
  res.json(docs.map(serializeTicket));
});

router.post('/tickets', async (req, res) => {
  const body = req.body;
  const ticketNumber =
    body.id || `SUP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const created = await SupportTicketModel.create({
    ticketNumber,
    name: body.name,
    email: body.email,
    phone: body.phone || '',
    topic: body.topic || 'General',
    orderNumber: body.orderNumber,
    message: body.message,
    createdAtLabel:
      body.createdAt ||
      new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
    status: 'Sent to Admin',
  });
  res.status(201).json(serializeTicket(created));
});

router.patch('/tickets/:ticketNumber/reply', requireAdmin, async (req, res) => {
  const repliedAt = new Date().toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
  const updated = await SupportTicketModel.findOneAndUpdate(
    { ticketNumber: req.params.ticketNumber },
    {
      adminReply: req.body.adminReply,
      repliedAt,
      status: 'Replied',
    },
    { new: true }
  );
  if (!updated) {
    res.status(404).json({ error: 'Ticket not found.' });
    return;
  }
  res.json(serializeTicket(updated));
});

router.patch(
  '/tickets/:ticketNumber/status',
  requireAdmin,
  async (req, res) => {
    const updated = await SupportTicketModel.findOneAndUpdate(
      { ticketNumber: req.params.ticketNumber },
      { status: req.body.status },
      { new: true }
    );
    if (!updated) {
      res.status(404).json({ error: 'Ticket not found.' });
      return;
    }
    res.json(serializeTicket(updated));
  }
);

router.delete('/tickets/:ticketNumber', requireAdmin, async (req, res) => {
  await SupportTicketModel.findOneAndDelete({
    ticketNumber: req.params.ticketNumber,
  });
  res.json({ deleted: true });
});

// --- LIVE CHAT MESSAGES ---
router.get('/chat', async (_req, res) => {
  const docs = await ChatMessageModel.find().sort({ createdAt: 1 });
  res.json(docs.map(serializeChat));
});

router.post('/chat', async (req, res) => {
  const created = await ChatMessageModel.create({
    sender: req.body.sender === 'admin' ? 'admin' : 'customer',
    text: req.body.text,
    time:
      req.body.time ||
      new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
  });
  const serialized = serializeChat(created);
  const io = req.app.get('io');
  io?.emit('chat:message', serialized);
  res.status(201).json(serialized);
});

router.delete('/chat', requireAdmin, async (req, res) => {
  await ChatMessageModel.deleteMany({});
  const welcome = await ChatMessageModel.create({
    sender: 'admin',
    text: 'Welcome to VELORIS Colombo! How can our team help you choose or track a perfume today?',
    time: new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  });
  const serialized = serializeChat(welcome);
  const io = req.app.get('io');
  io?.emit('chat:reset', [serialized]);
  res.json([serialized]);
});

export default router;
