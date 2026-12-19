import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle, Printer, Search, Ticket } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../services/whatsappService';
import { AppointmentSlipModal } from '../components/booking/AppointmentSlipModal';
import type { Appointment } from '../types/clinic';

export function MyAppointmentsPage() {
  const { store } = useClinicStore();
  const { lang, localizedPath } = useLanguage();
  const [query, setQuery] = useState('');
  const [slipApt, setSlipApt] = useState<Appointment | null>(null);

  if (!store) return null;

  const filtered = store.appointments.filter((a) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      a.patientName.toLowerCase().includes(q) ||
      a.phone.includes(q) ||
      a.tokenNumber.toLowerCase().includes(q)
    );
  });

  const statusBadge = (status: Appointment['status']) => {
    const styles: Record<Appointment['status'], string> = {
      Pending: 'bg-amber-50 text-amber-800 border-amber-200',
      Confirmed: 'bg-sky-50 text-sky-800 border-sky-200',
      Completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      Cancelled: 'bg-red-50 text-red-700 border-red-200',
    };
    return styles[status] || styles.Pending;
  };

  return (
    <div className="min-h-[82vh] bg-[#F8FAFC] pb-16">
      <SeoHead page="my-appointments" />

      <div className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-10 sm:py-12">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
              <Ticket className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'OPD टोकन रिकॉर्ड' : 'Saved OPD Tokens'}
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0A224E] sm:text-3xl">
              {lang === 'hi'
                ? 'मेरी बुकिंग एवं टोकन पर्ची'
                : 'My Bookings & Token Passes'}
            </h1>
            <p className="mt-1 text-sm text-[#4A5568]">
              {lang === 'hi'
                ? 'इस डिवाइस के लोकल फाइल स्टोर में सुरक्षित बुकिंग सूची'
                : 'Stored locally on your device for instant printing or WhatsApp follow-up'}
            </p>
          </div>
          <Link
            to={localizedPath('/book-appointment')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B7A4B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#08633D]"
          >
            <CalendarCheck className="h-4 w-4" />
            {lang === 'hi' ? 'नई बुकिंग करें' : 'Book New Token'}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-8">
        <div className="relative">
          <Search className="absolute top-3.5 left-4 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'टोकन नंबर, नाम या मोबाइल नंबर से खोजें...'
                : 'Search by token ID, patient name, or mobile number...'
            }
            className="w-full rounded-2xl border border-slate-300 bg-white py-3 pr-4 pl-11 text-sm font-medium text-slate-900 shadow-2xs focus:border-sky-500 focus:outline-none"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-12 text-center shadow-2xs">
            <Ticket className="mx-auto h-10 w-10 text-sky-300" />
            <p className="mt-3 font-display text-base font-bold text-slate-800">
              {lang === 'hi'
                ? 'अभी कोई बुकिंग नहीं मिली।'
                : 'No saved bookings on this device yet.'}
            </p>
            <Link
              to={localizedPath('/book-appointment')}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700"
            >
              {lang === 'hi' ? 'पहला परामर्श बुक करें' : 'Book Your First Consultation'}
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {filtered.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-2xs transition hover:border-sky-300"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 font-mono text-xs font-extrabold text-sky-700">
                      {apt.tokenNumber}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusBadge(
                        apt.status
                      )}`}
                    >
                      {apt.status}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-lg font-extrabold text-slate-900">
                    {apt.patientName}{' '}
                    <span className="text-sm font-medium text-slate-500">
                      {apt.age && apt.age !== '-' ? `(${apt.age}y / ${apt.gender}) • ` : ''}+91 {apt.phone}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-sky-700">
                    {apt.departmentName}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-500">
                    {apt.preferredDate} • {apt.timeSlot} • {apt.visitType}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSlipApt(apt)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    {lang === 'hi' ? 'टोकन पर्ची' : 'View / Print Pass'}
                  </button>
                  <a
                    href={getWhatsAppBookingUrl(apt, lang)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {slipApt && (
        <AppointmentSlipModal
          appointment={slipApt}
          onClose={() => setSlipApt(null)}
        />
      )}
    </div>
  );
}
