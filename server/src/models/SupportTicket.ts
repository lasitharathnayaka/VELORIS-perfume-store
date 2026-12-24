import mongoose, { Schema } from 'mongoose';

export interface ISupportTicket {
  ticketNumber: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  orderNumber?: string;
  message: string;
  createdAtLabel: string;
  status: 'Sent to Admin' | 'In Progress' | 'Replied' | 'Resolved';
  adminReply?: string;
  repliedAt?: string;
}

const supportTicketSchema = new Schema<ISupportTicket>(
  {
    ticketNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    topic: { type: String, required: true },
    orderNumber: { type: String },
    message: { type: String, required: true },
    createdAtLabel: { type: String, required: true },
    status: {
      type: String,
      enum: ['Sent to Admin', 'In Progress', 'Replied', 'Resolved'],
      default: 'Sent to Admin',
    },
    adminReply: { type: String },
    repliedAt: { type: String },
  },
  { timestamps: true }
);

export const SupportTicketModel = mongoose.model<ISupportTicket>(
  'SupportTicket',
  supportTicketSchema
);
