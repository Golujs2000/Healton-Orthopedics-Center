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

const DEFAULT_FACEBOOK = 'https://www.facebook.com/profile.php?id=61597988901064';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/healtonhospital/';

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.3 4c-2.46 0-4.14 1.5-4.14 4.25v2.35H7.38v3.2h2.78V22h3.34Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LightFooter() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath, switchLanguage } = useLanguage();

  if (!store) return null;
  const { config, services } = store;
  const facebookUrl = config.socialLinks?.facebook || DEFAULT_FACEBOOK;
  const instagramUrl = config.socialLinks?.instagram || DEFAULT_INSTAGRAM;

  return (
    <footer className="no-print bg-[#0B2545] text-slate-200">
      {/* Top Emergency & OPD Action Strip */}
      <div className="border-b border-white/10 bg-[#081B33]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
              {lang === 'hi' ? 'OPD एवं आपातकालीन सहायता डेस्क' : 'Appointments & Emergency Trauma Desk'}
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              {lang === 'hi'
                ? 'डॉ० पवन कुमार (MS ऑर्थो) से दिखाने या जाँच के लिए समय लें'
                : 'Schedule a Consultation or Diagnostic Test Today'}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={localizedPath('/book-appointment')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B6E69] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0d857f]"
            >
              <CalendarCheck className="h-4 w-4" />
              {lang === 'hi' ? 'OPD बुक करें' : 'Book Appointment'}
            </Link>
            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 tabular-nums"
            >
              <PhoneCall className="h-4 w-4 text-amber-300" />
              +91 {config.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Institutional Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand & Social */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandMark size="lg" />
            <div>
              <div className="font-display text-lg font-extrabold text-white">
                {t(config.clinicName)}
              </div>
              <div className="text-xs font-medium text-teal-300">
                {lang === 'hi'
                  ? 'हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी हॉस्पिटल'
                  : 'Orthopaedics, Spine & Multi-Speciality Hospital'}
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {t(config.subTitle)}
          </p>

          {/* Official Social Links */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              <FacebookIcon className="h-3.5 w-3.5 text-sky-300" />
              Facebook
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-rose-300" />
              @healtonhospital
            </a>
          </div>

          <div className="mt-5 inline-flex items-center rounded-lg border border-white/20 bg-[#081B33] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`rounded-md px-3 py-1 transition ${
                lang === 'en' ? 'bg-white text-[#0B2545] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('hi')}
              className={`rounded-md px-3 py-1 transition ${
                lang === 'hi' ? 'bg-white text-[#0B2545] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Clinical Departments */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300">
            {lang === 'hi' ? 'प्रमुख विभाग' : 'Clinical Departments'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services
              .filter((s) => s.active)
              .map((s) => (
                <li key={s.id}>
                  <Link
                    to={`${localizedPath('/book-appointment')}?dept=${s.id}`}
                    className="text-slate-300 transition hover:text-white hover:underline"
                  >
                    {t(s.name)}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        {/* Patient Navigation */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300">
            {lang === 'hi' ? 'त्वरित लिंक' : 'Patient Links'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to={localizedPath('/about')} className="text-slate-300 hover:text-white hover:underline">
                {lang === 'hi' ? 'अस्पताल परिचय' : 'About Hospital'}
              </Link>
            </li>
            <li>
              <a href={`${localizedPath('/')}#ortho-spine`} className="text-slate-300 hover:text-white hover:underline">
                {lang === 'hi' ? 'हड्डी व रीढ़ (Spine)' : 'Ortho & Spine Unit'}
              </a>
            </li>
            <li>
              <a href={`${localizedPath('/')}#diagnostics`} className="text-slate-300 hover:text-white hover:underline">
                {lang === 'hi' ? 'X-Ray व PathLabs' : 'X-Ray & PathLabs'}
              </a>
            </li>
            <li>
              <Link to={localizedPath('/contact')} className="text-slate-300 hover:text-white hover:underline">
                {lang === 'hi' ? 'संपर्क एवं मैप' : 'Contact & Map'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/book-appointment')} className="text-slate-300 hover:text-white hover:underline">
                {lang === 'hi' ? 'OPD बुकिंग' : 'Book Appointment'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/my-appointments')} className="text-slate-300 hover:text-white hover:underline">
                {lang === 'hi' ? 'मेरी बुकिंग पर्ची' : 'My Token Slips'}
              </Link>
            </li>
            <li>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white"
              >
                {lang === 'hi' ? 'स्टाफ पोर्टल' : 'Staff Portal'}
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Address */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-300">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Hospital Address'}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
              <span>{t(config.address)}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneCall className="h-4 w-4 shrink-0 text-amber-300" />
              <div className="font-bold text-white tabular-nums">
                {config.phones.map((p, idx) => (
                  <span key={p}>
                    <a href={`tel:+91${p}`} className="hover:underline">
                      +91 {p}
                    </a>
                    {idx < config.phones.length - 1 ? ' / ' : ''}
                  </span>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-sky-300" />
              <a href={`mailto:${config.email}`} className="truncate hover:text-white hover:underline">
                {config.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
              <span className="text-xs leading-relaxed text-slate-300">{t(config.opdHours)}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#081B33] px-4 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {t(config.clinicName)} — Manigachhi, Darbhanga, Bihar 847422.
          </span>
          <span>
            {lang === 'hi'
              ? 'हड्डी व रीढ़ (Spine) • मल्टी-स्पेशियलिटी OPD • Dr. Lal PathLabs अधिकृत केंद्र'
              : 'Orthopaedics & Spine • Multi-Speciality OPD • Authorised Dr. Lal PathLabs Centre'}
          </span>
        </div>
      </div>
    </footer>
  );
}
