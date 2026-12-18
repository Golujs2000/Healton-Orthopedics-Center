import { useState } from 'react';
import { Camera, X } from 'lucide-react';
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
    { id: 'all', label: lang === 'hi' ? 'सभी फोटो' : 'All Photos' },
    { id: 'clinic', label: lang === 'hi' ? 'क्लिनिक व बोर्ड' : 'Clinic & Signage' },
    { id: 'interior', label: lang === 'hi' ? 'अंदरूनी कक्ष व लैब' : 'Interior & Lab' },
    { id: 'camp', label: lang === 'hi' ? 'स्वास्थ्य शिविर' : 'Health Camps' },
  ];

  return (
    <section id="gallery" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              <Camera className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'क्लिनिक गैलरी' : 'Clinic Photo Gallery'}
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {lang === 'hi'
                ? 'मनीगाछी क्लिनिक, डायग्नोस्टिक सेंटर एवं स्वास्थ्य शिविर'
                : 'Our Facility, Diagnostic Wing & Community Health Camps'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? 'bg-white text-sky-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xs transition hover:border-sky-300 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.src}
                  alt={t(item.caption)}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <p className="text-xs font-semibold text-slate-800 sm:text-sm">
                  {t(item.caption)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (Light Theme) */}
      {selectedIdx !== null && items[selectedIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute right-5 top-5 rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-50"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={items[selectedIdx].src}
              alt={t(items[selectedIdx].caption)}
              className="max-h-[75vh] w-full rounded-xl object-contain bg-slate-50"
            />
            <div className="mt-3 px-2 pb-1 text-sm font-semibold text-slate-800">
              {t(items[selectedIdx].caption)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
