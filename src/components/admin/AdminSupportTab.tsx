import { useState, type FormEvent } from 'react';
import {
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  Trash2,
} from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import type { TicketStatus } from '@/types/admin';

export default function AdminSupportTab() {
  const {
    tickets,
    chatMessages,
    replyToTicket,
    updateTicketStatus,
    deleteTicket,
    appendChatMessage,
    clearChatMessages,
  } = useStoreData();

  const [mode, setMode] = useState<'tickets' | 'chat'>('tickets');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [chatReply, setChatReply] = useState('');

  const handleSendTicketReply = (ticketId: string) => {
    const text = (replyDrafts[ticketId] ?? '').trim();
    if (!text) return;
    replyToTicket(ticketId, text);
    setReplyDrafts((prev) => ({ ...prev, [ticketId]: '' }));
  };

  const handleSendChatReply = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = chatReply.trim();
    if (!trimmed) return;
    appendChatMessage({
      id: `admin-live-${Date.now()}`,
      sender: 'admin',
      text: trimmed,
      time: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setChatReply('');
  };

  return (
    <div className="space-y-6">
      {/* Sub-mode Toggle */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('tickets')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase border cursor-pointer ${
            mode === 'tickets'
              ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B]'
              : 'bg-[#141417] border-white/[0.14] text-[#C9C3B9]'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Support Tickets ({tickets.length})
        </button>

        <button
          type="button"
          onClick={() => setMode('chat')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase border cursor-pointer ${
            mode === 'chat'
              ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B]'
              : 'bg-[#141417] border-white/[0.14] text-[#C9C3B9]'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Live Chat Console ({chatMessages.length})
        </button>
      </div>

      {/* SUPPORT TICKETS INBOX */}
      {mode === 'tickets' && (
        <div className="space-y-4">
          {tickets.length === 0 ? (
            <div className="rounded-xl bg-[#141417] border border-white/[0.12] p-12 text-center text-[#A39C92]">
              No customer enquiries in your inbox.
            </div>
          ) : (
            tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="rounded-xl bg-[#141417] border border-white/[0.12] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
                        {ticket.id}
                      </span>
                      <span className="text-white/20">·</span>
                      <span className="font-serif text-[20px] text-[#FAF7F2]">
                        {ticket.name}
                      </span>
                      {ticket.orderNumber && (
                        <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[11px] text-[#C9C3B9]">
                          Order: {ticket.orderNumber}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#A39C92]">
                      {ticket.email}
                      {ticket.phone ? ` · ${ticket.phone}` : ''} · Sent{' '}
                      {ticket.createdAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={ticket.status}
                      onChange={(e) =>
                        updateTicketStatus(
                          ticket.id,
                          e.target.value as TicketStatus
                        )
                      }
                      aria-label={`Status for ${ticket.id}`}
                      className="rounded-full bg-[#1C1C22] border border-white/[0.15] px-3.5 py-1 text-[11px] font-semibold text-[#EAE5DC] outline-none cursor-pointer"
                    >
                      <option value="Sent to Admin">Sent to Admin</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Replied">Replied</option>
                      <option value="Resolved">Resolved</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => deleteTicket(ticket.id)}
                      title="Delete Ticket"
                      className="p-2 rounded-lg text-[#A39C92] hover:bg-red-500/15 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A39C92]">
                    Topic: {ticket.topic}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#FAF7F2]">
                    {ticket.message}
                  </p>
                </div>

                {ticket.adminReply && (
                  <div className="mt-4 rounded-lg bg-[#1D1812] border border-[#E8C57B]/40 p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8C57B]">
                      Your Reply {ticket.repliedAt ? `· ${ticket.repliedAt}` : ''}
                    </p>
                    <p className="mt-1 text-[13px] text-[#EAE5DC]">
                      {ticket.adminReply}
                    </p>
                  </div>
                )}

                {/* Direct Admin Reply Box */}
                <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={replyDrafts[ticket.id] ?? ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({
                        ...prev,
                        [ticket.id]: e.target.value,
                      }))
                    }
                    placeholder={
                      ticket.adminReply
                        ? 'Update your reply to customer...'
                        : 'Write an official VELORIS reply (visible in customer account & support page)...'
                    }
                    className="flex-1 rounded-lg bg-[#1B1B20] border border-white/[0.14] focus:border-[#E8C57B] px-4 py-2.5 text-[13px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSendTicketReply(ticket.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8C57B] hover:bg-[#F3D797] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D0C0B] cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Reply
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* LIVE CHAT ADMIN CONSOLE */}
      {mode === 'chat' && (
        <div className="rounded-xl bg-[#141417] border border-white/[0.12] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.1] bg-[#18181C] px-6 py-4">
            <div>
              <p className="font-serif text-[21px] text-[#FAF7F2]">
                Live Website Chat Stream
              </p>
              <p className="text-[12px] text-[#A39C92]">
                Messages sent here appear immediately inside the customer&apos;s
                floating Live Chat widget.
              </p>
            </div>

            <button
              type="button"
              onClick={clearChatMessages}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] hover:border-red-400/50 hover:text-red-300 px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#C9C3B9] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Thread
            </button>
          </div>

          <div className="max-h-[380px] overflow-y-auto p-6 space-y-3.5">
            {chatMessages.map((msg) => {
              const isAdmin = msg.sender === 'admin';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isAdmin ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[13px] ${
                      isAdmin
                        ? 'bg-[#E8C57B] text-[#0D0C0B] font-medium'
                        : 'bg-[#1F1F25] border border-white/[0.12] text-[#FAF7F2]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 text-[10px] text-[#8E877D]">
                    {isAdmin ? 'Admin (You)' : 'Website Visitor'} · {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSendChatReply}
            className="flex gap-3 border-t border-white/[0.1] bg-[#101013] p-4"
          >
            <input
              type="text"
              value={chatReply}
              onChange={(e) => setChatReply(e.target.value)}
              placeholder="Reply live as VELORIS Colombo Admin..."
              className="flex-1 rounded-full bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-5 py-2.5 text-[13px] text-[#FAF7F2] outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D0C0B] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Send Live
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
