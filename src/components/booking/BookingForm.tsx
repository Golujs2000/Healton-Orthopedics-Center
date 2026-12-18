import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  Sunrise,
  User,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../../services/whatsappService';
import type { Appointment, TimeSlot, VisitType } from '../../types/clinic';
import { AppointmentSlipModal } from './AppointmentSlipModal';

interface BookingFormProps {
  initialDepartmentId?: string;
}

const TIME_SLOTS: {
  value: TimeSlot;
  titleEn: string;
  titleHi: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    value: 'Morning (9:00 AM - 1:00 PM)',
    titleEn: 'Morning',
    titleHi: 'सुबह',
    sub: '9:00 AM – 1:00 PM',
    icon: Sunrise,
  },
  {
    value: 'Afternoon (1:00 PM - 5:00 PM)',
    titleEn: 'Afternoon',
    titleHi: 'दोपहर',
    sub: '1:00 PM – 5:00 PM',
    icon: Sun,
  },
  {
    value: 'Evening (5:00 PM - 8:00 PM)',
    titleEn: 'Evening',
    titleHi: 'शाम',
    sub: '5:00 PM – 8:00 PM',
    icon: Moon,
  },
];

const VISIT_TYPES: { value: VisitType; labelEn: string; labelHi: string }[] = [
  { value: 'New Consultation', labelEn: 'New Consultation', labelHi: 'नया परामर्श' },
  { value: 'Follow-up', labelEn: 'Follow-Up Visit', labelHi: 'फॉलो-अप जाँच' },
  { value: 'Lab / X-Ray Test', labelEn: 'X-Ray / Lab Test', labelHi: 'एक्स-रे / लैब जाँच' },
  { value: 'Physiotherapy', labelEn: 'Physiotherapy', labelHi: 'फिजियोथेरेपी' },
];

export function BookingForm({ initialDepartmentId }: BookingFormProps) {
  const { store, addAppointment } = useClinicStore();
  const { lang, t } = useLanguage();

  const today = new Date().toISOString().slice(0, 10);
  const activeServices = store?.services.filter((s) => s.active) ?? [];

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [departmentId, setDepartmentId] = useState(
    initialDepartmentId || activeServices[0]?.id || 'orthopedics-spine'
  );
  const [preferredDate, setPreferredDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(TIME_SLOTS[0].value);
  const [visitType, setVisitType] = useState<VisitType>('New Consultation');
  const [symptoms, setSymptoms] = useState('');
  const [whatsappTarget, setWhatsappTarget] = useState(
    store?.config.whatsappNumbers[0] || '9325801907'
  );
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdApt, setCreatedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialDepartmentId) {
      setDepartmentId(initialDepartmentId);
    }
  }, [initialDepartmentId]);

  if (!store) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError(lang === 'hi' ? 'कृपया मरीज का नाम दर्ज करें।' : 'Please enter patient name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError(
        lang === 'hi'
          ? 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (!age.trim() || Number(age) <= 0 || Number(age) > 120) {
      setError(lang === 'hi' ? 'कृपया सही उम्र दर्ज करें।' : 'Please enter a valid age.');
      return;
    }

    const selectedDept =
      activeServices.find((s) => s.id === departmentId) || activeServices[0];

    setSubmitting(true);
    try {
      const saved = await addAppointment({
        patientName,
        phone: cleanPhone,
        age,
        gender,
        departmentId: selectedDept?.id || departmentId,
        departmentName: selectedDept ? t(selectedDept.name) : departmentId,
        preferredDate,
        timeSlot,
        visitType,
        symptoms,
        whatsappTarget,
        source: 'Web-WhatsApp',
      });

      setCreatedApt(saved);
      const waUrl = getWhatsAppBookingUrl(saved, lang);
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      setPatientName('');
      setPhone('');
      setAge('');
      setSymptoms('');
    } catch {
      setError(
        lang === 'hi'
          ? 'परामर्श बुकिंग सेव करने में समस्या आई। पुनः प्रयास करें।'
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
        className="shadow-soft-xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white"
      >
        {/* Soft Medical Header Band */}
        <div className="border-b border-slate-100 bg-gradient-to-r from-sky-50 via-white to-teal-50/70 px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                {lang === 'hi' ? 'ओपीडी एवं जाँच टोकन डेस्क' : 'Instant OPD Token Desk'}
              </div>
              <h3 className="mt-1 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                {lang === 'hi'
                  ? 'व्हाट्सएप परामर्श बुकिंग फॉर्म'
                  : 'Book Your Consultation & OPD Token'}
              </h3>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {lang === 'hi' ? 'निःशुल्क ऑनलाइन टोकन' : 'Zero Booking Fee'}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {error && (
            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          {/* Visit Type Interactive Pills */}
          <div className="mb-5">
            <label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {lang === 'hi' ? 'परामर्श / जाँच का प्रकार' : '1. Select Visit Type'}
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {VISIT_TYPES.map((vt) => {
                const active = visitType === vt.value;
                return (
                  <button
                    key={vt.value}
                    type="button"
                    onClick={() => setVisitType(vt.value)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      active
                        ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-sky-300 hover:bg-white'
                    }`}
                  >
                    {lang === 'hi' ? vt.labelHi : vt.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Patient Details Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'मरीज का पूरा नाम *' : 'Patient Full Name *'}
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={lang === 'hi' ? 'उदा. रमेश कुमार' : 'e.g. Ramesh Kumar'}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/40 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-900 transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/40 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-900 transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'उम्र एवं लिंग *' : 'Age & Gender *'}
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  required
                  min={1}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={lang === 'hi' ? 'उम्र' : 'Age'}
                  className="w-24 rounded-xl border border-slate-300 bg-slate-50/40 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
                <div className="grid flex-1 grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                  {(['Male', 'Female', 'Other'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`rounded-lg py-1.5 text-xs font-bold transition ${
                        gender === g
                          ? 'bg-white text-sky-700 shadow-2xs ring-1 ring-slate-200'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {lang === 'hi'
                        ? g === 'Male'
                          ? 'पुरुष'
                          : g === 'Female'
                          ? 'महिला'
                          : 'अन्य'
                        : g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'विभाग / सेवा चुनें *' : 'Department / Specialty *'}
              </label>
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100 focus:outline-none"
              >
                {activeServices.map((s) => (
                  <option key={s.id} value={s.id}>
                    {t(s.name)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'पसंदीदा तिथि *' : 'Preferred Date *'}
              </label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="date"
                  required
                  min={today}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/40 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'क्लिनिक व्हाट्सएप डेस्क' : 'Clinic WhatsApp Desk'}
              </label>
              <select
                value={whatsappTarget}
                onChange={(e) => setWhatsappTarget(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              >
                {store.config.whatsappNumbers.map((num, i) => (
                  <option key={num} value={num}>
                    +91 {num} {i === 0 ? '(Primary Desk)' : '(Helpline 2)'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Time Slot Cards */}
          <div className="mt-5">
            <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'पसंदीदा समय चुनें *' : 'Preferred Time Slot *'}
            </label>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {TIME_SLOTS.map((slot) => {
                const Icon = slot.icon;
                const active = timeSlot === slot.value;
                return (
                  <button
                    key={slot.value}
                    type="button"
                    onClick={() => setTimeSlot(slot.value)}
                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      active
                        ? 'border-sky-600 bg-sky-50/80 ring-2 ring-sky-100'
                        : 'border-slate-200 bg-white hover:border-sky-300'
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">
                        {lang === 'hi' ? slot.titleHi : slot.titleEn}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500">
                        {slot.sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Symptoms */}
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'समस्या / लक्षण (वैकल्पिक)' : 'Symptoms or Notes (Optional)'}
            </label>
            <textarea
              rows={2}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'जैसे: घुटने में दर्द, फ्रैक्चर, गर्भावस्था जाँच, बुखार, पथरी या ब्लड टेस्ट...'
                  : 'e.g. Knee pain, fracture plaster, pregnancy ANC checkup, child fever, kidney stone, or blood test...'
              }
              className="w-full rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100 focus:outline-none"
            />
          </div>

          {/* Submit Footer */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
              <span>
                {lang === 'hi'
                  ? 'लोकल फाइल में टोकन सुरक्षित + प्रिंटेबल पर्ची तुरंत'
                  : 'Instant OPD Token Slip + Direct WhatsApp Confirmation'}
              </span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg disabled:opacity-60 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              {submitting
                ? lang === 'hi'
                  ? 'सुरक्षित हो रहा है...'
                  : 'Generating Token...'
                : lang === 'hi'
                ? 'टोकन सेव करें व व्हाट्सएप खोलें'
                : 'Generate Token & Send on WhatsApp'}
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
