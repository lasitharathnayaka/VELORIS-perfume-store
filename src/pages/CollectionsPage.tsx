import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { perfumes } from '@/data/perfumes';
import CollectionCard from '@/components/product/CollectionCard';

const filterCategories = ['ALL', 'WOODY', 'FLORAL', 'OUD', 'CITRUS', 'FRESH'] as const;
type FilterCategory = (typeof filterCategories)[number];
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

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
  }, [selectedCategory, searchQuery, sortBy]);

  const useEditorialLayout =
    selectedCategory === 'ALL' &&
    searchQuery.trim() === '' &&
    sortBy === 'featured' &&
    filteredPerfumes.length === 7;

  return (
    <section className="min-h-screen bg-[#090909] pt-28 pb-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {/* Page Heading */}
        <h1 className="font-serif text-[32px] sm:text-[38px] font-light tracking-[0.02em] text-[#f4f1ea]">
          The Collection
        </h1>

        {/* Filter, Search, and Sort Toolbar */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-9 border-b border-white/[0.05]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-6">
            {filterCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-1.5 text-[10px] tracking-[0.2em] uppercase transition-all duration-200 cursor-pointer border-b ${
                    isActive
                      ? 'text-[#f4f1ea] border-[#e2be7d]'
                      : 'text-[#7a766f] border-transparent hover:text-[#d6d1c9]'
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
                className="pointer-events-none absolute left-3.5 w-3.5 h-3.5 text-[#6e6a64]"
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fragrances or notes..."
                className="w-full sm:w-64 rounded-md bg-[#121212] border border-white/[0.07] focus:border-[#e2be7d]/50 pl-9 pr-3.5 py-2 text-[11px] text-[#f4f1ea] placeholder:text-[#6e6a64] outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort fragrances"
                className="w-full sm:w-40 appearance-none rounded-md bg-[#121212] border border-white/[0.07] focus:border-[#e2be7d]/50 pl-3.5 pr-9 py-2 text-[11px] text-[#ded9d0] outline-none transition-colors cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7a766f]"
                strokeWidth={1.6}
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10">
          {filteredPerfumes.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl text-[#f4f1ea]">
                No fragrances found
              </p>
              <p className="mt-2 text-xs text-[#7a766f]">
                Try clearing your search or selecting another olfactory family.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-full border border-white/15 px-6 py-2 text-[10px] tracking-[0.2em] uppercase text-[#e2be7d] hover:bg-[#e2be7d] hover:text-[#090909] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : useEditorialLayout ? (
            /* Editorial 2 - 3 - 2 Bento Rhythm matching the Stitch AI layout */
            <div className="space-y-6">
              {/* Row 1: 2 Wide Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPerfumes.slice(0, 2).map((perfume) => (
                  <CollectionCard
                    key={perfume.id}
                    perfume={perfume}
                    variant="wide"
                  />
                ))}
              </div>

              {/* Row 2: 3 Portrait Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredPerfumes.slice(2, 5).map((perfume) => (
                  <CollectionCard
                    key={perfume.id}
                    perfume={perfume}
                    variant="portrait"
                  />
                ))}
              </div>

              {/* Row 3: 2 Wide Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPerfumes.slice(5, 7).map((perfume) => (
                  <CollectionCard
                    key={perfume.id}
                    perfume={perfume}
                    variant="wide"
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Filtered / Sorted Responsive Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPerfumes.map((perfume) => (
                <CollectionCard
                  key={perfume.id}
                  perfume={perfume}
                  variant="portrait"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
