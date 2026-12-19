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

      {/* Institutional OPD Booking Desk */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
              <ShieldCheck className="h-4 w-4" />
              {lang === 'hi' ? 'OPD बुकिंग डेस्क' : 'Online OPD Booking Desk'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
              {lang === 'hi'
                ? 'डॉक्टर से दिखाने का समय (OPD) 30 सेकंड में बुक करें'
                : 'Book Your Consultation Slot in 30 Seconds'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {lang === 'hi'
                ? 'अपनी सुविधा के अनुसार सुबह, दोपहर या शाम का समय चुनें। टोकन पर्ची तुरंत बनेगी और अस्पताल के व्हाट्सएप पर कन्फर्म हो जाएगी।'
                : 'Choose your department and preferred time slot. Your OPD token slip is generated instantly and shared with our WhatsApp reception desk.'}
            </p>

            <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-[#F4F6F8] p-5">
              <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6E69]" />
                <span>
                  {lang === 'hi'
                    ? 'हड्डी व रीढ़ (Spine) विशेषज्ञ डॉ० पवन कुमार एवं सभी OPD विभाग'
                    : 'Dr. Pawan Kumar (MS Ortho) & Multi-Speciality OPD Units'}
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-800">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0E5A8A]" />
                <span>
                  {lang === 'hi'
                    ? 'OPD समय: प्रतिदिन सुबह 9:00 – शाम 8:00 बजे'
                    : 'OPD Hours: Daily 9:00 AM – 8:00 PM'}
                </span>
              </div>
              <div className="flex items-center gap-2 border-t border-slate-200 pt-3 text-xs font-bold text-[#0B2545] tabular-nums">
                <PhoneCall className="h-4 w-4 text-[#B91C1C]" />
                <a href="tel:+919325801907" className="hover:text-[#0E5A8A] hover:underline">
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
