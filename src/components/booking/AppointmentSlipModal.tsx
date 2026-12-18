import { CheckCircle2, MessageCircle, Printer, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../../services/whatsappService';
import type { Appointment } from '../../types/clinic';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="print-card relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="no-print absolute right-4 top-4 rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
          aria-label="Close slip"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-green-600 border border-green-200">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {lang === 'hi'
                ? 'अपॉइंटमेंट टोकन सुरक्षित हो गया'
                : 'Appointment Token Saved'}
            </h3>
            <p className="text-xs text-slate-600">
              Healton Orthopedics Center • Manigachhi, Bihar 847422
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-center">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
            {lang === 'hi' ? 'टोकन नंबर' : 'Token Number'}
          </div>
          <div className="mt-1 font-display text-2xl font-extrabold text-slate-900">
            {appointment.tokenNumber}
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-2.5">
            <dt className="text-[11px] font-semibold uppercase text-slate-500">
              {lang === 'hi' ? 'मरीज का नाम' : 'Patient'}
            </dt>
            <dd className="font-semibold text-slate-900">
              {appointment.patientName} ({appointment.age}y / {appointment.gender})
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5">
            <dt className="text-[11px] font-semibold uppercase text-slate-500">
              {lang === 'hi' ? 'मोबाइल' : 'Mobile'}
            </dt>
            <dd className="font-semibold text-slate-900">{appointment.phone}</dd>
          </div>
          <div className="col-span-2 rounded-lg bg-slate-50 p-2.5">
            <dt className="text-[11px] font-semibold uppercase text-slate-500">
              {lang === 'hi' ? 'विभाग' : 'Department'}
            </dt>
            <dd className="font-semibold text-slate-900">{appointment.departmentName}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5">
            <dt className="text-[11px] font-semibold uppercase text-slate-500">
              {lang === 'hi' ? 'तिथि' : 'Date'}
            </dt>
            <dd className="font-semibold text-slate-900">{appointment.preferredDate}</dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5">
            <dt className="text-[11px] font-semibold uppercase text-slate-500">
              {lang === 'hi' ? 'समय' : 'Time Slot'}
            </dt>
            <dd className="font-semibold text-slate-900">{appointment.timeSlot}</dd>
          </div>
        </dl>

        <div className="no-print mt-6 flex flex-wrap gap-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4" />
            {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send on WhatsApp'}
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Printer className="h-4 w-4" />
            {lang === 'hi' ? 'प्रिंट पर्ची' : 'Print Slip'}
          </button>
        </div>
      </div>
    </div>
  );
}
