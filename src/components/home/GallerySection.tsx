import { useState } from 'react';
import { Camera, ExternalLink, Maximize2, X } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

const DEFAULT_FACEBOOK = 'https://www.facebook.com/profile.php?id=61597988901064';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/healtonhospital/';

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

  const facebookUrl = store.config.socialLinks?.facebook || DEFAULT_FACEBOOK;
  const instagramUrl = store.config.socialLinks?.instagram || DEFAULT_INSTAGRAM;

  const tabs: { id: 'all' | 'clinic' | 'interior' | 'camp'; label: string }[] = [
    { id: 'all', label: lang === 'hi' ? 'सभी फोटो' : 'All Photos' },
    { id: 'clinic', label: lang === 'hi' ? 'अस्पताल परिसर' : 'Hospital Exterior' },
    { id: 'interior', label: lang === 'hi' ? 'OPD व जाँच कक्ष' : 'OPD & Lab Rooms' },
    { id: 'camp', label: lang === 'hi' ? 'स्वास्थ्य कैंप' : 'Health Camps' },
  ];

  const categoryLabel = (cat: string) => {
    if (lang === 'hi') {
      if (cat === 'clinic') return 'अस्पताल परिसर';
      if (cat === 'interior') return 'OPD व जाँच कक्ष';
      return 'स्वास्थ्य कैंप';
    }
    if (cat === 'clinic') return 'Hospital';
    if (cat === 'interior') return 'OPD & Lab';
    return 'Health Camp';
  };

  return (
    <section id="gallery" className="border-t border-slate-200 bg-[#F4F6F8] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-300 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
              <Camera className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'अस्पताल व कैंप फोटो' : 'Hospital Facility & Community Camps'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
              {lang === 'hi'
                ? 'हमारा मनीगाछी अस्पताल, जाँच कक्ष व स्वास्थ्य कैंप'
                : 'Inside Healton Orthopedics Center'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                  filter === tab.id
                    ? 'bg-[#0B2545] text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B2545]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Institutional Photo Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isFeatured = filter === 'all' && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`hospital-card group relative overflow-hidden rounded-xl p-2 text-left ${
                  isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-lg bg-slate-100 ${
                    isFeatured ? 'h-64 sm:h-80' : 'h-56 sm:h-60'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={t(item.caption)}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded bg-[#0B2545]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    {categoryLabel(item.category)}
                  </span>
                  <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded bg-white/95 text-[#0B2545] opacity-0 shadow-sm transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="px-1.5 pt-2.5 pb-1">
                  <p className="text-xs font-bold text-[#0B2545] sm:text-sm">
                    {t(item.caption)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Official Social Media Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
              {lang === 'hi' ? 'सोशल मीडिया पर जुड़ें' : 'Official Social Updates'}
            </div>
            <h3 className="mt-0.5 font-display text-base font-extrabold text-[#0B2545] sm:text-lg">
              {lang === 'hi'
                ? 'स्वास्थ्य कैंप, हड्डी व रीढ़ देखभाल की जानकारी के लिए @healtonhospital फॉलो करें'
                : 'Follow @healtonhospital for Health Camps, OPD Notices & Bone/Spine Tips'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2545] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0E5A8A]"
            >
              Instagram (@healtonhospital)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B2545] transition hover:border-[#0B2545] hover:bg-slate-50"
            >
              Facebook Page
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && items[selectedIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/75 p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute right-6 top-6 z-10 rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-50"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={items[selectedIdx].src}
              alt={t(items[selectedIdx].caption)}
              className="max-h-[75vh] w-full rounded-lg bg-slate-100 object-contain"
            />
            <div className="mt-3 flex items-center justify-between px-1">
              <span className="text-sm font-bold text-[#0B2545]">
                {t(items[selectedIdx].caption)}
              </span>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {selectedIdx + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
