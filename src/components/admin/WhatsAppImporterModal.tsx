import { useState } from 'react';
import { MessageSquarePlus, X } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { parseWhatsAppBookingText } from '../../services/whatsappService';
import type { TimeSlot, VisitType } from '../../types/clinic';

interface WhatsAppImporterModalProps {
  onClose: () => void;
}

export function WhatsAppImporterModal({ onClose }: WhatsAppImporterModalProps) {
  const { store, addAppointment } = useClinicStore();
  const [rawText, setRawText] = useState('');
  const [error, setError] = useState('');

  if (!store) return null;

  const handleImport = async () => {
    setError('');
    if (!rawText.trim()) {
      setError('Please paste the WhatsApp booking message first.');
      return;
    }

    const parsed = parseWhatsAppBookingText(rawText);
    const matchedDept =
      store.services.find(
        (s) =>
          s.name.en.toLowerCase() === (parsed.departmentName || '').toLowerCase() ||
          s.name.hi === parsed.departmentName
      ) || store.services[0];

    await addAppointment({
      tokenNumber: parsed.tokenNumber,
      patientName: parsed.patientName || 'WhatsApp Patient',
      phone: parsed.phone || '0000000000',
      age: parsed.age || '30',
      gender: parsed.gender || 'Male',
      departmentId: matchedDept.id,
      departmentName: parsed.departmentName || matchedDept.name.en,
      preferredDate: parsed.preferredDate || new Date().toISOString().slice(0, 10),
      timeSlot: (parsed.timeSlot as TimeSlot) || 'Morning (9:00 AM - 1:00 PM)',
      visitType: (parsed.visitType as VisitType) || 'New Consultation',
      symptoms: parsed.symptoms || '',
      whatsappTarget: store.config.whatsappNumbers[0],
      source: 'WhatsApp-Import',
      status: 'Confirmed',
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <MessageSquarePlus className="h-5 w-5 text-green-600" />
            <h3 className="font-display text-lg font-bold text-slate-900">
              Import Appointment from WhatsApp
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-600">
          Paste the incoming patient booking message from WhatsApp Web / Mobile. It will be
          parsed automatically and saved into your local file database.
        </p>

        <textarea
          rows={8}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder={`Paste WhatsApp message here...\nExample:\n*Token ID:* HOC-261218-101\n*Patient Name:* Ramesh Kumar\n*Mobile:* 9876543210\n*Department:* Orthopedics, Joint & Spine Care`}
          className="mt-3 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-xs text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
        />

        {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleImport}
            className="rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700"
          >
            Parse &amp; Save to Local File
          </button>
        </div>
      </div>
    </div>
  );
}
