import { Link } from 'react-router-dom';
import { Award, CalendarCheck, CheckCircle, Clock, ShieldCheck } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function DoctorSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const leadDoctor = store.doctors.find((d) => d.isLead) || store.doctors[0];

  return (
    <section
      id="doctor"
      className="border-y border-slate-200 bg-gradient-to-b from-sky-50/70 to-white py-14 sm:py-18"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-12">
        {/* Clinic + Doctor Photo Pair */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <img
              src={leadDoctor.photo}
              alt={t(leadDoctor.name)}
              className="h-72 w-full rounded-xl object-cover object-top"
            />
            <div className="p-2.5 text-center">
              <div className="font-display text-sm font-bold text-slate-900">
                {t(leadDoctor.name)}
              </div>
              <div className="text-xs font-medium text-sky-700">
                {t(leadDoctor.qualifications)}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <img
              src="/images/clinic-exterior-wide.jpg"
              alt="Healton Ortho Clinic Exterior Manigachhi"
              className="h-72 w-full rounded-xl object-cover"
            />
            <div className="p-2.5 text-center">
              <div className="font-display text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'हिल्टन ऑर्थो क्लिनिक, मनीगाछी' : 'Healton Clinic, Manigachhi'}
              </div>
              <div className="text-xs font-medium text-teal-700">
                {lang === 'hi'
                  ? 'सरस्वती विद्या मंदिर के सामने'
                  : 'Opp. Saraswati Vidya Mandir'}
              </div>
            </div>
          </div>
        </div>

        {/* Doctor Details */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
            <Award className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'प्रमुख विशेषज्ञ चिकित्सक' : 'Lead Orthopedic Specialist'}
          </div>

          <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {t(leadDoctor.name)} —{' '}
            <span className="text-sky-600">{t(leadDoctor.qualifications)}</span>
          </h2>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {t(leadDoctor.role)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t(leadDoctor.bio)}
          </p>

          <div className="mt-5 rounded-xl border border-sky-100 bg-sky-50/70 p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-sky-800">
              {lang === 'hi' ? 'प्रमुख विशेषज्ञता' : 'Core Specializations'}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-slate-900">
              {t(leadDoctor.specializations)}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-700">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 text-teal-600" />
                {t(leadDoctor.opdHours)}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 text-sky-600" />
                {lang === 'hi' ? 'एक्स-रे रिपोर्ट परामर्श' : 'Same-Day X-Ray & Lab Review'}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-sky-700"
            >
              <CalendarCheck className="h-4 w-4" />
              {lang === 'hi'
                ? 'डॉ० पवन कुमार से परामर्श बुक करें'
                : 'Book Consultation with Dr. Pawan Kumar'}
            </Link>
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900">
              <CheckCircle className="h-4 w-4 text-amber-600" />
              {lang === 'hi'
                ? 'माइनर ओटी एवं स्टील इम्प्लांट सुविधा'
                : 'Minor OT & Implant Fixation/Removal'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
