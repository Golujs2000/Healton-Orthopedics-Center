import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  Globe,
  Menu,
  PhoneCall,
  Sparkles,
  X,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function BrandMark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-12 w-12 rounded-2xl' : 'h-10 w-10 rounded-xl';
  return (
    <div
      className={`relative flex ${box} shrink-0 items-center justify-center bg-gradient-to-br from-sky-600 via-sky-500 to-teal-500 text-white shadow-md ring-2 ring-sky-100`}
    >
      {/* Bespoke Medical Cross + Orthopedic Spine Alignment Emblem */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          d="M13 5.5C13 4.67 13.67 4 14.5 4h3C18.33 4 19 4.67 19 5.5V13h7.5c.83 0 1.5.67 1.5 1.5v3c0 .83-.67 1.5-1.5 1.5H19v7.5c0 .83-.67 1.5-1.5 1.5h-3c-.83 0-1.5-.67-1.5-1.5V19H5.5C4.67 19 4 18.33 4 17.5v-3C4 13.67 4.67 13 5.5 13H13V5.5Z"
          fill="white"
          fillOpacity="0.22"
        />
        <circle cx="16" cy="9" r="2.1" fill="white" />
        <circle cx="16" cy="16" r="2.5" fill="white" />
        <circle cx="16" cy="23" r="2.1" fill="white" />
        <path
          d="M11.5 12.5C13 11.7 19 11.7 20.5 12.5M11.5 19.5C13 20.3 19 20.3 20.5 19.5"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function Navbar() {
  const { store } = useClinicStore();
  const { lang, switchLanguage, localizedPath } = useLanguage();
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
      label: lang === 'hi' ? 'हमारे बारे में' : 'About Us',
      to: localizedPath('/about'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'विभाग एवं सेवाएँ' : 'Specialties',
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

  const isActive = (to: string, isAnchor: boolean) => {
    if (isAnchor) return false;
    return location.pathname === to;
  };

  return (
    <>
      {/* Optional Ultra-Slim Light Pill Announcement */}
      {config.announcementEnabled && !bannerDismissed && !isAdmin && (
        <div className="no-print border-b border-sky-100/80 bg-gradient-to-r from-sky-50 via-teal-50/60 to-sky-50 px-4 py-1.5 text-xs text-slate-700">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <div className="flex flex-1 items-center justify-center gap-2 truncate font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-2.5 w-2.5" />
                {lang === 'hi' ? 'ओपीडी सूचना' : 'OPD Live'}
              </span>
              <span className="truncate text-slate-800">
                {config.announcementText[lang]}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="rounded-full p-1 text-slate-400 transition hover:bg-white hover:text-slate-700"
              aria-label="Dismiss announcement"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Refined Single Sticky Glass Header */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link
            to={localizedPath('/')}
            className="group flex items-center gap-3 text-left"
          >
            <BrandMark />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base font-extrabold tracking-tight text-slate-900 transition group-hover:text-sky-700 sm:text-lg">
                  {lang === 'hi' ? 'हिल्टन ऑर्थोपेडिक्स सेंटर' : 'Healton Orthopedics'}
                </span>
                <span className="hidden rounded-md border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal-700 sm:inline-block">
                  {lang === 'hi' ? 'पॉलीक्लिनिक' : 'Center'}
                </span>
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                {lang === 'hi'
                  ? 'डॉ० पवन कुमार (MS ऑर्थो) • मनीगाछी, दरभंगा'
                  : 'Dr. Pawan Kumar (MS Ortho) • Manigachhi'}
              </div>
            </div>
          </Link>

          {/* Desktop Nav Pills */}
          <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 lg:flex">
            {navLinks.map((item) => {
              const active = isActive(item.to, item.isAnchor);
              const cls = `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-white text-sky-700 shadow-xs ring-1 ring-slate-200/70'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`;
              return item.isAnchor ? (
                <a key={item.label} href={item.to} className={cls}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.label} to={item.to} className={cls}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:+91${config.phones[0]}`}
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-2xs transition hover:border-sky-300 hover:text-sky-700 xl:inline-flex"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                <PhoneCall className="h-3 w-3" />
              </span>
              {config.phones[0]}
            </a>

            {/* Language Switcher Pill */}
            {!isAdmin && (
              <div
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100/90 p-0.5 text-xs font-bold"
                role="group"
                aria-label="Language Switcher"
              >
                <button
                  type="button"
                  onClick={() => switchLanguage('en')}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                    lang === 'en'
                      ? 'bg-white text-sky-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Globe className="h-3 w-3" />
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => switchLanguage('hi')}
                  className={`rounded-full px-2.5 py-1 transition ${
                    lang === 'hi'
                      ? 'bg-white text-sky-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            )}

            <Link
              to={localizedPath('/book-appointment')}
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 px-4 py-2 text-xs font-bold text-white shadow-sm ring-1 ring-emerald-700/10 transition hover:from-emerald-700 hover:to-green-700 hover:shadow-md sm:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-slate-200/80 bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <a
                  href={`tel:+91${config.phones[0]}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs font-bold text-sky-700"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  {config.phones[0]}
                </a>
                <Link
                  to={localizedPath('/book-appointment')}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white"
                >
                  <CalendarCheck className="h-3.5 w-3.5" />
                  {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Online'}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
