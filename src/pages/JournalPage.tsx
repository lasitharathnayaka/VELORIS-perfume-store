import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock, X } from 'lucide-react';
import Tilt3D from '@/components/common/Tilt3D';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface JournalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  featured?: boolean;
  recommendedSlug: string;
  recommendedName: string;
  paragraphs: string[];
}

const articles: JournalArticle[] = [
  {
    id: 'tropical-longevity',
    category: 'Scent Care',
    title: "How to Make Perfume Last Longer in Sri Lanka's Warm Climate",
    excerpt:
      'Heat and humidity cause lighter notes to evaporate faster. Learn five simple habits to keep your fragrance fresh from morning to evening.',
    readTime: '3 min read',
    date: 'December 2026',
    image: '/images/hero-bottle.jpg',
    featured: true,
    recommendedSlug: 'midnight-oud',
    recommendedName: 'Midnight Oud',
    paragraphs: [
      "In Sri Lanka's warm coastal climate, higher temperatures accelerate how quickly perfume evaporates from your skin. Choosing an Eau de Parfum (EDP) with a rich base of woods, amber, or musk makes an immediate difference in longevity.",
      'Always apply fragrance right after a shower onto lightly moisturised skin. Dry skin absorbs perfume rapidly, whereas an unscented lotion creates a smooth barrier that holds scent molecules for hours longer.',
      'Spray directly onto pulse points — wrists, neck, and behind the ears — without rubbing your wrists together. Rubbing generates friction heat that breaks down delicate top notes within minutes.',
      'For humid afternoons in Colombo, one light mist on your clothing collar or scarf (from 20cm away) helps carry the fragrance trail well into the evening.',
    ],
  },
  {
    id: 'understanding-notes',
    category: 'Perfume Guide',
    title: 'Understanding Top, Heart, and Base Notes — A Simple Guide',
    excerpt:
      'Why does a perfume smell different after two hours? Discover how the three layers of a fragrance unfold on your skin.',
    readTime: '4 min read',
    date: 'December 2026',
    image: '/images/rose-dobsidienne.jpg',
    recommendedSlug: 'velvet-rose',
    recommendedName: 'Velvet Rose',
    paragraphs: [
      'Every fine perfume is built in three stages, often called the fragrance pyramid. This structure is what gives a luxury scent depth instead of smelling flat from start to finish.',
      'Top notes are your first impression — bright citrus, bergamot, or crisp spice that greet you immediately and last around 15 to 30 minutes.',
      'Heart notes form the true character of the perfume, appearing as the top notes settle. Damask rose, iris, saffron, and jasmine typically sit here for three to five hours.',
      'Base notes provide lasting warmth and depth. Oud, sandalwood, amber, vanilla, and white musk cling gently to skin and fabric for 10 hours or more.',
    ],
  },
  {
    id: 'occasion-scent-guide',
    category: 'Style Guide',
    title: 'Choosing the Right Perfume: Office, Evenings & Weddings',
    excerpt:
      'From crisp daytime citrus for work to bold smoked oud for formal celebrations, match your fragrance to the moment.',
    readTime: '3 min read',
    date: 'November 2026',
    image: '/images/neroli-blanc.jpg',
    recommendedSlug: 'white-neroli',
    recommendedName: 'White Neroli',
    paragraphs: [
      'Just like tailoring your outfit for the occasion, rotating two or three perfumes lets you match the mood and setting effortlessly.',
      'For office wear and daytime meetings, choose clean, breathable scents with bitter orange, bergamot, or powdery iris. White Neroli and Silver Iris feel refined without overwhelming close spaces.',
      'For evening dinners and weddings, deeper woody and amber profiles shine. Midnight Oud and Velvet Rose project a warm, memorable trail that pairs naturally with formal attire.',
    ],
  },
  {
    id: 'inside-colombo-studio',
    category: 'Our Story',
    title: 'Inside VELORIS Colombo: Blending Ceylon Spice & Global Botanicals',
    excerpt:
      'Step inside our Colombo 07 studio to see how we slow-age small batches of Eau de Parfum for clarity, balance, and strength.',
    readTime: '4 min read',
    date: 'November 2026',
    image: '/images/ambre-solaire.jpg',
    recommendedSlug: 'golden-amber',
    recommendedName: 'Golden Amber',
    paragraphs: [
      'At VELORIS, every batch begins in our Colombo studio with carefully sourced raw ingredients — from aromatic Ceylon cinnamon and cardamom to Damask rose and aged oud.',
      'Rather than rushing bottles to shelves, each blend is slow-aged for eight weeks in temperature-controlled dark vessels. This resting period allows the oils and alcohol to marry smoothly, removing any sharp edge.',
      'The result is a balanced 22% Eau de Parfum designed to perform beautifully in both tropical daytime warmth and air-conditioned evening spaces.',
    ],
  },
];

export default function JournalPage() {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );

  const featuredArticle = articles[0];
  const secondaryArticles = articles.slice(1);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  return (
    <section className="min-h-screen bg-transparent text-[#FAF7F2] pt-32 pb-24">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#E8C57B]">
            VELORIS · Perfume Guides &amp; Stories
          </p>
          <h1 className="mt-2 font-serif text-[38px] sm:text-[48px] font-light tracking-[0.01em] text-[#FAF7F2] leading-tight">
            The Journal
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[#C9C3B9]">
            Practical fragrance guides, scent care tips for Sri Lanka&apos;s
            climate, and stories from our Colombo studio.
          </p>
        </motion.div>

        {/* Featured Story Card */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: LUXURY_EASE }}
          onClick={() => setActiveArticle(featuredArticle)}
          className="mt-10 group cursor-pointer grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-center rounded-xl bg-[#141416]/82 backdrop-blur-md border border-white/[0.14] hover:border-[#E8C57B]/60 p-5 sm:p-7 transition-all duration-500"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#09090A]">
            <img
              src={featuredArticle.image}
              alt={featuredArticle.title}
              className="h-full w-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>

          <div className="lg:px-3">
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#E8C57B]">
              <span>{featuredArticle.category}</span>
              <span className="text-white/25">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#A39C92]">
                <Clock className="w-3.5 h-3.5" strokeWidth={1.7} />
                {featuredArticle.readTime}
              </span>
            </div>

            <h2 className="mt-3 font-serif text-[28px] sm:text-[34px] font-light leading-snug text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors">
              {featuredArticle.title}
            </h2>

            <p className="mt-4 text-[14px] leading-relaxed text-[#C9C3B9]">
              {featuredArticle.excerpt}
            </p>

            <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
              Read Guide
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </span>
          </div>
        </motion.article>

        {/* 3-Column Articles Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: LUXURY_EASE,
              }}
            >
              <Tilt3D maxTilt={5} liftY={-5} className="h-full">
                <article
                  onClick={() => setActiveArticle(article)}
                  className="group flex h-full flex-col cursor-pointer rounded-lg bg-[#141416]/82 backdrop-blur-md border border-white/[0.14] hover:border-[#E8C57B]/60 p-4 transition-all duration-500"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#09090A]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-4 px-1 pb-1">
                    <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase">
                      <span className="text-[#E8C57B]">{article.category}</span>
                      <span className="text-[#A39C92]">{article.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[22px] font-light leading-snug text-[#FAF7F2] group-hover:text-[#E8C57B] transition-colors">
                      {article.title}
                    </h3>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#C9C3B9]">
                      {article.excerpt}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/[0.1] mt-5">
                      <span className="text-[11px] text-[#A39C92]">
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B]">
                        Read
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </span>
                    </div>
                  </div>
                </article>
              </Tilt3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            />

            <motion.div
              role="dialog"
              aria-label={activeArticle.title}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
              className="relative z-10 max-h-[85vh] w-full max-w-[700px] overflow-y-auto rounded-xl bg-[#121215] border border-white/[0.16] p-6 sm:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] text-[#C9C3B9] hover:border-[#E8C57B] hover:text-[#E8C57B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>

              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
                {activeArticle.category} · {activeArticle.readTime}
              </p>

              <h2 className="mt-2.5 pr-10 font-serif text-[30px] sm:text-[36px] font-light leading-tight text-[#FAF7F2]">
                {activeArticle.title}
              </h2>

              <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-[#D4CEC4]">
                {activeArticle.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#A39C92]">
                    Featured in this guide
                  </p>
                  <p className="font-serif text-[20px] text-[#FAF7F2]">
                    {activeArticle.recommendedName}
                  </p>
                </div>

                <Link
                  to={`/product/${activeArticle.recommendedSlug}`}
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0A0A0B] transition-colors"
                >
                  View Perfume
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
