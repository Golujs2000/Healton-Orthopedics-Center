import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppBookingUrl } from '../../services/whatsappService';
import type { Appointment } from '../../types/clinic';
import { AppointmentSlipModal } from './AppointmentSlipModal';

interface BookingFormProps {
  initialDepartmentId?: string;
  initialSymptom?: string;
}

export function BookingForm({ initialDepartmentId, initialSymptom }: BookingFormProps) {
  const { store, addAppointment } = useClinicStore();
  const { lang, t } = useLanguage();

  const today = new Date().toISOString().slice(0, 10);
  const activeServices =
    store?.services.filter((s) => s.active && s.id.toLowerCase() !== 'urology') ?? [];

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [village, setVillage] = useState('');
  const [preferredDate, setPreferredDate] = useState(today);
  const [departmentId, setDepartmentId] = useState(
    initialDepartmentId || activeServices[0]?.id || 'orthopedics-spine'
  );
  const [symptoms, setSymptoms] = useState(initialSymptom || '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdApt, setCreatedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialDepartmentId) setDepartmentId(initialDepartmentId);
  }, [initialDepartmentId]);

  useEffect(() => {
    if (initialSymptom) setSymptoms(initialSymptom);
  }, [initialSymptom]);

  if (!store) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError(lang === 'hi' ? 'कृपया मरीज का पूरा नाम लिखें।' : 'Please enter patient full name.');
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

    const selectedDept =
      activeServices.find((s) => s.id === departmentId) || activeServices[0];

    const combinedNote = [
      village.trim() ? `Village/Town: ${village.trim()}` : '',
      symptoms.trim(),
    ]
      .filter(Boolean)
      .join(' • ');

    setSubmitting(true);
    try {
      const saved = await addAppointment({
        patientName,
        phone: cleanPhone,
        age: '-',
        gender: 'Male',
        departmentId: selectedDept?.id || departmentId,
        departmentName: selectedDept ? t(selectedDept.name) : departmentId,
        preferredDate,
        timeSlot: 'Morning (9:00 AM - 1:00 PM)',
        visitType: 'New Consultation',
        symptoms: combinedNote,
        whatsappTarget: store.config.whatsappNumbers[0] || '9325801907',
        source: 'Web-WhatsApp',
      });

      setCreatedApt(saved);
      window.open(getWhatsAppBookingUrl(saved, lang), '_blank', 'noopener,noreferrer');

      setPatientName('');
      setPhone('');
      setVillage('');
      setSymptoms('');
    } catch {
      setError(
        lang === 'hi'
          ? 'बुकिंग सेव करने में समस्या आई। कृपया पुनः प्रयास करें।'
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
        className="rounded-2xl border border-[#E5E9F0] bg-white p-6 shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)] sm:p-8"
      >
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0A224E]">
              {lang === 'hi' ? 'मरीज का पूरा नाम *' : 'Patient Full Name *'}
            </label>
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder={lang === 'hi' ? 'जैसे: सुरेश महतो' : 'e.g. Suresh Mahto'}
              className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] focus:border-[#0B7A4B] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0A224E]">
              {lang === 'hi' ? 'मोबाइल नंबर (10 अंक) *' : 'Mobile Number (10 digits) *'}
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              placeholder="e.g. 9876543210"
              className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] tabular-nums focus:border-[#0B7A4B] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0A224E]">
              {lang === 'hi' ? 'गाँव / शहर' : 'Village / Town'}
            </label>
            <input
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              placeholder={lang === 'hi' ? 'जैसे: मनीगाछी / दरभंगा' : 'e.g. Manigachhi / Darbhanga'}
              className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] focus:border-[#0B7A4B] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0A224E]">
              {lang === 'hi' ? 'पसंदीदा तारीख *' : 'Preferred Visit Date *'}
            </label>
            <input
              type="date"
              required
              min={today}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] focus:border-[#0B7A4B] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-[#0A224E]">
              {lang === 'hi' ? 'समस्या / विभाग चुनें *' : 'Select Problem / Department *'}
            </label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0A224E] focus:border-[#0B7A4B] focus:outline-none"
            >
              {activeServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {t(s.name)}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-[#0A224E]">
              {lang === 'hi' ? 'लक्षण / नोट (वैकल्पिक)' : 'Symptoms / Notes (Optional)'}
            </label>
            <textarea
              rows={2}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'संक्षेप में दर्द, चोट, बुखार या जाँच लिखें...'
                  : 'Briefly mention pain, injury, or lab test needed...'
              }
              className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] focus:border-[#0B7A4B] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B7A4B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#08633D] disabled:opacity-60"
        >
          <MessageCircle className="h-4 w-4" />
          <span>
            {submitting
              ? lang === 'hi'
                ? 'टोकन बन रहा है...'
                : 'Generating Token...'
              : lang === 'hi'
              ? 'सेव करें व व्हाट्सएप पर बुक करें'
              : 'Save & Book on WhatsApp'}
          </span>
        </button>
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
