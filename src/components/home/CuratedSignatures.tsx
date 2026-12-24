import { motion } from 'framer-motion';
import { useStoreData } from '@/context/StoreDataContext';
import ProductCard from '@/components/product/ProductCard';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CuratedSignatures() {
  const { perfumes } = useStoreData();
  const featuredPerfumes = perfumes.filter((item) => item.featured);

  return (
    <section
      id="curated-signatures"
      className="bg-transparent text-[#FAF7F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-6 sm:px-10">
        {/* Quick Trust Bar */}
        <div className="mb-14 py-4 px-6 rounded-lg bg-[#141416]/75 backdrop-blur-md border border-white/[0.12] grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#E8C57B]">
            Free 2ml Sample With Every Order
          </p>
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D4CEC4]">
            Handcrafted in Sri Lanka · Long-Lasting EDP
          </p>
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#E8C57B]">
            Free Island-Wide Delivery
          </p>
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10"
        >
          <h2 className="font-serif text-[30px] sm:text-[36px] font-light tracking-[0.02em] text-[#FAF7F2]">
            Signature Perfumes
          </h2>
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B5AEA4]">
            Eau de Parfum · Colombo
          </span>
        </motion.div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {featuredPerfumes.map((perfume, index) => (
            <motion.div
              key={perfume.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.75,
                delay: index * 0.1,
                ease: LUXURY_EASE,
              }}
            >
              <ProductCard perfume={perfume} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
