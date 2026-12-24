import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const maisonLinks = [
  { label: 'Collections', to: '/collections' },
  { label: 'Shop All Perfumes', to: '/shop' },
  { label: 'Journal', to: '/journal' },
  { label: 'Our Studio', to: '/atelier' },
];

const conciergeLinks = [
  { label: 'Login / Sign Up', to: '/login' },
  { label: 'My Account', to: '/account' },
  { label: 'Customer Support', to: '/support' },
  { label: 'Admin Portal', to: '/admin' },
  { label: 'Privacy Policy', to: '/privacy' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#09090B]/88 backdrop-blur-xl text-[#FAF7F2]">
      {/* Delicate Champagne Top Hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E8C57B]/40 to-transparent" />

      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 pt-16 pb-12">
        {/* 4-Column Luxury Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] gap-12 pb-14 border-b border-white/[0.1]">
          {/* Column 1: Maison Identity */}
          <div>
            <Link to="/" className="inline-block">
              <span className="font-serif text-[26px] font-medium tracking-[0.28em] uppercase text-[#FAF7F2]">
                VELORIS
              </span>
              <span className="block mt-1 text-[9px] font-medium tracking-[0.34em] uppercase text-[#E8C57B]">
                Luxury Perfumery · Colombo, Sri Lanka
              </span>
            </Link>

            <p className="mt-5 text-[13px] leading-relaxed text-[#B5AEA4] max-w-[300px]">
              Small-batch perfumes crafted in Colombo using fine Ceylon spices
              and botanicals for lasting depth and everyday elegance.
            </p>

            <div className="mt-6 text-[12px] text-[#9A9389] space-y-1">
              <p className="text-[#D4CEC4]">42 Ward Place, Colombo 07, Sri Lanka</p>
              <p>Mon – Sat · 10:00 – 19:00</p>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {maisonLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-[#C9C3B9] hover:text-[#FAF7F2] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
              Customer Care
            </h3>
            <ul className="mt-5 space-y-3">
              {conciergeLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-[#C9C3B9] hover:text-[#FAF7F2] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
              Stay Updated
            </h3>
            <p className="mt-5 text-[13px] leading-relaxed text-[#B5AEA4]">
              Get early access to new Colombo releases, limited-edition scents,
              and seasonal offers.
            </p>

            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E8C57B]/50 bg-[#E8C57B]/10 px-4 py-2.5 text-[12px] text-[#E8C57B]">
                <Check className="w-4 h-4" strokeWidth={2} />
                Welcome to the VELORIS Private List
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 rounded-full bg-[#161619] border border-white/[0.16] focus:border-[#E8C57B] px-4 py-2.5 text-[13px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Join Private List"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A0A0B] transition-colors cursor-pointer shrink-0"
                >
                  Join
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Meta Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.16em] uppercase text-[#9A9389]">
          <p>© 2026 VELORIS · Colombo, Sri Lanka · All Rights Reserved</p>

          <div className="flex items-center gap-6">
            <span className="text-[#C9C3B9]">EN (UK)</span>
            <span className="text-white/20">|</span>
            <span className="text-[#C9C3B9]">LKR Rs.</span>
            <span className="text-white/20">|</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E8C57B] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
