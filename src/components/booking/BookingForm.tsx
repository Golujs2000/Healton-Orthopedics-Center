import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../../services/whatsappService';
import type { Appointment, TimeSlot, VisitType } from '../../types/clinic';
import { AppointmentSlipModal } from './AppointmentSlipModal';

interface BookingFormProps {
  initialDepartmentId?: string;
}

const TIME_SLOTS: TimeSlot[] = [
  'Morning (9:00 AM - 1:00 PM)',
  'Afternoon (1:00 PM - 5:00 PM)',
  'Evening (5:00 PM - 8:00 PM)',
];

const VISIT_TYPES: VisitType[] = [
  'New Consultation',
  'Follow-up',
  'Lab / X-Ray Test',
  'Physiotherapy',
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
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(TIME_SLOTS[0]);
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
          : 'Could not save appointment. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              {lang === 'hi'
                ? 'व्हाट्सएप परामर्श बुकिंग फॉर्म'
                : 'WhatsApp Appointment Booking'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {lang === 'hi'
                ? 'फॉर्म भरने पर आपका टोकन लोकल फाइल में सेव होगा और व्हाट्सएप खुलेगा।'
                : 'Saves your booking token locally and opens WhatsApp directly to the clinic desk.'}
            </p>
          </div>
          <div className="hidden rounded-xl bg-green-50 p-2.5 text-green-600 sm:block">
            <CalendarCheck className="h-6 w-6" />
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'मरीज का पूरा नाम *' : 'Patient Full Name *'}
            </label>
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder={lang === 'hi' ? 'उदा. रमेश कुमार' : 'e.g. Ramesh Kumar'}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'उम्र (वर्ष) *' : 'Age (Yrs) *'}
              </label>
              <input
                type="number"
                required
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="32"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
                {lang === 'hi' ? 'लिंग *' : 'Gender *'}
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
              >
                <option value="Male">{lang === 'hi' ? 'पुरुष' : 'Male'}</option>
                <option value="Female">{lang === 'hi' ? 'महिला' : 'Female'}</option>
                <option value="Other">{lang === 'hi' ? 'अन्य' : 'Other'}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'विभाग / सेवा चुनें *' : 'Department / Specialty *'}
            </label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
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
            <input
              type="date"
              required
              min={today}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'समय स्लॉट *' : 'Preferred Time Slot *'}
            </label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value as TimeSlot)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'विजिट का प्रकार' : 'Visit Type'}
            </label>
            <select
              value={visitType}
              onChange={(e) => setVisitType(e.target.value as VisitType)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            >
              {VISIT_TYPES.map((vt) => (
                <option key={vt} value={vt}>
                  {vt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'क्लिनिक व्हाट्सएप नंबर' : 'Send to Clinic WhatsApp'}
            </label>
            <select
              value={whatsappTarget}
              onChange={(e) => setWhatsappTarget(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            >
              {store.config.whatsappNumbers.map((num, i) => (
                <option key={num} value={num}>
                  +91 {num} {i === 0 ? '(Primary)' : '(Secondary)'}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              {lang === 'hi' ? 'समस्या / लक्षण (वैकल्पिक)' : 'Symptoms / Note (Optional)'}
            </label>
            <textarea
              rows={2}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'जैसे: घुटने में दर्द, फ्रैक्चर, बुखार, या जाँच...'
                  : 'e.g. Knee pain, fracture follow-up, pregnancy checkup, urine stone, or lab test...'
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <CheckCircle2 className="h-4 w-4 text-teal-600" />
            {lang === 'hi'
              ? 'बुकिंग के बाद प्रिंटेबल टोकन पर्ची तुरंत मिलेगी'
              : 'Instant printable token slip generated on submission'}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 disabled:opacity-60 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            {submitting
              ? lang === 'hi'
                ? 'सेव हो रहा है...'
                : 'Saving...'
              : lang === 'hi'
                ? 'सेव करें और व्हाट्सएप पर भेजें'
                : 'Save & Book on WhatsApp'}
          </button>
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
