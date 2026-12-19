import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) return null;

  const text =
    lang === 'hi'
      ? 'नमस्ते हिल्टन ऑर्थोपेडिक्स सेंटर (मनीगाछी), मुझे डॉक्टर से दिखाने / जाँच के लिए समय बुक करना है।'
      : 'Hello Healton Orthopedics Center (Manigachhi), I would like to book an OPD consultation.';

  return (
    <a
      href={`https://wa.me/919325801907?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-lg border border-emerald-700 bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white shadow-hospital-md transition hover:bg-[#166534]"
      aria-label="WhatsApp Helpdesk — Healton Orthopedics Center"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">
        {lang === 'hi' ? 'व्हाट्सएप हेल्पडेस्क' : 'WhatsApp Helpdesk'}
      </span>
    </a>
  );
}
