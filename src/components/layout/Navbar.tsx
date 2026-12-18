import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  Globe,
  Menu,
  Phone,
  Stethoscope,
  X,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function Navbar() {
  const { store } = useClinicStore();
  const { lang, t, switchLanguage, localizedPath } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const location = useLocation();

  if (!store) return null;
  const { config } = store;

  const isAdmin = location.pathname.startsWith('/admin');

  const navLinks = [
    {
      label: lang === 'hi' ? 'होम' : 'Home',
      to: localizedPath('/'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'हमारे बारे में' : 'About',
      to: localizedPath('/about'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'विभाग' : 'Departments',
      to: `${localizedPath('/')}#departments`,
      isAnchor: true,
    },
    {
      label: lang === 'hi' ? 'संपर्क' : 'Contact',
      to: localizedPath('/contact'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'मेरी बुकिंग' : 'My Bookings',
      to: localizedPath('/my-appointments'),
      isAnchor: false,
    },
  ];

  return (
    <>
      {/* Slim, non-sticky, dismissible notice */}
      {config.announcementEnabled && !bannerDismissed && !isAdmin && (
        <div className="no-print border-b border-sky-100 bg-sky-50 px-4 py-1.5 text-center text-xs font-medium text-sky-900">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
            <span className="flex-1 truncate">{t(config.announcementText)}</span>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="rounded p-0.5 text-sky-700 hover:bg-sky-100"
              aria-label="Dismiss announcement"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Single compact sticky navigation bar */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <Link
            to={localizedPath('/')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold leading-tight text-slate-900 sm:text-base">
                {t(config.clinicName)}
              </div>
              <div className="text-[11px] font-medium text-teal-700">
                {lang === 'hi'
                  ? 'डॉ० पवन कुमार (MS ऑर्थो) • मनीगाछी'
                  : 'Dr. Pawan Kumar (MS Ortho) • Manigachhi'}
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-5 lg:flex">
            {navLinks.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.to}
                  className="text-sm font-medium text-slate-700 transition-colors hover:text-sky-600"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-sm font-medium text-slate-700 transition-colors hover:text-sky-600"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:+91${config.phones[0]}`}
              className="hidden items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {config.phones[0]}
            </a>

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
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition ${
                    lang === 'en'
                      ? 'bg-white text-sky-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Globe className="h-3 w-3" />
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => switchLanguage('hi')}
                  className={`rounded-md px-2 py-1 transition ${
                    lang === 'hi'
                      ? 'bg-white text-sky-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            )}

            <Link
              to={localizedPath('/book-appointment')}
              className="hidden items-center gap-1.5 rounded-lg bg-green-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-green-700 sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" />
              {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="mt-1 flex flex-wrap gap-2 border-t border-slate-100 pt-2">
                <Link
                  to={localizedPath('/book-appointment')}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  {lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'Book via WhatsApp'}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
