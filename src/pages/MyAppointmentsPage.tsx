import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle, Printer, Search } from 'lucide-react';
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
      Completed: 'bg-green-50 text-green-800 border-green-200',
      Cancelled: 'bg-red-50 text-red-700 border-red-200',
    };
    return styles[status] || styles.Pending;
  };

  return (
    <div className="min-h-[80vh] bg-[#F8FAFC] py-10">
      <SeoHead page="my-appointments" />
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              {lang === 'hi'
                ? 'मेरे अपॉइंटमेंट एवं टोकन पर्ची'
                : 'My Appointments & Token Slips'}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {lang === 'hi'
                ? 'इस डिवाइस के लोकल फाइल स्टोर में सुरक्षित अपॉइंटमेंट सूची'
                : 'Saved locally in your clinic/device file store'}
            </p>
          </div>
          <Link
            to={localizedPath('/book-appointment')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-700"
          >
            <CalendarCheck className="h-4 w-4" />
            {lang === 'hi' ? 'नया अपॉइंटमेंट बुक करें' : 'New Booking'}
          </Link>
        </div>

        <div className="mt-6 relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'टोकन नंबर, नाम या मोबाइल नंबर से खोजें...'
                : 'Search by token ID, patient name, or phone...'
            }
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              {lang === 'hi'
                ? 'अभी कोई अपॉइंटमेंट नहीं मिला।'
                : 'No appointments found yet.'}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {filtered.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-700 border border-sky-200">
                      {apt.tokenNumber}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadge(
                        apt.status
                      )}`}
                    >
                      {apt.status}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-lg font-bold text-slate-900">
                    {apt.patientName}{' '}
                    <span className="text-sm font-normal text-slate-500">
                      ({apt.age}y / {apt.gender}) • {apt.phone}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-sky-700">
                    {apt.departmentName}
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    {apt.preferredDate} • {apt.timeSlot} • {apt.visitType}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSlipApt(apt)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    {lang === 'hi' ? 'टोकन पर्ची' : 'View / Print Slip'}
                  </button>
                  <a
                    href={getWhatsAppBookingUrl(apt, lang)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white hover:bg-green-700"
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
