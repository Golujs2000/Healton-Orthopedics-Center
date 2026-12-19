import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../../services/whatsappService';
import type { Appointment, TimeSlot, VisitType } from '../../types/clinic';
import { AppointmentSlipModal } from './AppointmentSlipModal';

interface BookingFormProps {
  initialDepartmentId?: string;
  initialSymptom?: string;
}

const TIME_SLOTS: {
  value: TimeSlot;
  titleEn: string;
  titleHi: string;
  sub: string;
}[] = [
  {
    value: 'Morning (9:00 AM - 1:00 PM)',
    titleEn: 'Morning',
    titleHi: 'सुबह',
    sub: '9 AM – 1 PM',
  },
  {
    value: 'Afternoon (1:00 PM - 5:00 PM)',
    titleEn: 'Afternoon',
    titleHi: 'दोपहर',
    sub: '1 PM – 5 PM',
  },
  {
    value: 'Evening (5:00 PM - 8:00 PM)',
    titleEn: 'Evening',
    titleHi: 'शाम',
    sub: '5 PM – 8 PM',
  },
];

export function BookingForm({ initialDepartmentId, initialSymptom }: BookingFormProps) {
  const { store, addAppointment } = useClinicStore();
  const { lang, t } = useLanguage();

  const today = new Date().toISOString().slice(0, 10);
  const activeServices =
    store?.services.filter((s) => s.active && s.id.toLowerCase() !== 'urology') ?? [];

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [departmentId, setDepartmentId] = useState(
    initialDepartmentId || activeServices[0]?.id || 'orthopedics-spine'
  );
  const [preferredDate, setPreferredDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(TIME_SLOTS[0].value);

  // Optional details kept tucked away for a faster, simpler booking experience
  const [showMore, setShowMore] = useState(Boolean(initialSymptom));
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [visitType, setVisitType] = useState<VisitType>('New Consultation');
  const [symptoms, setSymptoms] = useState(initialSymptom || '');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdApt, setCreatedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialDepartmentId) {
      setDepartmentId(initialDepartmentId);
    }
  }, [initialDepartmentId]);

  useEffect(() => {
    if (initialSymptom) {
      setSymptoms(initialSymptom);
      setShowMore(true);
    }
  }, [initialSymptom]);

  if (!store) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError(lang === 'hi' ? 'कृपया मरीज का नाम लिखें।' : 'Please enter patient name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError(
        lang === 'hi'
          ? 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (age.trim() && (Number(age) <= 0 || Number(age) > 120)) {
      setError(lang === 'hi' ? 'कृपया सही उम्र लिखें।' : 'Please enter a valid age.');
      return;
    }

    const selectedDept =
      activeServices.find((s) => s.id === departmentId) || activeServices[0];

    setSubmitting(true);
    try {
      const saved = await addAppointment({
        patientName,
        phone: cleanPhone,
        age: age.trim() || '-',
        gender,
        departmentId: selectedDept?.id || departmentId,
        departmentName: selectedDept ? t(selectedDept.name) : departmentId,
        preferredDate,
        timeSlot,
        visitType,
        symptoms,
        whatsappTarget: store.config.whatsappNumbers[0] || '9325801907',
        source: 'Web-WhatsApp',
      });

      setCreatedApt(saved);
      const waUrl = getWhatsAppBookingUrl(saved, lang);
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      setPatientName('');
      setPhone('');
      setAge('');
      setSymptoms('');
      setShowMore(false);
    } catch {
      setError(
        lang === 'hi'
          ? 'बुकिंग सेव करने में समस्या आई। कृपया दोबारा प्रयास करें।'
          : 'Could not save booking. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-hospital-sm"
      >
        {/* Clean Institutional Header */}
        <div className="border-b border-slate-200 bg-[#0B2545] px-6 py-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === 'hi' ? 'सरल OPD बुकिंग' : 'Quick OPD Booking'}
              </div>
              <h3 className="mt-0.5 font-display text-lg font-extrabold">
                {lang === 'hi'
                  ? 'डॉक्टर से दिखाने का समय बुक करें'
                  : 'Book Your Appointment'}
              </h3>
            </div>
            <span className="rounded bg-[#0B6E69] px-2.5 py-1 text-[11px] font-bold text-white">
              {lang === 'hi' ? 'निःशुल्क टोकन' : 'No Booking Fee'}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 sm:text-sm">
              {error}
            </div>
          )}

          {/* Core 4 Essential Fields */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {lang === 'hi' ? 'मरीज का नाम *' : 'Patient Name *'}
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={lang === 'hi' ? 'जैसे: रमेश कुमार' : 'e.g. Ramesh Kumar'}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm font-medium text-slate-900 focus:border-[#0E5A8A] focus:ring-2 focus:ring-sky-100 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder={lang === 'hi' ? '10 अंकों का नंबर' : '10-digit number'}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm font-medium text-slate-900 tabular-nums focus:border-[#0E5A8A] focus:ring-2 focus:ring-sky-100 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {lang === 'hi' ? 'विभाग / सेवा *' : 'Department / Service *'}
              </label>
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#0E5A8A] focus:ring-2 focus:ring-sky-100 focus:outline-none"
              >
                {activeServices.map((s) => (
                  <option key={s.id} value={s.id}>
                    {t(s.name)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {lang === 'hi' ? 'तारीख *' : 'Preferred Date *'}
              </label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
                <input
                  type="date"
                  required
                  min={today}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm font-medium text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Compact Time Slot Toggle */}
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              {lang === 'hi' ? 'समय चुनें *' : 'Preferred Time *'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot.value;
                return (
                  <button
                    key={slot.value}
                    type="button"
                    onClick={() => setTimeSlot(slot.value)}
                    className={`rounded-lg border px-2.5 py-2.5 text-center transition ${
                      active
                        ? 'border-[#0B6E69] bg-[#0B6E69] text-white'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-[#0B2545]'
                    }`}
                  >
                    <div className="text-xs font-bold">
                      {lang === 'hi' ? slot.titleHi : slot.titleEn}
                    </div>
                    <div
                      className={`mt-0.5 text-[10px] sm:text-[11px] ${
                        active ? 'text-teal-100' : 'text-slate-500'
                      }`}
                    >
                      {slot.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Optional Details */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E5A8A] hover:underline"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`}
              />
              {showMore
                ? lang === 'hi'
                  ? 'अतिरिक्त जानकारी छुपाएँ'
                  : 'Hide optional details'
                : lang === 'hi'
                ? 'उम्र, लिंग या समस्या लिखें (वैकल्पिक)'
                : 'Add age, gender or symptoms (optional)'}
            </button>

            {showMore && (
              <div className="mt-3 grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-600">
                    {lang === 'hi' ? 'उम्र' : 'Age'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder={lang === 'hi' ? 'उम्र (वर्ष)' : 'Years'}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-600">
                    {lang === 'hi' ? 'लिंग' : 'Gender'}
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
                  >
                    <option value="Male">{lang === 'hi' ? 'पुरुष' : 'Male'}</option>
                    <option value="Female">{lang === 'hi' ? 'महिला' : 'Female'}</option>
                    <option value="Other">{lang === 'hi' ? 'अन्य' : 'Other'}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-600">
                    {lang === 'hi' ? 'विजिट प्रकार' : 'Visit Type'}
                  </label>
                  <select
                    value={visitType}
                    onChange={(e) => setVisitType(e.target.value as VisitType)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
                  >
                    <option value="New Consultation">
                      {lang === 'hi' ? 'नया परामर्श' : 'New Consultation'}
                    </option>
                    <option value="Follow-up">
                      {lang === 'hi' ? 'फॉलो-अप जाँच' : 'Follow-up'}
                    </option>
                    <option value="Lab / X-Ray Test">
                      {lang === 'hi' ? 'X-Ray / लैब जाँच' : 'X-Ray / Lab Test'}
                    </option>
                    <option value="Physiotherapy">
                      {lang === 'hi' ? 'फिजियोथेरेपी' : 'Physiotherapy'}
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className="mb-1 block text-[11px] font-bold text-slate-600">
                    {lang === 'hi' ? 'समस्या / लक्षण' : 'Symptoms / Note'}
                  </label>
                  <input
                    type="text"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'जैसे: कमर दर्द, स्लिप डिस्क, घुटने का दर्द, बुखार...'
                        : 'e.g. Back pain, slip disc, knee arthritis, fever...'
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B6E69]" />
              <span>
                {lang === 'hi'
                  ? 'टोकन पर्ची तुरंत + WhatsApp कन्फर्मेशन'
                  : 'Instant token slip + WhatsApp confirmation'}
              </span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#166534] disabled:opacity-60 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              {submitting
                ? lang === 'hi'
                  ? 'बुक हो रहा है...'
                  : 'Booking...'
                : lang === 'hi'
                ? 'टोकन बुक करें (WhatsApp)'
                : 'Book on WhatsApp'}
            </button>
          </div>
        </div>
      </form>

      {createdApt && (
        <AppointmentSlipModal
          appointment={createdApt}
          onClose={() => setCreatedApt(null)}
        />
      )}
    </>
  );
}
