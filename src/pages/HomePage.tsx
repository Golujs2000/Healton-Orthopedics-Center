import { SeoHead } from '../components/seo/SeoHead';
import { HeroSection } from '../components/home/HeroSection';
import { DepartmentsSection } from '../components/home/DepartmentsSection';
import { DoctorSection } from '../components/home/DoctorSection';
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

      {/* Quick Inline Booking Section */}
      <section className="border-t border-slate-200 bg-sky-50/50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-6 text-center">
            <span className="inline-block rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              {lang === 'hi' ? 'ऑनलाइन एवं व्हाट्सएप बुकिंग' : 'Instant WhatsApp Booking'}
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {lang === 'hi'
                ? 'अभी अपना ओपीडी अपॉइंटमेंट बुक करें'
                : 'Book Your OPD or Diagnostic Appointment'}
            </h2>
          </div>
          <BookingForm />
        </div>
      </section>

      <GallerySection />
      <ContactMapSection />
    </>
  );
}
