import { CheckCircle2, MapPin, MessageCircle, Printer, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../../services/whatsappService';
import type { Appointment } from '../../types/clinic';
import { BrandMark } from '../layout/Navbar';

interface AppointmentSlipModalProps {
  appointment: Appointment;
  onClose: () => void;
}

export function AppointmentSlipModal({
  appointment,
  onClose,
}: AppointmentSlipModalProps) {
  const { lang } = useLanguage();
  const waUrl = getWhatsAppBookingUrl(appointment, lang);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
      <div className="print-card relative w-full max-w-lg overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl">
        {/* Top Hospital Header Band */}
        <div className="border-b-2 border-[#0B2545] bg-[#0B2545] px-6 py-4 text-white">
          <button
            type="button"
            onClick={onClose}
            className="no-print absolute right-4 top-4 rounded-lg border border-white/25 bg-white/10 p-1.5 text-white hover:bg-white/20"
            aria-label="Close slip"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
                Healton Orthopedics Center
              </h3>
              <p className="text-xs font-medium text-teal-300">
                Dr. Pawan Kumar (MBBS, MS Ortho) • Orthopaedics, Spine &amp; Multi-Speciality
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Token Pass Badge */}
          <div className="flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3.5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                {lang === 'hi' ? 'ओपीडी टोकन नंबर' : 'OPD Token Number'}
              </div>
              <div className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-slate-900">
                {appointment.tokenNumber}
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {appointment.status}
            </span>
          </div>

          {/* Patient & Visit Grid */}
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'मरीज का विवरण' : 'Patient'}
              </dt>
              <dd className="mt-0.5 font-bold text-slate-900">
                {appointment.patientName}
              </dd>
              <dd className="text-xs text-slate-500">
                {appointment.age && appointment.age !== '-'
                  ? `${appointment.age} yrs • ${appointment.gender}`
                  : appointment.gender}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'मोबाइल नंबर' : 'Mobile'}
              </dt>
              <dd className="mt-0.5 font-bold text-slate-900">+91 {appointment.phone}</dd>
              <dd className="text-xs text-slate-500">{appointment.visitType}</dd>
            </div>
            <div className="col-span-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'विभाग' : 'Department / Specialty'}
              </dt>
              <dd className="mt-0.5 font-bold text-sky-700">
                {appointment.departmentName}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'पसंदीदा तिथि' : 'Preferred Date'}
              </dt>
              <dd className="mt-0.5 font-bold text-slate-900">
                {appointment.preferredDate}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'समय स्लॉट' : 'Time Slot'}
              </dt>
              <dd className="mt-0.5 text-xs font-bold text-slate-900">
                {appointment.timeSlot}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-600" />
            <span>
              Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Bihar 847422 • 9325801907
            </span>
          </div>

          <div className="no-print mt-5 flex flex-wrap gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Confirm on WhatsApp'}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0B2545] hover:bg-slate-50"
            >
              <Printer className="h-4 w-4" />
              {lang === 'hi' ? 'प्रिंट पर्ची' : 'Print Pass'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
