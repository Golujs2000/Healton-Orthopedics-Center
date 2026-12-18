import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  Globe,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function Navbar() {
  const { store } = useClinicStore();
  const { lang, t, switchLanguage, localizedPath } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  if (!store) return null;
  const { config } = store;

  const isAdmin = location.pathname.startsWith('/admin');

  const navLinks = [
    {
      label: lang === 'hi' ? 'होम' : 'Home',
      to: localizedPath('/'),
    },
    {
      label: lang === 'hi' ? 'विभाग एवं सेवाएँ' : 'Departments',
      to: `${localizedPath('/')}#departments`,
    },
    {
      label: lang === 'hi' ? 'डॉ० पवन कुमार' : 'Dr. Pawan Kumar',
      to: `${localizedPath('/')}#doctor`,
    },
    {
      label: lang === 'hi' ? 'गैलरी' : 'Gallery',
      to: `${localizedPath('/')}#gallery`,
    },
    {
      label: lang === 'hi' ? 'मेरे अपॉइंटमेंट' : 'My Bookings',
      to: localizedPath('/my-appointments'),
    },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Top Announcement Bar */}
      {config.announcementEnabled && (
        <div className="bg-sky-600 px-3 py-1.5 text-center text-xs font-medium text-white sm:text-sm">
          <div className="mx-auto max-w-7xl truncate">{t(config.announcementText)}</div>
        </div>
      )}

      {/* Utility Strip */}
      <div className="hidden border-b border-slate-100 bg-sky-50/70 px-4 py-1.5 text-xs text-slate-700 md:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-sky-600" />
              {t(config.address)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Clock className="h-3.5 w-3.5 text-teal-600" />
              {t(config.opdHours)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${config.email}`}
              className="inline-flex items-center gap-1 text-slate-600 hover:text-sky-700"
            >
              <Mail className="h-3.5 w-3.5 text-sky-600" />
              {config.email}
            </a>
            <div className="flex items-center gap-2 font-semibold text-sky-700">
              <Phone className="h-3.5 w-3.5" />
              {config.phones.map((p, idx) => (
                <span key={p} className="inline-flex items-center">
                  <a href={`tel:+91${p}`} className="hover:underline">
                    {p}
                  </a>
                  {idx < config.phones.length - 1 && (
                    <span className="mx-1 text-slate-400">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link
          to={localizedPath('/')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-base font-bold leading-tight text-slate-900 sm:text-lg">
              {t(config.clinicName)}
            </div>
            <div className="text-[11px] font-medium text-teal-700 sm:text-xs">
              {lang === 'hi'
                ? 'डॉ० पवन कुमार (MS ऑर्थो) • डॉ लाल पैथलैब्स केंद्र'
                : 'Dr. Pawan Kumar (MS Ortho) • Dr. Lal PathLabs Centre'}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.to}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-sky-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Route Switcher */}
          {!isAdmin && (
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => switchLanguage('en')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 transition ${
                  lang === 'en'
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLanguage('hi')}
                className={`rounded-md px-2.5 py-1.5 transition ${
                  lang === 'hi'
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिंदी
              </button>
            </div>
          )}

          <Link
            to="/admin"
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            title="Clinic Admin Panel"
          >
            <ShieldCheck className="h-4 w-4 text-sky-600" />
            Admin
          </Link>

          <Link
            to={localizedPath('/book-appointment')}
            className="hidden items-center gap-1.5 rounded-lg bg-green-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-green-700 sm:inline-flex sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4" />
            {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Appointment'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
              >
                {item.label}
              </a>
            ))}
            <div className="my-1 border-t border-slate-100 pt-2 flex flex-wrap gap-2">
              <Link
                to={localizedPath('/book-appointment')}
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-center text-sm font-semibold text-white"
              >
                {lang === 'hi' ? 'व्हाट्सएप अपॉइंटमेंट' : 'Book via WhatsApp'}
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
