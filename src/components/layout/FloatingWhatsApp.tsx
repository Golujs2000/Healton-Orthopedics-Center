import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function FloatingWhatsApp() {
  const { lang, localizedPath } = useLanguage();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) return null;

  const text =
    lang === 'hi'
      ? 'नमस्ते हिल्टन ऑर्थोपेडिक्स सेंटर (मनीगाछी), मुझे डॉक्टर से दिखाने / जाँच के लिए समय बुक करना है।'
      : 'Hello Healton Orthopedics Center (Manigachhi), I would like to book an OPD consultation.';

  const waUrl = `https://wa.me/919325801907?text=${encodeURIComponent(text)}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        className="no-print fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-lg bg-[#0B7A4B] px-4 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#08633D] sm:inline-flex"
        aria-label="WhatsApp Helpdesk — Healton Orthopedics Center"
      >
        <MessageCircle className="h-4 w-4" />
        <span>{lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'WhatsApp Desk'}</span>
      </a>

      {/* Mobile Fixed Bottom Action Bar: Call | WhatsApp | Book OPD */}
      <nav
        aria-label="Quick actions"
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#E5E9F0] bg-white shadow-[0_-4px_16px_rgba(10,34,78,0.08)] sm:hidden"
      >
        <a
          href="tel:+919325801907"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-extrabold text-[#0A224E] transition active:bg-[#F6F8FB]"
        >
          <Phone className="h-4 w-4 text-red-600" />
          <span>{lang === 'hi' ? 'कॉल' : 'Call'}</span>
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 border-x border-[#E5E9F0] bg-[#E9F6EF] py-3.5 text-xs font-extrabold text-[#0B7A4B] transition active:bg-[#d5eddf]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{lang === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
        </a>

        <Link
          to={localizedPath('/book-appointment')}
          className="flex items-center justify-center gap-1.5 bg-[#0A224E] py-3.5 text-xs font-extrabold text-white transition active:bg-[#07193A]"
        >
          <Calendar className="h-4 w-4 text-emerald-300" />
          <span>{lang === 'hi' ? 'OPD बुक करें' : 'Book OPD'}</span>
        </Link>
      </nav>
    </>
  );
}
