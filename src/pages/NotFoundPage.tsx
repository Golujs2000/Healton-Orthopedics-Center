import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Phone } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { lang, localizedPath } = useLanguage();

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#F6F8FB] px-4 py-16">
      <SeoHead page="not-found" />
      <div className="max-w-lg rounded-2xl border border-[#E5E9F0] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="text-xs font-extrabold uppercase tracking-widest text-[#0B7A4B]">
          404
        </div>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
          {lang === 'hi' ? 'यह पेज नहीं मिला' : 'Page Not Found'}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
          {lang === 'hi'
            ? 'आप जो लिंक खोल रहे हैं वह उपलब्ध नहीं है या बदल गया है। नीचे दिए गए बटन से होम पेज पर जाएँ या OPD बुक करें।'
            : 'The page you are looking for may have moved or does not exist. Return to our home page or book an OPD consultation directly.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={localizedPath('/')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A224E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#13316B]"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === 'hi' ? 'होम पेज' : 'Go to Home'}
          </Link>
          <Link
            to={localizedPath('/book-appointment')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B7A4B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#08633D]"
          >
            <Calendar className="h-4 w-4" />
            {lang === 'hi' ? 'OPD बुक करें' : 'Book OPD'}
          </Link>
          <a
            href="tel:+919325801907"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E9F0] bg-[#F6F8FB] px-4 py-2.5 text-sm font-bold text-[#0A224E] tabular-nums hover:border-[#0B7A4B]"
          >
            <Phone className="h-4 w-4 text-[#0B7A4B]" />
            +91 9325801907
          </a>
        </div>
      </div>
    </section>
  );
}
