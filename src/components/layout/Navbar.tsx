import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  Globe,
  MapPin,
  Menu,
  PhoneCall,
  X,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

const DEFAULT_FACEBOOK = 'https://www.facebook.com/profile.php?id=61597988901064';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/healtonhospital/';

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

function FacebookIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.3 4c-2.46 0-4.14 1.5-4.14 4.25v2.35H7.38v3.2h2.78V22h3.34Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Navbar() {
  const { store } = useClinicStore();
  const { lang, switchLanguage, localizedPath } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  if (!store) return null;
  const { config } = store;

  const isAdmin = location.pathname.startsWith('/admin');
  const facebookUrl = config.socialLinks?.facebook || DEFAULT_FACEBOOK;
  const instagramUrl = config.socialLinks?.instagram || DEFAULT_INSTAGRAM;

  const navLinks = [
    {
      label: lang === 'hi' ? 'होम' : 'Home',
      to: localizedPath('/'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'हड्डी व रीढ़ (Spine)' : 'Ortho & Spine',
      to: `${localizedPath('/')}#ortho-spine`,
      isAnchor: true,
    },
    {
      label: lang === 'hi' ? 'सभी विभाग' : 'Specialities',
      to: `${localizedPath('/')}#departments`,
      isAnchor: true,
    },
    {
      label: lang === 'hi' ? 'डॉक्टर' : 'Doctors',
      to: `${localizedPath('/')}#doctor`,
      isAnchor: true,
    },
    {
      label: lang === 'hi' ? 'जाँच व लैब' : 'Diagnostics',
      to: `${localizedPath('/')}#diagnostics`,
      isAnchor: true,
    },
    {
      label: lang === 'hi' ? 'हमारे बारे में' : 'About',
      to: localizedPath('/about'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'संपर्क' : 'Contact',
      to: localizedPath('/contact'),
      isAnchor: false,
    },
    {
      label: lang === 'hi' ? 'मेरी बुकिंग' : 'My Tokens',
      to: localizedPath('/my-appointments'),
      isAnchor: false,
    },
  ];

  const isActive = (to: string, isAnchor: boolean) => {
    if (isAnchor) return false;
    return location.pathname === to;
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-white shadow-hospital-sm">
      {/* Tier 1: Institutional Utility Top Bar */}
      {!isAdmin && (
        <div className="bg-[#0B2545] text-slate-100">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:text-xs">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={`tel:+91${config.phones[0]}`}
                className="inline-flex items-center gap-1.5 font-bold text-white transition hover:text-amber-300 tabular-nums"
              >
                <span className="inline-flex items-center rounded bg-[#B91C1C] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                  {lang === 'hi' ? 'इमरजेंसी / OPD' : 'Emergency & OPD'}
                </span>
                <PhoneCall className="h-3 w-3 text-amber-300" />
                <span>+91 {config.phones[0]}</span>
              </a>
              <span className="hidden items-center gap-1 text-slate-300 md:inline-flex">
                <Clock className="h-3 w-3 text-teal-300" />
                {lang === 'hi' ? 'प्रतिदिन सुबह 9:00 – शाम 8:00' : 'Open Daily: 9:00 AM – 8:00 PM'}
              </span>
              <span className="hidden items-center gap-1 text-slate-300 lg:inline-flex">
                <MapPin className="h-3 w-3 text-sky-300" />
                {lang === 'hi' ? 'मिथिला चौक, मनीगाछी, दरभंगा' : 'Mithila Chowk, Manigachhi, Darbhanga'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Social Channels */}
              <div className="hidden items-center gap-2 border-r border-white/20 pr-3 sm:flex">
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Healton Hospital on Facebook"
                  className="text-slate-300 transition hover:text-white"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Healton Hospital on Instagram"
                  className="text-slate-300 transition hover:text-white"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Language Switcher — English Primary */}
              <div
                className="inline-flex items-center rounded border border-white/25 bg-[#081B33] p-0.5 text-[11px] font-semibold"
                role="group"
                aria-label="Language Switcher"
              >
                <button
                  type="button"
                  onClick={() => switchLanguage('en')}
                  className={`inline-flex items-center gap-1 rounded-xs px-2 py-0.5 transition ${
                    lang === 'en'
                      ? 'bg-white text-[#0B2545] font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Globe className="h-2.5 w-2.5" />
                  English
                </button>
                <button
                  type="button"
                  onClick={() => switchLanguage('hi')}
                  className={`rounded-xs px-2 py-0.5 transition ${
                    lang === 'hi'
                      ? 'bg-white text-[#0B2545] font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tier 2: Main Hospital Navigation Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          {/* Preserved BrandMark Logo + Institutional Wordmark */}
          <Link
            to={localizedPath('/')}
            className="group flex shrink-0 items-center gap-3 text-left"
          >
            <BrandMark />
            <div className="leading-tight">
              <div className="font-display text-base font-extrabold tracking-tight text-[#0B2545] transition group-hover:text-[#0E5A8A] sm:text-lg">
                {lang === 'hi' ? 'हिल्टन ऑर्थोपेडिक्स सेंटर' : 'Healton Orthopedics Center'}
              </div>
              <div className="text-[11px] font-medium text-slate-600">
                {lang === 'hi'
                  ? 'हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी हॉस्पिटल'
                  : 'Orthopaedics, Spine & Multi-Speciality Hospital'}
              </div>
            </div>
          </Link>

          {/* Structured Clinical Navigation Links */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navLinks.map((item) => {
              const active = isActive(item.to, item.isAnchor);
              const cls = `whitespace-nowrap border-b-2 px-2.5 py-2 text-[13px] font-semibold transition ${
                active
                  ? 'border-[#0B6E69] text-[#0B2545]'
                  : 'border-transparent text-slate-700 hover:border-slate-300 hover:text-[#0B2545]'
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

          {/* Compact Desktop Tablet Nav */}
          <nav className="hidden items-center gap-1 lg:flex xl:hidden" aria-label="Main navigation">
            {navLinks.slice(0, 6).map((item) => {
              const active = isActive(item.to, item.isAnchor);
              const cls = `whitespace-nowrap border-b-2 px-2 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-[#0B6E69] text-[#0B2545]'
                  : 'border-transparent text-slate-700 hover:text-[#0B2545]'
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

          {/* Primary Hospital Action */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to={localizedPath('/book-appointment')}
              className="hidden items-center gap-2 rounded-lg bg-[#0B6E69] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#095854] sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{lang === 'hi' ? 'OPD बुक करें' : 'Book Appointment'}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 shadow-md lg:hidden">
          <div className="flex flex-col divide-y divide-slate-100">
            {navLinks.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-sm font-semibold text-slate-800 hover:text-[#0E5A8A]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-sm font-semibold text-slate-800 hover:text-[#0E5A8A]"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4">
            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B91C1C]/30 bg-red-50 px-3 py-2.5 text-xs font-bold text-[#B91C1C] tabular-nums"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {config.phones[0]}
            </a>
            <Link
              to={localizedPath('/book-appointment')}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B6E69] px-3 py-2.5 text-xs font-bold text-white"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'OPD बुक करें' : 'Book OPD'}
            </Link>
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 text-xs font-semibold text-slate-600">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#0E5A8A]"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
              Facebook
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#0E5A8A]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              @healtonhospital
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
