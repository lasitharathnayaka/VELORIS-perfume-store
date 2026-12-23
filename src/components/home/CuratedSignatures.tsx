import { perfumes } from '@/data/perfumes';
import ProductCard from '@/components/product/ProductCard';

export default function CuratedSignatures() {
  const featuredPerfumes = perfumes.filter((item) => item.featured);

  return (
    <section
      id="curated-signatures"
      className="bg-[#090909] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-9">
          <h2 className="font-serif text-[26px] sm:text-[30px] font-light tracking-[0.02em] text-[#f4f1ea]">
            Curated Signatures
          </h2>
          <span className="text-[9px] tracking-[0.22em] uppercase text-[#7a766f]">
            Eau de Parfum · Grasse
          </span>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPerfumes.map((perfume) => (
            <ProductCard key={perfume.id} perfume={perfume} />
          ))}
        </div>
      </div>
    </section>
  );
}
