import mongoose, { Schema } from 'mongoose';

export interface IChatMessage {
  sender: 'admin' | 'customer';
  text: string;
  time: string;
}

const chatMessageSchema = new Schema<IChatMessage>(
  {
    sender: { type: String, enum: ['admin', 'customer'], required: true },
    text: { type: String, required: true },
    time: { type: String, required: true },
  },
  { timestamps: true }
);

export const ChatMessageModel = mongoose.model<IChatMessage>(
  'ChatMessage',
  chatMessageSchema
);
