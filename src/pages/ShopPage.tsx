import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Copy, Search, Tag } from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import CollectionCard from '@/components/product/CollectionCard';

const filterCategories = ['ALL', 'WOODY', 'FLORAL', 'OUD', 'CITRUS', 'FRESH'] as const;
type FilterCategory = (typeof filterCategories)[number];
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ITEMS_PER_PAGE = 8;

export default function ShopPage() {
  const { perfumes, promoCodes } = useStoreData();
  const activePromos = useMemo(
    () => promoCodes.filter((p) => p.active),
    [promoCodes]
  );
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFamily = (searchParams.get('family')?.toUpperCase() ?? 'ALL') as FilterCategory;

  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>(
    filterCategories.includes(initialFamily) ? initialFamily : 'ALL'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const param = (searchParams.get('family')?.toUpperCase() ?? 'ALL') as FilterCategory;
    if (filterCategories.includes(param)) {
      setSelectedCategory(param);
    }
  }, [searchParams]);

  const handleSelectCategory = (category: FilterCategory) => {
    setSelectedCategory(category);
    if (category === 'ALL') {
      setSearchParams({});
    } else {
      setSearchParams({ family: category.toLowerCase() });
    }
  };

  const filteredPerfumes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = perfumes.filter((perfume) => {
      const matchesCategory =
        selectedCategory === 'ALL' ||
        perfume.family.toUpperCase() === selectedCategory ||
        (selectedCategory === 'OUD' &&
          perfume.keyNote.toLowerCase().includes('oud'));

      if (!matchesCategory) return false;
      if (!query) return true;

      const allNotes = [
        ...perfume.notes.top,
        ...perfume.notes.heart,
        ...perfume.notes.base,
      ]
        .join(' ')
        .toLowerCase();

      return (
        perfume.name.toLowerCase().includes(query) ||
        perfume.keyNote.toLowerCase().includes(query) ||
        perfume.family.toLowerCase().includes(query) ||
        allNotes.includes(query)
      );
    });

    const sorted = [...list];
    const getPrice = (p: (typeof perfumes)[number]) =>
      p.variants[p.variants.length - 1]?.price ?? 0;

    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => getPrice(a) - getPrice(b));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => getPrice(b) - getPrice(a));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [perfumes, selectedCategory, searchQuery, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPerfumes.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedPerfumes = filteredPerfumes.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPromo = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-transparent text-[#FAF7F2] pt-32 pb-20">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
              VELORIS · Colombo Studio
            </p>
            <h1 className="mt-1.5 font-serif text-[36px] sm:text-[44px] font-light tracking-[0.01em] text-[#FAF7F2]">
              Shop Fragrances
            </h1>
          </div>
          <p className="text-[13px] text-[#B5AEA4]">
            {filteredPerfumes.length === 0
              ? 'Showing 0 fragrances'
              : `Showing ${startIndex + 1}–${Math.min(
                  startIndex + ITEMS_PER_PAGE,
                  filteredPerfumes.length
                )} of ${filteredPerfumes.length} signature ${
                  filteredPerfumes.length === 1 ? 'fragrance' : 'fragrances'
                }`}
          </p>
        </motion.div>

        {/* Active Studio Promotions Banner */}
        {activePromos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="mt-7 rounded-xl bg-[#151310]/85 backdrop-blur-md border border-[#E8C57B]/30 p-4 sm:px-5"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <Tag className="w-4 h-4 text-[#E8C57B]" strokeWidth={1.8} />
                <span className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                  Active Offers
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activePromos.map((promo) => {
                  const isCopied = copiedCode === promo.code;
                  return (
                    <button
                      key={promo.id}
                      type="button"
                      onClick={() => handleCopyPromo(promo.code)}
                      title="Click to copy promo code"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E1A14] hover:bg-[#272118] border border-[#E8C57B]/40 px-3.5 py-1.5 text-[11.5px] text-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      <span className="font-semibold tracking-[0.12em] uppercase text-[#E8C57B]">
                        {promo.code}
                      </span>
                      <span className="text-[#C9C3B9] hidden sm:inline">
                        · {promo.description}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#A39C92] border-l border-white/[0.12] pl-2">
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-300" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter, Search, and Sort Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-white/[0.12]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-6">
            {filterCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  className={`pb-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-200 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#FAF7F2] border-[#E8C57B]'
                      : 'text-[#A39C92] border-transparent hover:text-[#FAF7F2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 w-4 h-4 text-[#A39C92]"
                strokeWidth={1.7}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fragrances or notes..."
                className="w-full sm:w-68 rounded-md bg-[#1B1B1E] border border-white/[0.16] focus:border-[#E8C57B] focus:ring-1 focus:ring-[#E8C57B]/35 pl-10 pr-3.5 py-2.5 text-[13px] text-[#FAF7F2] placeholder:text-[#9A9389] outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort fragrances"
                className="w-full sm:w-44 appearance-none rounded-md bg-[#1B1B1E] border border-white/[0.16] focus:border-[#E8C57B] focus:ring-1 focus:ring-[#E8C57B]/35 pl-3.5 pr-9 py-2.5 text-[13px] text-[#FAF7F2] outline-none transition-colors cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B5AEA4]"
                strokeWidth={1.7}
              />
            </div>
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="mt-10">
          {filteredPerfumes.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-3xl text-[#FAF7F2]">
                No fragrances found
              </p>
              <p className="mt-2 text-sm text-[#B5AEA4]">
                Try clearing your search or selecting another olfactory family.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleSelectCategory('ALL');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A0A0B] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {paginatedPerfumes.map((perfume, idx) => (
                  <motion.div
                    key={`${safePage}-${perfume.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      duration: 0.65,
                      delay: (idx % 4) * 0.08,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <CollectionCard perfume={perfume} />
                  </motion.div>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#141417] hover:border-[#E8C57B] hover:text-[#E8C57B] disabled:opacity-35 disabled:cursor-not-allowed px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#D4CEC4] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const active = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          aria-label={`Page ${pageNum}`}
                          aria-current={active ? 'page' : undefined}
                          className={`h-9 min-w-9 rounded-full border px-3 text-[12px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B] shadow-[0_6px_20px_rgba(232,197,123,0.28)]'
                              : 'bg-[#141417] border-white/[0.16] text-[#C9C3B9] hover:border-[#E8C57B]/70 hover:text-[#FAF7F2]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#141417] hover:border-[#E8C57B] hover:text-[#E8C57B] disabled:opacity-35 disabled:cursor-not-allowed px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#D4CEC4] transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
