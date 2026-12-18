import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, PhoneCall } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { BookingForm } from '../components/booking/BookingForm';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || undefined;
  const { store } = useClinicStore();
  const { lang, localizedPath } = useLanguage();

  return (
    <div className="bg-hero-aurora min-h-[82vh] py-10 sm:py-14">
      <SeoHead page="book" />
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={localizedPath('/')}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 shadow-2xs hover:border-sky-300 hover:text-sky-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'होम पेज पर वापस जाएँ' : 'Back to Home'}
          </Link>

          {store && (
            <a
              href={`tel:+91${store.config.phones[0]}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-bold text-sky-700 shadow-2xs"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'हेल्पलाइन:' : 'Helpline:'} +91 {store.config.phones[0]}
            </a>
          )}
        </div>

        <BookingForm initialDepartmentId={initialDept} />
      </div>
    </div>
  );
}
