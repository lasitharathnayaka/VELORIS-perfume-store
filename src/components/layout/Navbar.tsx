import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

const navLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Journal', to: '/journal' },
  { label: 'Quiz', to: '/quiz' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, openDrawer } = useCart();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#090909]/85 backdrop-blur-md border-b border-white/[0.05]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 h-16 grid grid-cols-3 items-center">
        {/* Left Navigation */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden text-[#a39e96] hover:text-[#f4f1ea] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `text-[10px] font-normal tracking-[0.2em] uppercase transition-colors duration-200 ${
                    isActive
                      ? 'text-[#e2be7d]'
                      : 'text-[#a39e96] hover:text-[#f4f1ea]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Center Brand Wordmark */}
        <div className="flex justify-center">
          <Link
            to="/"
            className="font-serif text-[16px] sm:text-[18px] font-medium tracking-[0.25em] uppercase text-[#f4f1ea] whitespace-nowrap"
          >
            VELORIS
          </Link>
        </div>

        {/* Right Icons */}
        <div className="flex items-center justify-end gap-5">
          <Link
            to="/collections"
            aria-label="Search fragrances"
            className="text-[#d6d1c9] hover:text-[#e2be7d] transition-colors duration-200"
          >
            <Search className="w-[15px] h-[15px]" strokeWidth={1.6} />
          </Link>
          <Link
            to="/account"
            aria-label="Account"
            className="text-[#d6d1c9] hover:text-[#e2be7d] transition-colors duration-200"
          >
            <User className="w-[15px] h-[15px]" strokeWidth={1.6} />
          </Link>
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Shopping Bag"
            className="relative text-[#d6d1c9] hover:text-[#e2be7d] transition-colors duration-200 cursor-pointer"
          >
            <ShoppingBag className="w-[15px] h-[15px]" strokeWidth={1.6} />
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#e2be7d] px-1 text-[8px] font-semibold text-[#090909]">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0b0b0b] px-6 py-5">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-[11px] tracking-[0.22em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#e2be7d]'
                      : 'text-[#b8b3aa] hover:text-[#f4f1ea]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
