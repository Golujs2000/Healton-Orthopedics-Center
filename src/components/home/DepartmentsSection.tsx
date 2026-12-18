import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Check,
  Droplets,
  FlaskConical,
  HeartHandshake,
  ScanLine,
  ShieldPlus,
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

const accentStyles: Record<
  DepartmentService['accentColor'],
  { bg: string; iconBg: string; iconText: string; badge: string }
> = {
  sky: {
    bg: 'hover:border-sky-300',
    iconBg: 'bg-sky-50 border-sky-100',
    iconText: 'text-sky-600',
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  teal: {
    bg: 'hover:border-teal-300',
    iconBg: 'bg-teal-50 border-teal-100',
    iconText: 'text-teal-600',
    badge: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  rose: {
    bg: 'hover:border-rose-300',
    iconBg: 'bg-rose-50 border-rose-100',
    iconText: 'text-rose-600',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  amber: {
    bg: 'hover:border-amber-300',
    iconBg: 'bg-amber-50 border-amber-100',
    iconText: 'text-amber-600',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  indigo: {
    bg: 'hover:border-indigo-300',
    iconBg: 'bg-indigo-50 border-indigo-100',
    iconText: 'text-indigo-600',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  emerald: {
    bg: 'hover:border-emerald-300',
    iconBg: 'bg-emerald-50 border-emerald-100',
    iconText: 'text-emerald-600',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  violet: {
    bg: 'hover:border-violet-300',
    iconBg: 'bg-violet-50 border-violet-100',
    iconText: 'text-violet-600',
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
  },
};

export function DepartmentsSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();
  const navigate = useNavigate();

  if (!store) return null;
  const activeServices = store.services.filter((s) => s.active);

  const handleBookDept = (deptId: string) => {
    navigate(`${localizedPath('/book-appointment')}?dept=${encodeURIComponent(deptId)}`);
  };

  return (
    <section id="departments" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-700">
            {lang === 'hi' ? 'विशेषज्ञ विभाग एवं सुविधाएँ' : 'Specialties & Diagnostic Services'}
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {lang === 'hi'
              ? 'एक ही छत के नीचे सभी प्रमुख चिकित्सा एवं जाँच विभाग'
              : 'Comprehensive Polyclinic, Orthopedic & Diagnostic Departments'}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            {lang === 'hi'
              ? 'ऑर्थोपेडिक्स, स्त्री एवं प्रसूति रोग (Obs & Gynae), बाल रोग (Pediatrics), जेनरल मेडिसिन, यूरोलॉजी, फिजियोथेरेपी एवं डॉ लाल पैथलैब्स जाँच।'
              : 'Specialized OPD & diagnostic care covering Orthopedics, Trauma, Obs & Gynae, Pediatrics, General Medicine, Urology, Physiotherapy, X-Ray/USG & Dr. Lal PathLabs.'}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeServices.map((service) => {
            const Icon = iconMap[service.icon] || Stethoscope;
            const style = accentStyles[service.accentColor] || accentStyles.sky;

            return (
              <div
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:shadow-md ${style.bg}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconBg} ${style.iconText}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                    >
                      {t(service.shortTag)}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {t(service.name)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(service.description)}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                    {service.highlights[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <span className="text-xs font-medium text-slate-500">
                    {service.opdSchedule ? t(service.opdSchedule) : 'Daily OPD'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleBookDept(service.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 transition hover:bg-sky-600 hover:text-white"
                  >
                    {lang === 'hi' ? 'परामर्श बुक करें' : 'Book OPD'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
