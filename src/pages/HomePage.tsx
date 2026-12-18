import { CheckCircle2, Clock, PhoneCall, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { HeroSection } from '../components/home/HeroSection';
import { DepartmentsSection } from '../components/home/DepartmentsSection';
import { DoctorSection } from '../components/home/DoctorSection';
import { CareJourneySection } from '../components/home/CareJourneySection';
import { GallerySection } from '../components/home/GallerySection';
import { ContactMapSection } from '../components/home/ContactMapSection';
import { BookingForm } from '../components/booking/BookingForm';
import { useLanguage } from '../context/LanguageContext';

export function HomePage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead page="home" />
      <HeroSection />
      <DepartmentsSection />
      <DoctorSection />
      <CareJourneySection />

      {/* Editorial Split Booking Desk Section */}
      <section className="border-t border-slate-200/80 bg-gradient-to-b from-sky-50/70 via-white to-teal-50/40 py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'तुरंत ओपीडी बुकिंग' : 'Priority OPD Desk'}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {lang === 'hi'
                ? 'बिना लंबी कतार के अपना परामर्श टोकन आरक्षित करें'
                : 'Reserve Your Consultation Slot in 30 Seconds'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {lang === 'hi'
                ? 'अपनी सुविधा के अनुसार सुबह, दोपहर या शाम का समय चुनें। टोकन पर्ची तुरंत डाउनलोड या प्रिंट करें।'
                : 'Pick your preferred department and time window. Your token is saved immediately and forwarded straight to our clinic WhatsApp reception.'}
            </p>

            <div className="mt-6 space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  {lang === 'hi'
                    ? 'डॉ० पवन कुमार (MS ऑर्थो) एवं 9 विशेषज्ञ विभाग'
                    : 'Dr. Pawan Kumar (MS Ortho) & 9 Polyclinic Units'}
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>
                  {lang === 'hi'
                    ? 'ओपीडी: प्रतिदिन सुबह 9:00 – शाम 8:00'
                    : 'OPD Hours: Daily 9:00 AM – 8:00 PM'}
                </span>
              </div>
              <div className="flex items-center gap-2.5 border-t border-slate-100 pt-3 text-xs font-bold text-sky-700">
                <PhoneCall className="h-4 w-4 text-emerald-600" />
                <a href="tel:+919325801907" className="hover:underline">
                  +91 9325801907 / 9661772013
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BookingForm />
          </div>
        </div>
      </section>

      <GallerySection />
      <ContactMapSection />
    </>
  );
}
