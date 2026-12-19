import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function GallerySection() {
  const { store } = useClinicStore();
  const { lang } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (!store) return null;

  // Strictly REAL Manigachhi clinic & camp photographs (no stock/AI/broken images, no B&W pamphlet)
  const cards = [
    {
      src: '/images/clinic-exterior-wide.jpg',
      title: lang === 'hi' ? 'अस्पताल का बाहरी परिसर' : 'Hospital Exterior & Entrance',
      desc:
        lang === 'hi'
          ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने मुख्य सड़क पर पहुँच।'
          : 'Main-road access at Mithila Chowk, opposite Saraswati Vidya Mandir.',
    },
    {
      src: '/images/clinic-exterior-signage.jpg',
      title: lang === 'hi' ? 'Dr Lal PathLabs व जाँच विंग' : 'Dr Lal PathLabs & Diagnostic Wing',
      desc:
        lang === 'hi'
          ? 'अधिकृत ब्लड सैंपल कलेक्शन, डिजिटल X-Ray, ECG व डे-केयर।'
          : 'Authorised sample collection centre, Digital X-Ray, ECG & Day-Care.',
    },
    {
      src: '/images/clinic-interior-1.jpg',
      title: lang === 'hi' ? 'मरीज प्रतीक्षालय व रिसेप्शन' : 'Waiting Area & Consultation Desk',
      desc:
        lang === 'hi'
          ? 'स्वच्छ प्रतीक्षालय, रिसेप्शन और शांत परामर्श वातावरण।'
          : 'Clean seating area, reception desk, and calm patient environment.',
    },
    {
      src: '/images/health-camp-2.jpg',
      title: lang === 'hi' ? 'सामुदायिक स्वास्थ्य जाँच कैंप' : 'Community Health Checkup Camp',
      desc:
        lang === 'hi'
          ? 'मनीगाछी और आसपास के परिवारों के लिए नियमित स्वास्थ्य शिविर।'
          : 'Regular diagnostic and consultation outreach camps in Manigachhi.',
    },
  ];

  return (
    <section className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
          <span className="h-0.5 w-6 bg-[#0B7A4B]" />
          <span>{lang === 'hi' ? 'परिसर एवं सुविधाएँ' : 'Campus & Infrastructure'}</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
          {lang === 'hi'
            ? 'हिल्टन ऑर्थोपेडिक्स सेंटर — स्वच्छ एवं सुगम परिसर'
            : 'Inside Healton Center — Clean Clinical Spaces'}
        </h2>
        <p className="mt-1.5 text-sm text-[#4A5568]">
          {lang === 'hi'
            ? 'स्वच्छता, सुविधा और मरीजों के आराम को ध्यान में रखकर तैयार।'
            : 'Thoughtfully organized spaces prioritizing hygiene, accessibility, and patient comfort.'}
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, idx) => (
            <button
              key={card.src}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="pdf-card group overflow-hidden rounded-xl text-left"
            >
              <div className="relative overflow-hidden bg-[#E5E9F0]">
                <img
                  src={card.src}
                  alt={card.title}
                  className="aspect-[16/11] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded bg-white/95 text-[#0A224E] shadow-sm">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-extrabold text-[#0A224E]">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {card.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedIdx !== null && cards[selectedIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A224E]/75 p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute right-6 top-6 z-10 rounded-lg border border-[#E5E9F0] bg-white p-1.5 text-[#0A224E] hover:bg-[#F6F8FB]"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={cards[selectedIdx].src}
              alt={cards[selectedIdx].title}
              className="max-h-[72vh] w-full rounded-xl bg-[#F6F8FB] object-contain"
            />
            <div className="mt-3 flex items-center justify-between px-1 text-xs">
              <span className="font-bold text-[#0A224E]">
                {cards[selectedIdx].title}
              </span>
              <span className="text-[#64748B] tabular-nums">
                {selectedIdx + 1} / {cards.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
