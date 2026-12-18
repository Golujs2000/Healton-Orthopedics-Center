import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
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
    <div className="min-h-[80vh] bg-[#F8FAFC] py-10">
      <SeoHead page="book" />
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={localizedPath('/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === 'hi' ? 'होम पेज पर वापस जाएँ' : 'Back to Home'}
          </Link>

          {store && (
            <a
              href={`tel:+91${store.config.phones[0]}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-700"
            >
              <Phone className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'हेल्पलाइन:' : 'Helpline:'} {store.config.phones[0]}
            </a>
          )}
        </div>

        <BookingForm initialDepartmentId={initialDept} />
      </div>
    </div>
  );
}
