import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  CheckCircle2,
  Clock,
  Droplets,
  FlaskConical,
  HeartHandshake,
  ScanLine,
  ShieldPlus,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import type { DepartmentService } from '../../types/clinic';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bone,
  ShieldPlus,
  HeartHandshake,
  Baby,
  Stethoscope,
  Droplets,
  Activity,
  ScanLine,
  FlaskConical,
};

const accentThemes: Record<
  DepartmentService['accentColor'],
  {
    topBar: string;
    iconWrap: string;
    badge: string;
    btn: string;
  }
> = {
  sky: {
    topBar: 'from-sky-500 to-cyan-500',
    iconWrap: 'bg-sky-50 text-sky-600 ring-sky-100',
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    btn: 'bg-sky-50 text-sky-700 group-hover:bg-sky-600 group-hover:text-white',
  },
  indigo: {
    topBar: 'from-indigo-500 to-sky-500',
    iconWrap: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    btn: 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white',
  },
  rose: {
    topBar: 'from-rose-500 to-pink-500',
    iconWrap: 'bg-rose-50 text-rose-600 ring-rose-100',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    btn: 'bg-rose-50 text-rose-700 group-hover:bg-rose-600 group-hover:text-white',
  },
  amber: {
    topBar: 'from-amber-500 to-orange-400',
    iconWrap: 'bg-amber-50 text-amber-600 ring-amber-100',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    btn: 'bg-amber-50 text-amber-800 group-hover:bg-amber-600 group-hover:text-white',
  },
  emerald: {
    topBar: 'from-emerald-500 to-teal-500',
    iconWrap: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    btn: 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
  },
  violet: {
    topBar: 'from-violet-500 to-indigo-500',
    iconWrap: 'bg-violet-50 text-violet-600 ring-violet-100',
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
    btn: 'bg-violet-50 text-violet-700 group-hover:bg-violet-600 group-hover:text-white',
  },
  teal: {
    topBar: 'from-teal-500 to-emerald-500',
    iconWrap: 'bg-teal-50 text-teal-600 ring-teal-100',
    badge: 'bg-teal-50 text-teal-700 border-teal-200',
    btn: 'bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white',
  },
};

type CategoryKey = 'all' | 'ortho' | 'family' | 'medicine' | 'diagnostics';

const CATEGORY_MAP: Record<CategoryKey, string[]> = {
  all: [],
  ortho: ['orthopedics-spine', 'trauma-plaster-ot', 'physiotherapy'],
  family: ['obs-gynae', 'pediatrics'],
  medicine: ['general-medicine', 'urology'],
  diagnostics: ['modern-diagnostics', 'lal-pathlabs'],
};

export function DepartmentsSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();
  const navigate = useNavigate();
  const [category, setCategory] = useState<CategoryKey>('all');

  if (!store) return null;
  const activeServices = store.services.filter((s) => s.active);

  const visibleServices =
    category === 'all'
      ? activeServices
      : activeServices.filter((s) => CATEGORY_MAP[category].includes(s.id));

  const categories: { id: CategoryKey; label: string }[] =
    lang === 'hi'
      ? [
          { id: 'all', label: 'सभी 9 विभाग' },
          { id: 'ortho', label: 'हड्डी, ट्रोमा व फिजियो' },
          { id: 'family', label: 'स्त्री-प्रसूति व बाल रोग' },
          { id: 'medicine', label: 'मेडिसिन व यूरोलॉजी' },
          { id: 'diagnostics', label: 'एक्स-रे व डॉ लाल पैथलैब्स' },
        ]
      : [
          { id: 'all', label: 'All 9 Specialties' },
          { id: 'ortho', label: 'Ortho, Trauma & Physio' },
          { id: 'family', label: 'Obs-Gynae & Pediatrics' },
          { id: 'medicine', label: 'Medicine & Urology' },
          { id: 'diagnostics', label: 'X-Ray & PathLabs' },
        ];

  return (
    <section id="departments" className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4">
        {/* Editorial Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'hi'
                ? 'सुपर स्पेशियलिटी पॉलीक्लिनिक'
                : 'Centers of Clinical Excellence'}
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {lang === 'hi'
                ? 'विशेषज्ञ ओपीडी एवं आधुनिक जाँच विभाग'
                : 'Specialized Medical & Diagnostic Departments'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {lang === 'hi'
                ? 'प्रत्येक विभाग में अनुभवी परामर्श, सटीक जाँच और तुरंत व्हाट्सएप टोकन की सुविधा।'
                : 'Select a clinical department below to explore treatments or book an instant OPD consultation token.'}
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/90 bg-slate-50 p-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  category === cat.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Specialty Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const Icon = iconMap[service.icon] || Stethoscope;
            const theme = accentThemes[service.accentColor] || accentThemes.sky;

            return (
              <div
                key={service.id}
                onClick={() =>
                  navigate(
                    `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(
                      service.id
                    )}`
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(
                      `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(
                        service.id
                      )}`
                    );
                  }
                }}
                className="shadow-card-hover group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6"
              >
                {/* Top Gradient Accent Hairline */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${theme.topBar}`}
                />

                <div>
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div
                      className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ring-4 transition-transform duration-300 group-hover:scale-105 ${theme.iconWrap}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-bold ${theme.badge}`}
                    >
                      {t(service.shortTag)}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-extrabold text-slate-900 transition group-hover:text-sky-700">
                    {t(service.name)}
                  </h3>

                  {service.doctorName && (
                    <div className="mt-1 text-xs font-bold text-teal-700">
                      {t(service.doctorName)}
                    </div>
                  )}

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t(service.description)}
                  </p>

                  {/* Clinical Highlights */}
                  <ul className="mt-4 space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
                    {service.highlights[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {service.opdSchedule ? t(service.opdSchedule) : 'Daily OPD'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${theme.btn}`}
                  >
                    {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Token'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Authorised Dr. Lal PathLabs & Digital Imaging Spotlight Banner */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-amber-200/90 bg-gradient-to-r from-amber-50/90 via-white to-sky-50/90 p-6 shadow-sm sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100/80 px-3.5 py-1 text-xs font-extrabold text-amber-950">
                <FlaskConical className="h-3.5 w-3.5 text-amber-700" />
                {lang === 'hi'
                  ? 'डॉ लाल पैथलैब्स अधिकृत कलेक्शन सेंटर + इन-हाउस इमेजिंग'
                  : 'Authorised Dr. Lal PathLabs Centre + Digital Imaging'}
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {lang === 'hi'
                  ? 'ब्लड टेस्ट, फुल-बॉडी पैकेज, डिजिटल एक्स-रे, ईसीजी और अल्ट्रासाउंड'
                  : 'Trusted Pathology & Same-Day Digital X-Ray, ECG & Ultrasound'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {lang === 'hi'
                  ? 'जाँच के लिए बाहर जाने की आवश्यकता नहीं — शुगर, थायराइड, किडनी/लिवर प्रोफाइल, गर्भावस्था ANC जाँच और फ्रैक्चर डिजिटल एक्स-रे की रिपोर्ट सीधे डॉक्टर द्वारा देखी जाती है।'
                  : 'Complete diagnostic accuracy without leaving the clinic — NABL-grade blood & urine panels via Dr. Lal PathLabs alongside high-clarity fracture X-Ray, ECG, and USG reviewed directly by our doctors.'}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-700">
                {(lang === 'hi'
                  ? [
                      'CBC / रक्त जाँच',
                      'शुगर व थायराइड पैनल',
                      'किडनी व लिवर टेस्ट',
                      'गर्भावस्था जाँच पैकेज',
                      'डिजिटल X-Ray',
                      'ECG व अल्ट्रासाउंड (USG)',
                    ]
                  : [
                      'CBC & Complete Blood Count',
                      'Diabetes & Thyroid Profile',
                      'Kidney & Liver Function',
                      'Antenatal ANC Packages',
                      'Digital Fracture X-Ray',
                      'ECG & Ultrasound (USG)',
                    ]
                ).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'सैंपल कलेक्शन समय' : 'Lab & Imaging Timings'}
              </div>
              <div className="font-display text-lg font-extrabold text-slate-900">
                {lang === 'hi'
                  ? 'प्रतिदिन सुबह 7:30 – शाम 7:30'
                  : 'Daily: 7:30 AM – 7:30 PM'}
              </div>
              <p className="text-xs text-slate-500">
                {lang === 'hi'
                  ? 'खाली पेट (Fasting) शुगर व फुल बॉडी सैंपल की सुविधा सुबह 7:30 बजे से।'
                  : 'Morning fasting blood sample collection available from 7:30 AM daily.'}
              </p>
              <Link
                to={`${localizedPath('/book-appointment')}?dept=lal-pathlabs`}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-xs transition hover:bg-amber-400"
              >
                <FlaskConical className="h-4 w-4" />
                {lang === 'hi' ? 'जाँच बुकिंग करें' : 'Book Lab / X-Ray Test'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
