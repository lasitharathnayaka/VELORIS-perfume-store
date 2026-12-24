import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/context/AuthContext';
import { useStoreData } from '@/context/StoreDataContext';

const navLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Journal', to: '/journal' },
  { label: 'Support', to: '/support' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { totalCount, openDrawer } = useCart();
  const { user, signOut } = useAuth();
  const { perfumes, settings, promoCodes } = useStoreData();
  const latestPromo = promoCodes.find((p) => p.active);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickResults = searchQuery.trim()
    ? perfumes.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.keyNote.toLowerCase().includes(q) ||
          p.family.toLowerCase().includes(q)
        );
      })
    : [];

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate('/collections');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Subtle Top Announcement Strip (collapses smoothly on scroll) */}
      <div
        className={`overflow-hidden bg-[#0E0D0C]/95 border-b border-white/[0.08] transition-all duration-300 ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-9 opacity-100'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 h-8 flex items-center justify-center gap-3 text-[10px] font-medium tracking-[0.22em] uppercase text-[#D4CEC4]">
          <span>{settings.announcementLeft}</span>
          <span className="text-[#E8C57B] text-[8px]">◆</span>
          <span className="hidden sm:inline">{settings.announcementRight}</span>
          <span className="sm:hidden">Free Island-Wide Delivery</span>
          {latestPromo && (
            <>
              <span className="hidden md:inline text-[#E8C57B] text-[8px]">◆</span>
              <Link
                to="/shop"
                className="hidden md:inline text-[#E8C57B] hover:text-[#F3D797] transition-colors"
              >
                Use Code {latestPromo.code} — {latestPromo.description}
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Main Frosted Glass Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#09090B]/92 backdrop-blur-xl border-white/[0.14] shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-[#09090B]/70 backdrop-blur-md border-white/[0.08]'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 h-[72px] grid grid-cols-3 items-center">
          {/* Left: Mobile Menu + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="md:hidden p-1.5 -ml-1.5 text-[#E5E0D8] hover:text-[#E8C57B] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              aria-label="VELORIS Home"
              className="group flex items-center py-1"
            >
              <img
                src="/images/veloris-logo.png"
                alt="VELORIS"
                className="h-[46px] sm:h-[52px] w-auto object-contain mix-blend-lighten transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
          </div>

          {/* Center Navigation Links */}
          <div className="flex justify-center">
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative py-1 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200 group ${
                      isActive
                        ? 'text-[#E8C57B]'
                        : 'text-[#D8D2C8] hover:text-[#FAF7F2]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#E8C57B] transition-transform duration-300 origin-left ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search fragrances"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                searchOpen
                  ? 'border-[#E8C57B] bg-[#E8C57B]/15 text-[#E8C57B]'
                  : 'border-transparent text-[#EAE5DC] hover:border-white/[0.16] hover:bg-white/[0.04] hover:text-[#E8C57B]'
              }`}
            >
              {searchOpen ? (
                <X className="w-[16px] h-[16px]" strokeWidth={1.7} />
              ) : (
                <Search className="w-[16px] h-[16px]" strokeWidth={1.7} />
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <NavLink
                  to={user.role === 'admin' ? '/admin' : '/account'}
                  aria-label={user.role === 'admin' ? 'Admin Dashboard' : 'Account'}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-full border px-3 py-1.5 transition-all duration-200 ${
                      isActive
                        ? 'border-[#E8C57B] bg-[#E8C57B]/15 text-[#E8C57B]'
                        : 'border-white/[0.16] bg-white/[0.04] text-[#FAF7F2] hover:border-[#E8C57B]/70 hover:text-[#E8C57B]'
                    }`
                  }
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-5 w-5 rounded-full object-cover border border-[#E8C57B]/50"
                    />
                  ) : (
                    <User className="w-[14px] h-[14px] text-[#E8C57B]" strokeWidth={1.8} />
                  )}
                  <span className="hidden lg:inline text-[10px] font-medium tracking-[0.16em] uppercase">
                    {user.role === 'admin' ? 'Admin' : user.name.split(' ')[0]}
                  </span>
                </NavLink>

                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    navigate('/');
                  }}
                  title="Sign Out"
                  aria-label="Sign Out"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.04] hover:border-[#E8C57B]/70 hover:text-[#E8C57B] px-3 py-2 text-[10px] font-medium tracking-[0.16em] uppercase text-[#D4CEC4] transition-all duration-200 cursor-pointer"
                >
                  <LogOut className="w-[13px] h-[13px]" strokeWidth={1.8} />
                  <span className="hidden xl:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] font-medium tracking-[0.18em] uppercase transition-all duration-200 ${
                    isActive
                      ? 'border-[#E8C57B] bg-[#E8C57B]/15 text-[#E8C57B]'
                      : 'border-white/[0.16] bg-white/[0.04] text-[#EAE5DC] hover:border-[#E8C57B]/70 hover:text-[#E8C57B]'
                  }`
                }
              >
                <User className="w-[14px] h-[14px]" strokeWidth={1.7} />
                <span className="hidden sm:inline">Login</span>
              </NavLink>
            )}

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Shopping Bag"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] hover:border-[#E8C57B]/70 hover:bg-[#E8C57B]/10 px-3.5 py-2 text-[#FAF7F2] transition-all duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-[15px] h-[15px] text-[#E8C57B]" strokeWidth={1.7} />
              <span className="hidden sm:inline text-[10px] font-medium tracking-[0.18em] uppercase">
                Bag
              </span>
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8C57B] px-1 text-[9px] font-bold text-[#0A0A0B]">
                {totalCount}
              </span>
            </button>
          </div>
        </div>

        {/* Slide-Down Quick Search Panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.1] bg-[#0D0D0F]/98 backdrop-blur-xl"
            >
              <div className="mx-auto max-w-[760px] px-6 py-5">
                <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                  <Search
                    className="pointer-events-none absolute left-4 w-4 h-4 text-[#A39C92]"
                    strokeWidth={1.7}
                  />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by perfume name, note, or scent family (e.g., Oud, Rose, Amber)..."
                    className="w-full rounded-full bg-[#18181B] border border-white/[0.16] focus:border-[#E8C57B] pl-11 pr-4 py-3 text-[13px] text-[#FAF7F2] placeholder:text-[#9A9389] outline-none"
                  />
                </form>

                {quickResults.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {quickResults.slice(0, 4).map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center gap-3 rounded-lg bg-[#141417] border border-white/[0.1] hover:border-[#E8C57B]/60 p-2.5 transition-colors"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-11 w-9 rounded-[3px] object-cover bg-[#080809]"
                        />
                        <div>
                          <p className="font-serif text-[16px] text-[#FAF7F2]">
                            {item.name}
                          </p>
                          <p className="text-[10px] tracking-[0.16em] uppercase text-[#A39C92]">
                            {item.keyNote} · {item.family}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-white/[0.1] bg-[#0D0D0F] px-6 py-5"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `text-[12px] font-medium tracking-[0.2em] uppercase transition-colors ${
                        isActive
                          ? 'text-[#E8C57B]'
                          : 'text-[#D4CEC4] hover:text-[#FAF7F2]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <NavLink
                  to={user ? '/account' : '/login'}
                  onClick={() => setMobileOpen(false)}
                  className="pt-2 border-t border-white/[0.1] text-[12px] font-medium tracking-[0.2em] uppercase text-[#E8C57B]"
                >
                  {user ? `My Account (${user.name.split(' ')[0]})` : 'Login / Sign Up'}
                </NavLink>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
