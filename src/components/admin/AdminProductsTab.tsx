import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  Edit3,
  ExternalLink,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStoreData } from '@/context/StoreDataContext';
import { formatPrice } from '@/utils/formatPrice';
import type {
  BottleVariant,
  FragranceFamily,
  GenderCategory,
  Perfume,
} from '@/types';

const PRESET_IMAGES = [
  { label: 'Midnight Oud Bottle', url: '/images/oud-nocturne.jpg' },
  { label: 'Golden Amber Bottle', url: '/images/ambre-solaire.jpg' },
  { label: 'Velvet Rose Bottle', url: '/images/rose-dobsidienne.jpg' },
  { label: 'Silver Iris Bottle', url: '/images/iris-cendre.jpg' },
  { label: 'Smoked Cedar Bottle', url: '/images/cedre-fumee.jpg' },
  { label: 'White Neroli Bottle', url: '/images/neroli-blanc.jpg' },
  { label: 'Black Vetiver Bottle', url: '/images/vetiver-noir.jpg' },
  { label: 'Signature Crystal Bottle', url: '/images/hero-bottle.jpg' },
];

const FAMILIES: FragranceFamily[] = [
  'Oud',
  'Woody',
  'Floral',
  'Oriental',
  'Citrus',
  'Fresh',
];

const CONCENTRATIONS: Perfume['concentration'][] = [
  'Eau de Parfum',
  'Parfum',
  'Extrait de Parfum',
  'Eau de Toilette',
];

const GENDERS: GenderCategory[] = ['Unisex', 'Women', 'Men'];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

interface PerfumeFormState {
  id: string;
  name: string;
  slug: string;
  keyNote: string;
  family: FragranceFamily;
  gender: GenderCategory;
  concentration: Perfume['concentration'];
  description: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  intensity: number;
  longevity: string;
  variants: BottleVariant[];
  primaryImage: string;
  featured: boolean;
  isNew: boolean;
}

const emptyForm: PerfumeFormState = {
  id: '',
  name: '',
  slug: '',
  keyNote: '',
  family: 'Oud',
  gender: 'Unisex',
  concentration: 'Eau de Parfum',
  description: '',
  topNotes: 'Bergamot, Saffron',
  heartNotes: 'Smoked Oud, Damask Rose',
  baseNotes: 'Amber, Sandalwood',
  intensity: 85,
  longevity: '10+ hrs',
  variants: [
    { sizeMl: 30, price: 8500, inStock: true },
    { sizeMl: 50, price: 14500, inStock: true },
    { sizeMl: 100, price: 21000, inStock: true },
  ],
  primaryImage: '/images/oud-nocturne.jpg',
  featured: false,
  isNew: true,
};

export default function AdminProductsTab() {
  const {
    perfumes,
    addPerfume,
    updatePerfume,
    deletePerfume,
    toggleFeaturedPerfume,
  } = useStoreData();

  const [search, setSearch] = useState('');
  const [familyFilter, setFamilyFilter] = useState<string>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PerfumeFormState>(emptyForm);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return perfumes.filter((p) => {
      const matchFamily =
        familyFilter === 'ALL' ||
        (familyFilter === 'FEATURED' ? Boolean(p.featured) : p.family === familyFilter);
      if (!matchFamily) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.keyNote.toLowerCase().includes(q) ||
        p.family.toLowerCase().includes(q)
      );
    });
  }, [perfumes, search, familyFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (p: Perfume) => {
    setEditingId(p.id);
    setForm({
      id: p.id,
      name: p.name,
      slug: p.slug,
      keyNote: p.keyNote,
      family: p.family,
      gender: p.gender,
      concentration: p.concentration,
      description: p.description,
      topNotes: p.notes.top.join(', '),
      heartNotes: p.notes.heart.join(', '),
      baseNotes: p.notes.base.join(', '),
      intensity: p.intensity,
      longevity: p.longevity,
      variants: p.variants.map((v) => ({ ...v })),
      primaryImage: p.images[0] ?? '/images/oud-nocturne.jpg',
      featured: Boolean(p.featured),
      isNew: Boolean(p.isNew),
    });
    setModalOpen(true);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, primaryImage: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleVariantChange = (
    idx: number,
    field: keyof BottleVariant,
    value: number | boolean
  ) => {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) =>
        i === idx ? { ...v, [field]: value } : v
      ),
    }));
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const finalSlug = form.slug.trim() || slugify(form.name);
    const finalId = editingId ?? `${finalSlug}-${Date.now().toString().slice(-4)}`;

    const parseNotes = (str: string) =>
      str
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

    const existingPerfume = editingId
      ? perfumes.find((p) => p.id === editingId)
      : undefined;

    const secondaryImages = existingPerfume?.images.slice(1) ?? [
      '/images/hero-bottle.jpg',
      '/images/oud-nocturne.jpg',
    ];

    const built: Perfume = {
      id: finalId,
      slug: finalSlug,
      name: form.name.trim(),
      brand: 'VELORIS',
      keyNote: form.keyNote.trim() || 'Signature Blend',
      concentration: form.concentration,
      family: form.family,
      gender: form.gender,
      description: form.description.trim(),
      notes: {
        top: parseNotes(form.topNotes),
        heart: parseNotes(form.heartNotes),
        base: parseNotes(form.baseNotes),
      },
      intensity: Number(form.intensity) || 80,
      longevity: form.longevity.trim() || '10+ hrs',
      variants: form.variants,
      images: [form.primaryImage, ...secondaryImages],
      featured: form.featured,
      isNew: form.isNew,
    };

    if (editingId) {
      updatePerfume(editingId, built);
    } else {
      addPerfume(built);
    }

    setModalOpen(false);
  };

  const inputClass =
    'w-full rounded-md bg-[#1B1B20] border border-white/[0.15] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none transition-colors';

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search perfumes or notes..."
              className="w-64 rounded-lg bg-[#141417] border border-white/[0.14] focus:border-[#E8C57B] pl-10 pr-3.5 py-2.5 text-[13px] text-[#FAF7F2] outline-none"
            />
          </div>

          <select
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            aria-label="Filter by scent family"
            className="rounded-lg bg-[#141417] border border-white/[0.14] focus:border-[#E8C57B] px-3.5 py-2.5 text-[13px] text-[#EAE5DC] outline-none cursor-pointer"
          >
            <option value="ALL">All Families ({perfumes.length})</option>
            <option value="FEATURED">Homepage Featured</option>
            {FAMILIES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors cursor-pointer shadow-[0_8px_24px_rgba(232,197,123,0.22)]"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          Add New Perfume
        </button>
      </div>

      {/* Perfume Catalog Table */}
      <div className="overflow-x-auto rounded-xl bg-[#141417] border border-white/[0.12]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-white/[0.1] bg-[#18181C] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#A39C92]">
              <th className="py-3.5 px-4">Perfume</th>
              <th className="py-3.5 px-4">Family &amp; Key Note</th>
              <th className="py-3.5 px-4">Bottle Sizes &amp; Stock</th>
              <th className="py-3.5 px-4 text-center">Homepage</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.08]">
            {filtered.map((perfume) => (
              <tr
                key={perfume.id}
                className="hover:bg-white/[0.02] transition-colors"
              >
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={perfume.images[0]}
                      alt={perfume.name}
                      className="h-14 w-11 rounded-[4px] object-contain bg-[#09090A] border border-white/[0.1] shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-serif text-[18px] text-[#FAF7F2]">
                          {perfume.name}
                        </p>
                        {perfume.isNew && (
                          <span className="rounded-full bg-[#E8C57B]/15 border border-[#E8C57B]/40 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#8E877D]">
                        /{perfume.slug} · {perfume.concentration}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <span className="rounded-full bg-[#1E1E24] border border-white/[0.1] px-2.5 py-0.5 text-[11px] text-[#EAE5DC]">
                    {perfume.family}
                  </span>
                  <p className="mt-1.5 text-[12px] text-[#B5AEA4]">
                    {perfume.keyNote}
                  </p>
                </td>

                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1.5">
                    {perfume.variants.map((v) => (
                      <span
                        key={v.sizeMl}
                        className={`rounded-md px-2.5 py-1 text-[11px] border ${
                          v.inStock
                            ? 'bg-[#1B1B20] border-white/[0.12] text-[#EAE5DC]'
                            : 'bg-red-500/10 border-red-400/35 text-red-300 line-through'
                        }`}
                      >
                        {v.sizeMl}ml: {formatPrice(v.price)}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="py-3.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => toggleFeaturedPerfume(perfume.id)}
                    title="Toggle Featured on Homepage"
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      perfume.featured
                        ? 'bg-[#E8C57B]/20 border-[#E8C57B] text-[#E8C57B]'
                        : 'border-white/[0.12] text-[#6E6A63] hover:text-[#FAF7F2]'
                    }`}
                  >
                    <Star
                      className="w-3.5 h-3.5"
                      fill={perfume.featured ? 'currentColor' : 'none'}
                    />
                  </button>
                </td>

                <td className="py-3.5 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/product/${perfume.slug}`}
                      target="_blank"
                      title="View on Storefront"
                      className="p-2 rounded-lg text-[#A39C92] hover:bg-white/[0.06] hover:text-[#FAF7F2] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openEditModal(perfume)}
                      title="Edit Perfume"
                      className="p-2 rounded-lg text-[#E8C57B] hover:bg-[#E8C57B]/15 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {confirmDeleteId === perfume.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deletePerfume(perfume.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded bg-red-500 hover:bg-red-400 px-2.5 py-1 text-[10px] font-semibold uppercase text-white cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="p-1 text-[#A39C92] hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(perfume.id)}
                        title="Delete Perfume"
                        className="p-2 rounded-lg text-[#A39C92] hover:bg-red-500/15 hover:text-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CREATE / EDIT PERFUME MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-2xl bg-[#131317] border border-white/[0.16] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.1]">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8C57B]">
                  {editingId ? 'Edit Perfume' : 'Create New Perfume'}
                </p>
                <h3 className="mt-1 font-serif text-[26px] font-light text-[#FAF7F2]">
                  {editingId ? form.name : 'Add Fragrance to VELORIS Catalog'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full text-[#A39C92] hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
              {/* Name, Slug, Key Note */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Perfume Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                        slug: editingId ? form.slug : slugify(e.target.value),
                      })
                    }
                    placeholder="e.g. Ceylon Oud"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm({ ...form, slug: slugify(e.target.value) })
                    }
                    placeholder="ceylon-oud"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Key Note Subtitle *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.keyNote}
                    onChange={(e) =>
                      setForm({ ...form, keyNote: e.target.value })
                    }
                    placeholder="e.g. Smoked Oud"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Family, Concentration, Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Scent Family
                  </label>
                  <select
                    value={form.family}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        family: e.target.value as FragranceFamily,
                      })
                    }
                    className={inputClass}
                  >
                    {FAMILIES.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Concentration
                  </label>
                  <select
                    value={form.concentration}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        concentration: e.target
                          .value as Perfume['concentration'],
                      })
                    }
                    className={inputClass}
                  >
                    {CONCENTRATIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Category
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        gender: e.target.value as GenderCategory,
                      })
                    }
                    className={inputClass}
                  >
                    {GENDERS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                  Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the scent character and mood..."
                  className={inputClass}
                />
              </div>

              {/* Scent Notes Pyramid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Top Notes (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.topNotes}
                    onChange={(e) =>
                      setForm({ ...form, topNotes: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Heart Notes
                  </label>
                  <input
                    type="text"
                    value={form.heartNotes}
                    onChange={(e) =>
                      setForm({ ...form, heartNotes: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Base Notes
                  </label>
                  <input
                    type="text"
                    value={form.baseNotes}
                    onChange={(e) =>
                      setForm({ ...form, baseNotes: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Intensity & Longevity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Intensity ({form.intensity}%)
                  </label>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={form.intensity}
                    onChange={(e) =>
                      setForm({ ...form, intensity: Number(e.target.value) })
                    }
                    className="w-full accent-[#E8C57B] mt-2"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B5AEA4] mb-1.5">
                    Longevity
                  </label>
                  <input
                    type="text"
                    value={form.longevity}
                    onChange={(e) =>
                      setForm({ ...form, longevity: e.target.value })
                    }
                    placeholder="e.g. 10+ hrs"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Bottle Size Variants Pricing & Stock */}
              <div className="rounded-xl bg-[#18181D] border border-white/[0.1] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C57B] mb-3">
                  Bottle Sizes, Prices (LKR) &amp; Inventory
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {form.variants.map((variant, idx) => (
                    <div
                      key={variant.sizeMl}
                      className="rounded-lg bg-[#121216] border border-white/[0.1] p-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] font-semibold text-[#FAF7F2]">
                          {variant.sizeMl}ML Bottle
                        </span>
                        <label className="inline-flex items-center gap-1.5 text-[11px] text-[#C9C3B9] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={variant.inStock}
                            onChange={(e) =>
                              handleVariantChange(
                                idx,
                                'inStock',
                                e.target.checked
                              )
                            }
                            className="accent-[#E8C57B]"
                          />
                          In Stock
                        </label>
                      </div>
                      <input
                        type="number"
                        min={0}
                        required
                        value={variant.price}
                        onChange={(e) =>
                          handleVariantChange(
                            idx,
                            'price',
                            Number(e.target.value)
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Upload / Preset Selector */}
              <div className="rounded-xl bg-[#18181D] border border-white/[0.1] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C57B] mb-3">
                  Bottle Photography
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-4 items-center">
                  <div className="h-24 w-20 rounded-md overflow-hidden bg-[#09090A] border border-white/[0.14] mx-auto sm:mx-0">
                    <img
                      src={form.primaryImage}
                      alt="Preview"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex items-center gap-2 rounded-lg bg-[#221D15] border border-[#E8C57B]/50 hover:bg-[#E8C57B] hover:text-[#0D0C0B] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C57B] transition-colors cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>

                      <select
                        value={
                          PRESET_IMAGES.some((p) => p.url === form.primaryImage)
                            ? form.primaryImage
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value)
                            setForm({ ...form, primaryImage: e.target.value });
                        }}
                        aria-label="Choose studio bottle preset"
                        className="rounded-lg bg-[#121216] border border-white/[0.15] px-3 py-2 text-[12px] text-[#EAE5DC] outline-none"
                      >
                        <option value="">Or pick studio bottle preset...</option>
                        {PRESET_IMAGES.map((img) => (
                          <option key={img.url} value={img.url}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      type="text"
                      value={form.primaryImage}
                      onChange={(e) =>
                        setForm({ ...form, primaryImage: e.target.value })
                      }
                      placeholder="Or paste image URL..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Badges & Save */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-5">
                  <label className="inline-flex items-center gap-2 text-[13px] text-[#EAE5DC] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        setForm({ ...form, featured: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#E8C57B]"
                    />
                    Feature on Homepage
                  </label>

                  <label className="inline-flex items-center gap-2 text-[13px] text-[#EAE5DC] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isNew}
                      onChange={(e) =>
                        setForm({ ...form, isNew: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#E8C57B]"
                    />
                    Mark as New Arrival
                  </label>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-white/[0.18] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C9C3B9] hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0B] cursor-pointer"
                  >
                    <Check className="w-4 h-4" strokeWidth={2.2} />
                    {editingId ? 'Save Changes' : 'Add Perfume'}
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
