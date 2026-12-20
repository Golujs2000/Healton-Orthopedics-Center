import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { DEPARTMENT_PAGES } from '../../data/departmentPages';
import { BrandMark } from './Navbar';

const DEFAULT_FACEBOOK = 'https://www.facebook.com/profile.php?id=61597988901064';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/healtonhospital/';

export function LightFooter() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const { config } = store;
  const facebookUrl = config.socialLinks?.facebook || DEFAULT_FACEBOOK;
  const instagramUrl = config.socialLinks?.instagram || DEFAULT_INSTAGRAM;

  return (
    <footer className="no-print border-t-2 border-[#0A224E] bg-[#F6F8FB] text-[#4A5568]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandMark size="md" />
            <div className="leading-tight">
              <div className="text-sm font-extrabold uppercase tracking-tight text-[#0A224E]">
                {t(config.clinicName)}
              </div>
              <div className="text-[11px] font-bold text-[#0B7A4B]">
                {lang === 'hi'
                  ? 'हिल्टन हॉस्पिटल की एक शाखा'
                  : 'A Branch of Healton Hospital'}
              </div>
              <div className="text-[10px] font-medium text-[#64748B]">
                {lang === 'hi'
                  ? 'हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी हॉस्पिटल'
                  : 'Orthopaedics, Spine & Multi-Speciality'}
              </div>
            </div>
          </div>

          <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#4A5568] sm:text-sm">
            {lang === 'hi'
              ? 'मिथिला चौक, मनीगाछी, दरभंगा में भरोसेमंद हड्डी, रीढ़, ट्रॉमा, परिवार OPD और Dr. Lal PathLabs जाँच सेवा।'
              : 'Dedicated to ethical, accessible Orthopaedics, Spine, Trauma, and Multi-Speciality healthcare in Manigachhi, Darbhanga.'}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded border border-[#E5E9F0] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0A224E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0B7A4B]" />
            Dr. Lal PathLabs Authorised Centre
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-[#E5E9F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0A224E] transition hover:border-[#0A224E]"
            >
              Facebook
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-[#E5E9F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0A224E] transition hover:border-[#0A224E]"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0A224E]">
            {lang === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-xs font-medium sm:text-sm">
            <li>
              <Link to={localizedPath('/')} className="hover:text-[#0B7A4B]">
                {lang === 'hi' ? 'होम' : 'Home'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/about')} className="hover:text-[#0B7A4B]">
                {lang === 'hi' ? 'हमारे बारे में' : 'About Hospital'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/doctors')} className="hover:text-[#0B7A4B]">
                {lang === 'hi' ? 'डॉक्टर' : 'Our Specialists'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/facilities')} className="hover:text-[#0B7A4B]">
                {lang === 'hi' ? 'सुविधाएँ व लैब' : 'Facilities & Labs'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/book-appointment')} className="hover:text-[#0B7A4B]">
                {lang === 'hi' ? 'OPD बुक करें' : 'Book Appointment'}
              </Link>
            </li>
            <li>
              <Link to={localizedPath('/contact')} className="hover:text-[#0B7A4B]">
                {lang === 'hi' ? 'संपर्क एवं मैप' : 'Contact & Directions'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Core Specialities */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0A224E]">
            {lang === 'hi' ? 'प्रमुख विभाग' : 'Core Specialities'}
          </h4>
          <ul className="mt-4 space-y-2.5 text-xs font-medium sm:text-sm">
            {DEPARTMENT_PAGES.slice(0, 7).map((d) => (
              <li key={d.slug}>
                <Link
                  to={localizedPath(`/departments/${d.slug}`)}
                  className="hover:text-[#0B7A4B]"
                >
                  {d.shortTitle[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Reach Us */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0A224E]">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Reach Us'}
          </h4>
          <ul className="mt-4 space-y-3 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <div className="font-bold text-[#0A224E] tabular-nums">
                {config.phones.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="block hover:text-[#0B7A4B]">
                    +91 {p}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#0B7A4B]" />
              <a href={`mailto:${config.email}`} className="truncate hover:text-[#0B7A4B]">
                {config.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A224E]" />
              <span>{t(config.address)}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7A4B]" />
              <span>{t(config.opdHours)}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E5E9F0] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#64748B] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {t(config.clinicName)} (
            {lang === 'hi' ? 'हिल्टन हॉस्पिटल की एक शाखा' : 'A Branch of Healton Hospital'}
            ), Manigachhi, Darbhanga, Bihar 847422.
          </span>
          <Link to="/admin" className="underline underline-offset-2 hover:text-[#0A224E]">
            {lang === 'hi' ? 'स्टाफ / एडमिन लॉगिन' : 'Staff / Admin Login'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
