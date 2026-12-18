import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) return null;

  const text =
    lang === 'hi'
      ? 'नमस्ते हिल्टन ऑर्थोपेडिक्स सेंटर (मनीगाछी), मुझे डॉक्टर से परामर्श / जाँच के लिए समय बुक करना है।'
      : 'Hello Healton Orthopedics Center (Manigachhi), I would like to inquire about an appointment.';

  return (
    <a
      href={`https://wa.me/919325801907?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-green-700"
      aria-label="WhatsApp Healton Orthopedics Center"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">
        {lang === 'hi' ? 'व्हाट्सएप सहायता' : 'WhatsApp Help'}
      </span>
    </a>
  );
}
