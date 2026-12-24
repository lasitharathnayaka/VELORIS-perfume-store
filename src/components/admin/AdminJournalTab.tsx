import { useState, type FormEvent } from 'react';
import { Check, Edit3, Plus, Star, Trash2, X } from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import type { AdminJournalArticle } from '@/types/admin';

const emptyArticle: AdminJournalArticle = {
  id: '',
  category: 'Perfume Guide',
  title: '',
  excerpt: '',
  readTime: '3 min read',
  date: 'December 2026',
  image: '/images/hero-bottle.jpg',
  featured: false,
  recommendedSlug: 'midnight-oud',
  recommendedName: 'Midnight Oud',
  paragraphs: [],
};

export default function AdminJournalTab() {
  const { articles, perfumes, addArticle, updateArticle, deleteArticle } =
    useStoreData();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AdminJournalArticle>(emptyArticle);
  const [bodyText, setBodyText] = useState('');

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyArticle);
    setBodyText('');
    setModalOpen(true);
  };

  const openEdit = (article: AdminJournalArticle) => {
    setEditingId(article.id);
    setForm({ ...article });
    setBodyText(article.paragraphs.join('\n\n'));
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const matchedPerfume = perfumes.find(
      (p) => p.slug === form.recommendedSlug
    );

    const built: AdminJournalArticle = {
      ...form,
      id: editingId ?? `art-${Date.now()}`,
      title: form.title.trim(),
      recommendedName: matchedPerfume?.name ?? form.recommendedName,
      paragraphs: bodyText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };

    if (editingId) {
      updateArticle(editingId, built);
    } else {
      addArticle(built);
    }
    setModalOpen(false);
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#FAF7F2] outline-none';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-[#B5AEA4]">
          Create and edit fragrance guides published on{' '}
          <span className="text-[#FAF7F2]">/journal</span>.
        </p>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          New Guide Article
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {articles.map((art) => (
          <div
            key={art.id}
            className="flex flex-col rounded-xl bg-[#141417] border border-white/[0.12] p-5"
          >
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
              <span className="text-[#E8C57B] font-semibold">
                {art.category} · {art.readTime}
              </span>
              {art.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/45 px-2.5 py-0.5 text-[10px] text-[#E8C57B]">
                  <Star className="w-3 h-3" fill="currentColor" />
                  Featured
                </span>
              )}
            </div>

            <h3 className="mt-2 font-serif text-[22px] text-[#FAF7F2]">
              {art.title}
            </h3>
            <p className="mt-2 text-[13px] text-[#C9C3B9] line-clamp-2">
              {art.excerpt}
            </p>

            <div className="mt-auto pt-4 border-t border-white/[0.08] flex items-center justify-between mt-4">
              <span className="text-[11px] text-[#8E877D]">
                Recommends: {art.recommendedName}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(art)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1E24] hover:bg-[#E8C57B]/15 px-3 py-1.5 text-[11px] text-[#E8C57B] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteArticle(art.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1E24] hover:bg-red-500/15 px-3 py-1.5 text-[11px] text-[#A39C92] hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-[660px] overflow-y-auto rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.1]">
              <h3 className="font-serif text-[26px] text-[#FAF7F2]">
                {editingId ? 'Edit Journal Article' : 'Publish New Guide'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 text-[#A39C92] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={form.readTime}
                    onChange={(e) =>
                      setForm({ ...form, readTime: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Recommended Perfume
                  </label>
                  <select
                    value={form.recommendedSlug}
                    onChange={(e) =>
                      setForm({ ...form, recommendedSlug: e.target.value })
                    }
                    className={inputClass}
                  >
                    {perfumes.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Short Summary / Excerpt *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm({ ...form, excerpt: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Full Article Content (separate paragraphs with a blank line) *
                </label>
                <textarea
                  rows={6}
                  required
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-[13px] text-[#EAE5DC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.featured)}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#E8C57B]"
                  />
                  Feature at top of Journal Page
                </label>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-white/[0.18] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#C9C3B9] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    Publish
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
