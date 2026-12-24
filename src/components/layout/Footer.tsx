import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';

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
  const { settings } = useStoreData();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const studioAddress =
    settings.studioAddress || '42 Ward Place, Colombo 07, Sri Lanka';
  const encodedAddress = encodeURIComponent(studioAddress);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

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
              <p className="text-[#D4CEC4]">{studioAddress}</p>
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

        {/* Live Store Location Map */}
        <div className="py-10 border-b border-white/[0.1]">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.5fr] gap-6 items-center rounded-2xl bg-[#111114]/90 border border-white/[0.12] p-5 sm:p-6">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.8} />
                Visit Our Colombo Boutique
              </p>
              <h3 className="font-serif text-[26px] font-light text-[#FAF7F2] leading-snug">
                Experience VELORIS in Person
              </h3>
              <p className="text-[13px] leading-relaxed text-[#B5AEA4]">
                Visit our flagship studio for private scent consultations,
                complimentary 2ml samples, and bespoke gift wrapping.
              </p>

              <div className="pt-1 space-y-1.5 text-[12.5px] text-[#D4CEC4]">
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E8C57B] shrink-0" />
                  <span>{studioAddress}</span>
                </p>
                <p className="flex items-center gap-2 text-[#B5AEA4]">
                  <Phone className="w-3.5 h-3.5 text-[#E8C57B] shrink-0" />
                  <span>{settings.supportPhone || '+94 11 268 4500'}</span>
                </p>
              </div>

              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E8C57B]/50 bg-[#1B1712] hover:bg-[#E8C57B] hover:text-[#0D0C0B] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#E8C57B] transition-colors"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative h-[240px] sm:h-[265px] w-full overflow-hidden rounded-xl border border-[#E8C57B]/30 bg-[#0B0B0D] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
              <iframe
                title="VELORIS Colombo Boutique Location"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 brightness-[0.95] contrast-[1.04]"
              />
              <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#0D0C0B]/90 backdrop-blur-md border border-[#E8C57B]/45 px-3 py-1 flex items-center gap-1.5 shadow-md">
                <span className="h-2 w-2 rounded-full bg-[#E8C57B]" />
                <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#FAF7F2]">
                  VELORIS Studio
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Meta Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.16em] uppercase text-[#9A9389]">
          <div className="text-center sm:text-left space-y-1">
            <p>© 2026 VELORIS · Colombo, Sri Lanka · All Rights Reserved</p>
            <p className="normal-case tracking-[0.04em] text-[12px] text-[#B5AEA4]">
              Designed and developed by Lasitha Rathnayake
            </p>
          </div>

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
