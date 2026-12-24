import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  Send,
  X,
} from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import type { AdminSupportTicket } from '@/types/admin';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const faqs = [
  {
    q: 'How long does delivery take across Sri Lanka?',
    a: 'Standard island-wide delivery takes 2–3 working days and is completely free. Same-day delivery within Colombo and next-day express delivery island-wide are available for Rs. 1,200.',
  },
  {
    q: 'Can I test the perfume before opening the full bottle?',
    a: 'Yes — every order includes a free 2ml sample vial of your chosen perfume so you can try it on your skin before opening the sealed main bottle.',
  },
  {
    q: 'Which bottle size should I choose?',
    a: '30ml is ideal for travel or trying a new scent (~300 sprays), 50ml is our most popular everyday size (~500 sprays), and 100ml offers the best value for your signature perfume.',
  },
];

export default function SupportPage() {
  const { tickets, addTicket, settings } = useStoreData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Perfume Recommendation');
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] =
    useState<AdminSupportTicket | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const newTicket: AdminSupportTicket = {
      id: `SUP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      orderNumber: orderNumber.trim() || undefined,
      message: message.trim(),
      createdAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Sent to Admin',
    };

    addTicket(newTicket);
    setSubmittedTicket(newTicket);
    setMessage('');
    setOrderNumber('');
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B1E] border border-white/[0.16] focus:border-[#E8C57B] focus:ring-1 focus:ring-[#E8C57B]/35 px-4 py-3 text-[14px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none transition-colors';

  return (
    <section className="min-h-screen bg-transparent text-[#FAF7F2] pt-32 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#E8C57B]">
            VELORIS · Customer Support
          </p>
          <h1 className="mt-2 font-serif text-[38px] sm:text-[48px] font-light tracking-[0.01em] text-[#FAF7F2] leading-tight">
            Ask Our Team
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[#C9C3B9]">
            Have a question about a perfume, delivery, or gift order? Send a
            message directly to our Colombo admin team and we&apos;ll reply
            shortly.
          </p>
        </motion.div>

        {/* Main 2-Column Support Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.25fr_0.85fr] gap-10 items-start">
          {/* Left: Direct Question Form to Admin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
            className="rounded-xl bg-[#141416]/85 backdrop-blur-md border border-white/[0.14] p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <MessageSquare
                className="w-4 h-4 text-[#E8C57B]"
                strokeWidth={1.8}
              />
              <h2 className="font-serif text-[24px] font-light text-[#FAF7F2]">
                Send a Question to Admin
              </h2>
            </div>

            {submittedTicket && (
              <div className="mb-6 rounded-lg bg-[#1D1812] border border-[#E8C57B]/50 p-4 flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8C57B] text-[#0A0A0B]">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                </div>
                <div className="text-[13px] text-[#EAE5DC]">
                  <p className="font-semibold text-[#E8C57B]">
                    Message received · Reference {submittedTicket.id}
                  </p>
                  <p className="mt-1 text-[#C9C3B9]">
                    Thank you, {submittedTicket.name}. Our admin team has
                    received your question and will reply to{' '}
                    <span className="text-[#FAF7F2]">
                      {submittedTicket.email}
                    </span>{' '}
                    shortly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="support-name"
                  className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="support-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kasun Perera"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-phone"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="support-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="support-topic"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Topic
                  </label>
                  <select
                    id="support-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Perfume Recommendation">
                      Perfume Recommendation
                    </option>
                    <option value="Order & Delivery Enquiry">
                      Order &amp; Delivery Enquiry
                    </option>
                    <option value="Gift Boxing & Bulk Orders">
                      Gift Boxing &amp; Bulk Orders
                    </option>
                    <option value="Ingredients & Longevity">
                      Ingredients &amp; Longevity
                    </option>
                    <option value="Other Question">Other Question</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="support-order"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                  >
                    Order Number (Optional)
                  </label>
                  <input
                    id="support-order"
                    type="text"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="e.g. VL-2026-4821"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-2"
                >
                  Your Question *
                </label>
                <textarea
                  id="support-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question here — e.g. Which perfume lasts longest for an evening wedding in Colombo?"
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] active:scale-[0.98] px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-all duration-200 cursor-pointer shadow-[0_8px_28px_rgba(232,197,123,0.26)]"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={2} />
                  Send Message to Admin
                </button>
              </div>
            </form>

            {/* Recent Sent Enquiries */}
            {tickets.length > 0 && (
              <div className="mt-9 pt-7 border-t border-white/[0.12]">
                <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B] mb-4">
                  Your Recent Questions ({tickets.length})
                </h3>
                <div className="space-y-3">
                  {tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="rounded-lg bg-[#1A1A1E] border border-white/[0.1] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#FAF7F2]">
                          {ticket.id} · {ticket.topic}
                        </span>
                        <span className="rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E8C57B]">
                          {ticket.status}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] text-[#C9C3B9]">
                        {ticket.message}
                      </p>
                      {ticket.adminReply && (
                        <div className="mt-3 rounded-md bg-[#1D1812] border border-[#E8C57B]/35 p-3 text-[12.5px]">
                          <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B]">
                            VELORIS Admin Reply{' '}
                            {ticket.repliedAt ? `· ${ticket.repliedAt}` : ''}
                          </p>
                          <p className="mt-1 text-[#EAE5DC]">
                            {ticket.adminReply}
                          </p>
                        </div>
                      )}
                      <p className="mt-2 text-[11px] text-[#8E877D]">
                        Sent {ticket.createdAt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Direct Contact Details & FAQs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: LUXURY_EASE }}
            className="space-y-6"
          >
            {/* Instant Live Chat Card */}
            <div className="rounded-xl bg-[#181511]/90 backdrop-blur-md border border-[#E8C57B]/45 p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Admin Online Now
              </div>
              <h2 className="mt-2 font-serif text-[23px] font-light text-[#FAF7F2]">
                Instant Live Chat
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#C9C3B9]">
                Need a quick perfume recommendation or delivery update? Chat
                live with our Colombo support team right now.
              </p>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('veloris:open-chat'))
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" strokeWidth={2} />
                Start Live Chat
              </button>
            </div>

            {/* Contact Info Card */}
            <div className="rounded-xl bg-[#141416]/85 backdrop-blur-md border border-white/[0.14] p-6 sm:p-7">
              <h2 className="font-serif text-[22px] font-light text-[#FAF7F2]">
                Direct Contact
              </h2>
              <p className="mt-1.5 text-[13px] text-[#B5AEA4]">
                Prefer to reach our Colombo team directly?
              </p>

              <ul className="mt-6 space-y-4 text-[13px] text-[#D4CEC4]">
                <li className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#E8C57B] mt-0.5 shrink-0"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="font-medium text-[#FAF7F2]">
                      {settings.supportPhone}
                    </p>
                    <p className="text-[12px] text-[#A39C92]">
                      Phone &amp; WhatsApp Support
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#E8C57B] mt-0.5 shrink-0"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="font-medium text-[#FAF7F2]">
                      {settings.supportEmail}
                    </p>
                    <p className="text-[12px] text-[#A39C92]">
                      Usually replies within 2 hours
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#E8C57B] mt-0.5 shrink-0"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="font-medium text-[#FAF7F2]">
                      42 Ward Place, Colombo 07
                    </p>
                    <p className="text-[12px] text-[#A39C92]">Sri Lanka</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#E8C57B] mt-0.5 shrink-0"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="font-medium text-[#FAF7F2]">
                      Mon – Sat · 10:00 – 19:00
                    </p>
                    <p className="text-[12px] text-[#A39C92]">
                      Closed on Sundays &amp; Poya Days
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Quick FAQ Card */}
            <div className="rounded-xl bg-[#141416]/85 backdrop-blur-md border border-white/[0.14] p-6 sm:p-7">
              <h2 className="font-serif text-[22px] font-light text-[#FAF7F2] mb-4">
                Common Questions
              </h2>

              <div className="divide-y divide-white/[0.1]">
                {faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 text-left cursor-pointer group"
                      >
                        <span className="text-[13px] font-medium text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors">
                          {item.q}
                        </span>
                        {isOpen ? (
                          <X
                            className="w-3.5 h-3.5 text-[#A39C92] shrink-0"
                            strokeWidth={1.8}
                          />
                        ) : (
                          <Plus
                            className="w-3.5 h-3.5 text-[#A39C92] shrink-0"
                            strokeWidth={1.8}
                          />
                        )}
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-[13px] leading-relaxed text-[#C9C3B9]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
