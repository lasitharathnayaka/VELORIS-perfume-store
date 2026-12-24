import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Tilt3D from '@/components/common/Tilt3D';
import ScentNotesShowcase from '@/components/product/ScentNotesShowcase';
import { useStoreData } from '@/context/StoreDataContext';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CollectionsPage() {
  const { collections, perfumes } = useStoreData();

  return (
    <div className="bg-transparent text-[#FAF7F2]">
      {/* Curated Fragrance Collections Section */}
      <section className="mx-auto max-w-[1240px] px-6 sm:px-10 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#E8C57B]">
            VELORIS · Fragrance Collections
          </p>
          <h1 className="mt-2 font-serif text-[38px] sm:text-[48px] font-light tracking-[0.01em] text-[#FAF7F2] leading-tight">
            The Collections
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[#C9C3B9]">
            Explore our signature scent families — each handcrafted in Colombo
            to suit a distinct mood, time of day, and personal style.
          </p>
        </motion.div>

        {/* Curated Collection Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {collections.map((collection, idx) => {
            const linkedFragrances = collection.fragranceSlugs
              .map((slug) => perfumes.find((p) => p.slug === slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: LUXURY_EASE,
                }}
              >
                <Tilt3D maxTilt={5} liftY={-5} className="h-full">
                  <article className="flex h-full flex-col rounded-lg bg-[#141416]/82 backdrop-blur-md border border-white/[0.14] hover:border-[#E8C57B]/60 p-4 transition-all duration-500">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#09090A]">
                      <img
                        src={collection.image}
                        alt={collection.title}
                        className="h-full w-full object-contain object-center"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#0A0A0B]/80 backdrop-blur-sm border border-white/[0.14] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E8C57B]">
                        {collection.number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col pt-5 px-1 pb-1">
                      <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#A39C92]">
                        {collection.subtitle}
                      </p>
                      <h2 className="mt-1.5 font-serif text-[26px] font-light text-[#FAF7F2]">
                        {collection.title}
                      </h2>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#C9C3B9]">
                        {collection.description}
                      </p>

                      {linkedFragrances.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {linkedFragrances.map((fragrance) => (
                            <Link
                              key={fragrance.slug}
                              to={`/product/${fragrance.slug}`}
                              className="rounded-full bg-[#1B1B1E] border border-white/[0.14] hover:border-[#E8C57B] hover:text-[#E8C57B] px-3 py-1 text-[11px] text-[#EAE5DC] transition-colors"
                            >
                              {fragrance.name}
                            </Link>
                          ))}
                        </div>
                      )}

                      <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/[0.1] mt-6">
                        <span className="text-[11px] text-[#A39C92]">
                          {collection.notes.join(' · ')}
                        </span>
                        <Link
                          to={collection.shopFilter}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E8C57B] hover:text-[#F3D797] transition-colors shrink-0 ml-3"
                        >
                          Shop
                          <ArrowRight
                            className="w-3.5 h-3.5"
                            strokeWidth={1.8}
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Signature Spotlight: Velvet Rose */}
      <div className="border-t border-white/[0.1]">
        <ScentNotesShowcase />
      </div>
    </div>
  );
}
