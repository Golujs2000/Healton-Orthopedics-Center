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
      : 'Hello Healton Orthopedics Center (Manigachhi), I would like to book a consultation.';

  return (
    <a
      href={`https://wa.me/919325801907?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      className="no-print group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-gradient-to-r from-emerald-600 to-green-600 p-2 pr-4 text-sm font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl"
      aria-label="WhatsApp Healton Orthopedics Center"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-25" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">
        {lang === 'hi' ? 'व्हाट्सएप सहायता' : 'Chat on WhatsApp'}
      </span>
    </a>
  );
}
