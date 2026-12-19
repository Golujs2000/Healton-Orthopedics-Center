import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, PhoneCall } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { BookingForm } from '../components/booking/BookingForm';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || undefined;
  const initialSymptom = searchParams.get('symptom') || undefined;
  const { store } = useClinicStore();
  const { lang, localizedPath } = useLanguage();

  return (
    <div className="min-h-[82vh] bg-[#F4F6F8] py-10 sm:py-12">
      <SeoHead page="book" />
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={localizedPath('/')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0B2545] hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'होम पेज पर वापस जाएँ' : 'Back to Home'}
          </Link>

          {store && (
            <a
              href={`tel:+91${store.config.phones[0]}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0B2545] tabular-nums"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#B91C1C]" />
              {lang === 'hi' ? 'हेल्पलाइन:' : 'Helpline:'} +91 {store.config.phones[0]}
            </a>
          )}
        </div>

        <BookingForm
          initialDepartmentId={initialDept}
          initialSymptom={initialSymptom}
        />
      </div>
    </div>
  );
}
