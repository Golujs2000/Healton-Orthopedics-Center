import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  PhoneCall,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandMark } from './Navbar';

export function LightFooter() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath, switchLanguage } = useLanguage();

  if (!store) return null;
  const { config, services } = store;

  return (
    <footer className="no-print border-t border-slate-200/90 bg-gradient-to-b from-white via-sky-50/35 to-slate-100/80 text-slate-700">
      {/* Light Editorial Pre-Footer Callout */}
      <div className="mx-auto max-w-7xl px-4 pt-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-sky-200/80 bg-gradient-to-r from-sky-50 via-white to-teal-50/80 p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="inline-block rounded-full border border-sky-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
              {lang === 'hi' ? 'तुरंत सहायता एवं बुकिंग' : 'Same-Day OPD & Diagnostics'}
            </span>
            <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
              {lang === 'hi'
                ? 'डॉ० पवन कुमार या विशेषज्ञ ओपीडी के लिए अभी टोकन बुक करें'
                : 'Need Orthopedic, Family OPD, or Dr. Lal PathLabs Testing Today?'}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {lang === 'hi'
                ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी • हेल्पलाइन: 9325801907'
                : 'Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi • Helpline: +91 9325801907'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={localizedPath('/book-appointment')}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <CalendarCheck className="h-4 w-4" />
              {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
            </Link>
            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-sky-400 hover:text-sky-700"
            >
              <PhoneCall className="h-4 w-4 text-sky-600" />
              +91 {config.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandMark size="lg" />
            <div>
              <div className="font-display text-lg font-extrabold text-slate-900">
                {t(config.clinicName)}
              </div>
              <div className="text-xs font-semibold text-teal-700">
                {lang === 'hi'
                  ? 'सुपर स्पेशियलिटी पॉलीक्लिनिक एवं डायग्नोस्टिक्स'
                  : 'Super Speciality Polyclinic & Diagnostics'}
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {t(config.subTitle)}
          </p>

          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                lang === 'en'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('hi')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                lang === 'hi'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिंदी वेबसाइट
            </button>
          </div>
        </div>

        {/* Specialties */}
        <div className="lg:col-span-3">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900">
            {lang === 'hi' ? 'प्रमुख विभाग' : 'Clinical Specialties'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services
              .filter((s) => s.active)
              .slice(0, 6)
              .map((s) => (
                <li key={s.id}>
                  <Link
                    to={`${localizedPath('/book-appointment')}?dept=${s.id}`}
                    className="inline-flex items-center gap-1 text-slate-600 transition hover:text-sky-700"
                  >
                    <span>{t(s.name)}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-2">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900">
            {lang === 'hi' ? 'त्वरित लिंक' : 'Patient Links'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to={localizedPath('/about')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'हमारे बारे में' : 'About Clinic'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/contact')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'संपर्क एवं मैप' : 'Contact & Map'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/book-appointment')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/my-appointments')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'मेरी बुकिंग पर्ची' : 'My Token Slips'}
              </Link>
            </li>
            <li>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-sky-700"
              >
                {lang === 'hi' ? 'स्टाफ पोर्टल' : 'Staff Portal'}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-3">
          <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Reach Us'}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
              <span>{t(config.address)}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneCall className="h-4 w-4 shrink-0 text-emerald-600" />
              <div className="font-bold text-slate-900">
                {config.phones.map((p, idx) => (
                  <span key={p}>
                    <a href={`tel:+91${p}`} className="hover:text-sky-700">
                      {p}
                    </a>
                    {idx < config.phones.length - 1 ? ' / ' : ''}
                  </span>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-sky-600" />
              <a href={`mailto:${config.email}`} className="truncate hover:text-sky-700">
                {config.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span className="text-xs leading-relaxed">{t(config.opdHours)}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/80 bg-white/80 px-4 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {t(config.clinicName)} — Manigachhi, Darbhanga, Bihar 847422.
          </span>
          <span>
            {lang === 'hi'
              ? 'आपातकालीन ट्रोमा, ओपीडी एवं डॉ लाल पैथलैब्स अधिकृत केंद्र'
              : 'Orthopedics • Polyclinic OPD • Authorised Dr. Lal PathLabs Centre'}
          </span>
        </div>
      </div>
    </footer>
  );
}
