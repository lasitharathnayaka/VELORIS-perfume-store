import { useState, type FormEvent } from 'react';
import { Check, Edit3, Plus, Trash2, X } from 'lucide-react';
import { useStoreData } from '@/context/StoreDataContext';
import type { AdminCollection } from '@/types/admin';

const emptyCollection: AdminCollection = {
  id: '',
  number: 'COLLECTION 04',
  title: '',
  subtitle: '',
  description: '',
  image: '/images/oud-nocturne.jpg',
  shopFilter: '/shop',
  fragranceSlugs: [],
  notes: [],
};

export default function AdminCollectionsTab() {
  const {
    collections,
    perfumes,
    addCollection,
    updateCollection,
    deleteCollection,
  } = useStoreData();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AdminCollection>(emptyCollection);
  const [notesInput, setNotesInput] = useState('');

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyCollection,
      number: `COLLECTION 0${collections.length + 1}`,
    });
    setNotesInput('Smoked Oud, Warm Amber, Bergamot');
    setModalOpen(true);
  };

  const openEdit = (col: AdminCollection) => {
    setEditingId(col.id);
    setForm({ ...col });
    setNotesInput(col.notes.join(', '));
    setModalOpen(true);
  };

  const toggleFragranceSlug = (slug: string) => {
    setForm((prev) => ({
      ...prev,
      fragranceSlugs: prev.fragranceSlugs.includes(slug)
        ? prev.fragranceSlugs.filter((s) => s !== slug)
        : [...prev.fragranceSlugs, slug],
    }));
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const built: AdminCollection = {
      ...form,
      id: editingId ?? `col-${Date.now()}`,
      title: form.title.trim(),
      notes: notesInput
        .split(',')
        .map((n) => n.trim())
        .filter(Boolean),
    };

    if (editingId) {
      updateCollection(editingId, built);
    } else {
      addCollection(built);
    }
    setModalOpen(false);
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#FAF7F2] outline-none';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-[#B5AEA4]">
          Manage curated collections displayed on the{' '}
          <span className="text-[#FAF7F2]">/collections</span> page.
        </p>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          Add Collection
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {collections.map((col) => (
          <div
            key={col.id}
            className="flex flex-col rounded-xl bg-[#141417] border border-white/[0.12] p-4"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-[#09090A]">
              <img
                src={col.image}
                alt={col.title}
                className="h-full w-full object-contain"
              />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-black/80 border border-white/[0.14] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8C57B]">
                {col.number}
              </span>
            </div>

            <div className="pt-4 flex-1 flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#A39C92]">
                {col.subtitle}
              </p>
              <h3 className="mt-1 font-serif text-[22px] text-[#FAF7F2]">
                {col.title}
              </h3>
              <p className="mt-2 text-[12.5px] text-[#C9C3B9] line-clamp-3">
                {col.description}
              </p>

              <p className="mt-3 text-[11px] text-[#E8C57B]">
                {col.fragranceSlugs.length} linked perfume(s)
              </p>

              <div className="mt-auto pt-4 border-t border-white/[0.08] flex items-center justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => openEdit(col)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1E24] hover:bg-[#E8C57B]/15 px-3 py-1.5 text-[11px] font-medium text-[#E8C57B] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteCollection(col.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1E24] hover:bg-red-500/15 px-3 py-1.5 text-[11px] font-medium text-[#A39C92] hover:text-red-300 cursor-pointer"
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
          <div className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.1]">
              <h3 className="font-serif text-[26px] text-[#FAF7F2]">
                {editingId ? 'Edit Collection' : 'New Fragrance Collection'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Badge Label
                  </label>
                  <input
                    type="text"
                    required
                    value={form.number}
                    onChange={(e) =>
                      setForm({ ...form, number: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Collection Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="e.g. Ceylon Spice Series"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) =>
                      setForm({ ...form, subtitle: e.target.value })
                    }
                    placeholder="Cinnamon · Cardamom · Woods"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Highlight Notes (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-1">
                    Shop Filter Target
                  </label>
                  <select
                    value={form.shopFilter}
                    onChange={(e) =>
                      setForm({ ...form, shopFilter: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="/shop">All Perfumes (/shop)</option>
                    <option value="/shop?family=oud">Oud (/shop?family=oud)</option>
                    <option value="/shop?family=woody">
                      Woody (/shop?family=woody)
                    </option>
                    <option value="/shop?family=floral">
                      Floral (/shop?family=floral)
                    </option>
                    <option value="/shop?family=citrus">
                      Citrus (/shop?family=citrus)
                    </option>
                    <option value="/shop?family=fresh">
                      Fresh (/shop?family=fresh)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#B5AEA4] mb-2">
                  Included Perfumes
                </p>
                <div className="flex flex-wrap gap-2">
                  {perfumes.map((p) => {
                    const checked = form.fragranceSlugs.includes(p.slug);
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => toggleFragranceSlug(p.slug)}
                        className={`rounded-full px-3 py-1 text-[11px] border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#E8C57B] border-[#E8C57B] text-[#0D0C0B] font-semibold'
                            : 'bg-[#1B1B20] border-white/[0.14] text-[#C9C3B9]'
                        }`}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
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
                  Save Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
