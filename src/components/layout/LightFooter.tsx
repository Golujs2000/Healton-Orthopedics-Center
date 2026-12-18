import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, Stethoscope } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function LightFooter() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath, switchLanguage } = useLanguage();

  if (!store) return null;
  const { config, services } = store;

  return (
    <footer className="no-print border-t border-slate-200 bg-[#F1F5F9] text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base font-bold text-slate-900">
                {t(config.clinicName)}
              </div>
              <div className="text-xs text-teal-700">
                {lang === 'hi' ? 'सुपर स्पेशियलिटी पॉलीक्लिनिक' : 'Super Speciality Polyclinic'}
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {t(config.subTitle)}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                lang === 'en'
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              English Site
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('hi')}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                lang === 'hi'
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              हिंदी वेबसाइट
            </button>
          </div>
        </div>

        {/* Departments */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-900">
            {lang === 'hi' ? 'प्रमुख विभाग' : 'Departments'}
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {services
              .filter((s) => s.active)
              .slice(0, 6)
              .map((s) => (
                <li key={s.id}>
                  <a
                    href={`${localizedPath('/')}#departments`}
                    className="text-slate-600 hover:text-sky-700 hover:underline"
                  >
                    {t(s.name)}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-900">
            {lang === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to={localizedPath('/about')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'हमारे बारे में (About)' : 'About Our Clinic'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/contact')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'संपर्क एवं पता (Contact)' : 'Contact & Directions'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/book-appointment')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'व्हाट्सएप परामर्श बुक करें' : 'Book WhatsApp Consultation'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/my-appointments')} className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'मेरी बुकिंग एवं टोकन पर्ची' : 'My Bookings & Token Slips'}
              </Link>
            </li>
            <li>
              <Link to="/admin" className="text-slate-600 hover:text-sky-700">
                {lang === 'hi' ? 'क्लिनिक एडमिन पोर्टल' : 'Clinic Admin Portal'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-900">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Contact & Location'}
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
              <span>{t(config.address)}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-sky-600" />
              <span>
                {config.phones.map((p, idx) => (
                  <span key={p}>
                    <a href={`tel:+91${p}`} className="font-semibold text-slate-900 hover:text-sky-700">
                      {p}
                    </a>
                    {idx < config.phones.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-sky-600" />
              <a href={`mailto:${config.email}`} className="hover:text-sky-700">
                {config.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{t(config.opdHours)}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {t(config.clinicName)} — Manigachhi, Darbhanga, Bihar 847422.{' '}
        {lang === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
      </div>
    </footer>
  );
}
