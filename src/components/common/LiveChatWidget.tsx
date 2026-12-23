import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CHAT_STORAGE_KEY = 'veloris_live_chat_messages';

interface ChatMessage {
  id: string;
  sender: 'admin' | 'customer';
  text: string;
  time: string;
}

const quickPrompts = [
  'Recommend a perfume',
  'Delivery across Sri Lanka',
  'Free 2ml sample info',
  'Speak to Admin',
];

function getTimeLabel(): string {
  return new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getAutomatedAdminReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('delivery') || q.includes('ship') || q.includes('colombo')) {
    return 'We offer free standard island-wide delivery across Sri Lanka (2–3 working days). Same-day delivery within Colombo and next-day express delivery are available at checkout for Rs. 1,200.';
  }

  if (q.includes('sample') || q.includes('test') || q.includes('2ml')) {
    return 'Every order includes a free 2ml sample vial so you can try the perfume on your skin before opening the sealed main bottle.';
  }

  if (
    q.includes('recommend') ||
    q.includes('wedding') ||
    q.includes('office') ||
    q.includes('scent') ||
    q.includes('perfume')
  ) {
    return 'For daytime & office wear in warm weather, we recommend White Neroli (Rs. 12,500 / 50ml) or Silver Iris. For evenings & weddings, Midnight Oud (Rs. 15,500 / 50ml) and Velvet Rose are our longest-lasting favourites!';
  }

  if (q.includes('price') || q.includes('cost') || q.includes('size')) {
    return 'Our Eau de Parfum bottles come in 30ml (from Rs. 7,500), 50ml (from Rs. 12,500), and 100ml (from Rs. 17,900).';
  }

  return "Thanks for your message! I've forwarded this directly to our Colombo studio admin — a team member will reply right here (or via WhatsApp at +94 11 268 4500) shortly.";
}

const initialWelcome: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'admin',
    text: 'Welcome to VELORIS Colombo! How can our team help you choose or track a perfume today?',
    time: getTimeLabel(),
  },
];

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialWelcome);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (parsed.length > 0) setMessages(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setUnreadCount(0);
    };
    window.addEventListener('veloris:open-chat', handleOpenEvent);
    return () =>
      window.removeEventListener('veloris:open-chat', handleOpenEvent);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const persistMessages = (next: ChatMessage[]) => {
    setMessages(next);
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const sendCustomerMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const customerMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'customer',
      text: trimmed,
      time: getTimeLabel(),
    };

    const withCustomer = [...messages, customerMsg];
    persistMessages(withCustomer);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const adminMsg: ChatMessage = {
        id: `reply-${Date.now()}`,
        sender: 'admin',
        text: getAutomatedAdminReply(trimmed),
        time: getTimeLabel(),
      };
      setIsTyping(false);
      persistMessages([...withCustomer, adminMsg]);
      setIsOpen((currentlyOpen) => {
        if (!currentlyOpen) setUnreadCount((c) => c + 1);
        return currentlyOpen;
      });
    }, 900);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendCustomerMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="VELORIS Live Support Chat"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="mb-3.5 flex h-[470px] max-h-[75vh] w-[calc(100vw-2.5rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl bg-[#121215]/96 backdrop-blur-xl border border-white/[0.16] shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.12] bg-[#181614] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/45 text-[#E8C57B]">
                  <Sparkles className="w-4 h-4" strokeWidth={1.8} />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#181614]" />
                </div>
                <div>
                  <p className="font-serif text-[17px] font-medium text-[#FAF7F2] leading-tight">
                    VELORIS Live Support
                  </p>
                  <p className="text-[11px] text-emerald-400">
                    Admin Online · Colombo Studio
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close live chat"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#C9C3B9] hover:bg-white/[0.06] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {messages.map((msg) => {
                const isCustomer = msg.sender === 'customer';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isCustomer ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[84%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                        isCustomer
                          ? 'rounded-br-xs bg-[#E8C57B] text-[#0D0C0B] font-medium'
                          : 'rounded-bl-xs bg-[#1C1C21] border border-white/[0.1] text-[#FAF7F2]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 px-1 text-[10px] text-[#8E877D]">
                      {isCustomer ? 'You' : 'VELORIS Admin'} · {msg.time}
                    </span>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-xs bg-[#1C1C21] border border-white/[0.1] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E8C57B] [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E8C57B] [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E8C57B]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto px-4 pb-2.5 pt-1 no-scrollbar">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendCustomerMessage(prompt)}
                  className="shrink-0 rounded-full bg-[#1A1A1F] border border-white/[0.14] hover:border-[#E8C57B] hover:text-[#E8C57B] px-3 py-1 text-[11px] text-[#D4CEC4] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/[0.12] bg-[#0E0E11] px-3.5 py-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message to admin..."
                className="min-w-0 flex-1 rounded-full bg-[#1B1B1F] border border-white/[0.14] focus:border-[#E8C57B] px-4 py-2 text-[13px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send chat message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8C57B] hover:bg-[#F3D797] disabled:opacity-40 text-[#0D0C0B] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" strokeWidth={2.1} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setUnreadCount(0);
        }}
        aria-label="Toggle live support chat"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] active:scale-[0.97] px-5 py-3 text-[#0D0C0B] shadow-[0_10px_32px_rgba(232,197,123,0.34)] transition-all duration-200 cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
        </span>
        <MessageCircle className="w-4 h-4" strokeWidth={2} />
        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">
          {isOpen ? 'Close Chat' : 'Live Chat'}
        </span>

        {unreadCount > 0 && !isOpen && (
          <span className="absolute -top-1.5 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0A0A0B] border border-[#E8C57B] px-1 text-[10px] font-bold text-[#E8C57B]">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}
