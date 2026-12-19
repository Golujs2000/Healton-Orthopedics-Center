import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Calendar,
  FlaskConical,
  Languages,
  MapPin,
  Menu,
  Phone,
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
      label: lang === 'hi' ? 'हड्डी व रीढ़' : 'Ortho & Spine',
      to: localizedPath('/departments/orthopaedics-spine'),
    },
    {
      label: lang === 'hi' ? 'विभाग' : 'Specialities',
      to: localizedPath('/specialities'),
    },
    {
      label: lang === 'hi' ? 'डॉक्टर' : 'Doctors',
      to: localizedPath('/doctors'),
    },
    {
      label: lang === 'hi' ? 'सुविधाएँ' : 'Facilities',
      to: localizedPath('/facilities'),
    },
    {
      label: lang === 'hi' ? 'हमारे बारे में' : 'About',
      to: localizedPath('/about'),
    },
    {
      label: lang === 'hi' ? 'संपर्क' : 'Contact',
      to: localizedPath('/contact'),
    },
  ];

  const isActive = (to: string) => {
    return location.pathname === to;
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-white shadow-[0_1px_6px_rgba(10,34,78,0.06)]">
      {/* Top Institutional Navy Utility Strip */}
      {!isAdmin && (
        <div className="bg-[#0A224E] text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={`tel:+91${config.phones[0]}`}
                className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-emerald-300 tabular-nums"
              >
                <Phone className="h-3 w-3 text-emerald-400" />
                <span>
                  {lang === 'hi' ? 'आपातकालीन / OPD:' : '24×7 Emergency & Trauma:'} +91 {config.phones[0]}
                  {config.phones[1] ? ` | +91 ${config.phones[1]}` : ''}
                </span>
              </a>
              <span className="hidden h-3 w-px bg-white/20 md:inline-block" />
              <span className="hidden items-center gap-1 text-slate-200 md:inline-flex">
                <MapPin className="h-3 w-3 text-emerald-400" />
                {lang === 'hi' ? 'मिथिला चौक, मनीगाछी, दरभंगा' : 'Mithila Chowk, Manigachhi, Darbhanga'}
              </span>
              <span className="hidden h-3 w-px bg-white/20 lg:inline-block" />
              <span className="hidden items-center gap-1 text-slate-200 lg:inline-flex">
                <FlaskConical className="h-3 w-3 text-emerald-400" />
                Dr Lal PathLabs Collection Centre
              </span>
            </div>

            <button
              type="button"
              onClick={() => switchLanguage(lang === 'en' ? 'hi' : 'en')}
              className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white transition hover:bg-white/20"
            >
              <Languages className="h-3 w-3" />
              <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Tier 3: Pure White Main Navbar */}
      <div className="border-b border-[#E5E9F0] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          {/* Preserved BrandMark Logo */}
          <Link
            to={localizedPath('/')}
            className="flex shrink-0 items-center gap-3 text-left"
          >
            <BrandMark />
            <div className="leading-tight">
              <div className="text-sm font-extrabold uppercase tracking-tight text-[#0A224E] sm:text-base">
                {lang === 'hi' ? 'हिल्टन ऑर्थोपेडिक्स सेंटर' : 'HEALTON ORTHOPEDICS CENTER'}
              </div>
              <div className="text-[10px] font-medium text-[#64748B] sm:text-[11px]">
                {lang === 'hi'
                  ? 'हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी'
                  : 'Orthopaedics, Spine & Multi-Speciality'}
              </div>
            </div>
          </Link>

          {/* Clean Horizontal Nav Links (100% Dedicated Pages — Zero Hashtags) */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {navLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`whitespace-nowrap text-[13px] font-semibold transition ${
                    active ? 'text-[#0B7A4B]' : 'text-[#0A224E] hover:text-[#0B7A4B]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Forest Green Book Appointment Button */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to={localizedPath('/book-appointment')}
              className="hidden items-center gap-2 rounded-lg bg-[#0B7A4B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#08633D] sm:inline-flex"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'OPD बुक करें' : 'Book Appointment'}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-[#E5E9F0] p-2 text-[#0A224E] hover:bg-[#F6F8FB] lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#E5E9F0] bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col divide-y divide-slate-100">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-[#0A224E] hover:text-[#0B7A4B]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to={localizedPath('/my-appointments')}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#64748B] hover:text-[#0A224E]"
            >
              {lang === 'hi' ? 'मेरी बुकिंग / टोकन' : 'My Tokens'}
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E5E9F0] pt-4">
            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-700 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              {config.phones[0]}
            </a>
            <Link
              to={localizedPath('/book-appointment')}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B7A4B] px-3 py-2.5 text-xs font-bold text-white"
            >
              <Calendar className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'OPD बुक करें' : 'Book OPD'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
