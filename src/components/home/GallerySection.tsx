import { useState } from 'react';
import { Camera, Maximize2, X } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function GallerySection() {
  const { store } = useClinicStore();
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'clinic' | 'interior' | 'camp'>('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (!store) return null;
  const items =
    filter === 'all'
      ? store.gallery
      : store.gallery.filter((g) => g.category === filter);

  const tabs: { id: 'all' | 'clinic' | 'interior' | 'camp'; label: string }[] = [
    { id: 'all', label: lang === 'hi' ? 'सभी झलकियाँ' : 'All Photos' },
    { id: 'clinic', label: lang === 'hi' ? 'क्लिनिक परिसर' : 'Clinic Exterior' },
    { id: 'interior', label: lang === 'hi' ? 'परामर्श व लैब कक्ष' : 'Interior & Lab' },
    { id: 'camp', label: lang === 'hi' ? 'स्वास्थ्य शिविर' : 'Health Camps' },
  ];

  const categoryLabel = (cat: string) => {
    if (lang === 'hi') {
      if (cat === 'clinic') return 'क्लिनिक परिसर';
      if (cat === 'interior') return 'अंदरूनी कक्ष';
      return 'स्वास्थ्य शिविर';
    }
    if (cat === 'clinic') return 'Facility';
    if (cat === 'interior') return 'Interior & Lab';
    return 'Community Camp';
  };

  return (
    <section id="gallery" className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Camera className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'क्लिनिक एवं शिविर गैलरी' : 'Inside Healton Center'}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {lang === 'hi'
                ? 'हमारा मनीगाछी क्लिनिक एवं सामुदायिक स्वास्थ्य शिविर'
                : 'Our Facility, Diagnostic Wing & Health Camps'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  filter === tab.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Bento Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isFeatured = filter === 'all' && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`shadow-card-hover group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5 text-left ${
                  isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl bg-slate-100 ${
                    isFeatured ? 'h-72 sm:h-80' : 'h-60 sm:h-64'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={t(item.caption)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-xs">
                    {categoryLabel(item.category)}
                  </span>
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 opacity-0 shadow-sm transition group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="px-2 pt-3 pb-1.5">
                  <p className="text-xs font-bold text-slate-800 sm:text-sm">
                    {t(item.caption)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Light Modal Viewer */}
      {selectedIdx !== null && items[selectedIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute right-6 top-6 z-10 rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-md hover:bg-slate-50"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={items[selectedIdx].src}
              alt={t(items[selectedIdx].caption)}
              className="max-h-[75vh] w-full rounded-2xl bg-slate-50 object-contain"
            />
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <span className="text-sm font-bold text-slate-900">
                {t(items[selectedIdx].caption)}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                {selectedIdx + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
