import { Phone } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { HeroSection } from '../components/home/HeroSection';
import { DepartmentsSection } from '../components/home/DepartmentsSection';
import { DoctorSection } from '../components/home/DoctorSection';
import { GallerySection } from '../components/home/GallerySection';
import { CareJourneySection } from '../components/home/CareJourneySection';
import { ContactMapSection } from '../components/home/ContactMapSection';
import { BookingForm } from '../components/booking/BookingForm';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';

export function HomePage() {
  const { store } = useClinicStore();
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead page="home" />
      <HeroSection />
      <DepartmentsSection />
      <DoctorSection />
      <GallerySection />
      <CareJourneySection />

      {/* QUICK OPD REGISTRATION (Matching PDF Page 3) */}
      <section className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
              <span className="h-0.5 w-6 bg-[#0B7A4B]" />
              <span>{lang === 'hi' ? 'त्वरित OPD पंजीकरण' : 'Quick OPD Registration'}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
              {lang === 'hi'
                ? '20 सेकंड में अपनी OPD स्लिप बुक करें'
                : 'Book Your OPD Slip in 20 Seconds'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
              {lang === 'hi'
                ? 'लंबी कतार से बचने के लिए ऑनलाइन नाम दर्ज करें और तुरंत OPD टोकन नंबर पाएँ।'
                : 'Register online to skip the waiting queue and receive an instant OPD Token number.'}
            </p>

            {/* Helpline Desk Box */}
            <div className="mt-6 rounded-xl border border-[#E5E9F0] bg-white p-5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                {lang === 'hi' ? 'अपॉइंटमेंट हेल्पलाइन डेस्क' : 'Appointment Helpline Desk'}
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {(store?.config.phones || ['9325801907', '9661772013']).map((p) => (
                  <a
                    key={p}
                    href={`tel:+91${p}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E9F0] bg-[#F6F8FB] px-3 py-2 text-xs font-extrabold text-[#0A224E] transition hover:border-[#0B7A4B] tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0B7A4B]" />
                    +91 {p}
                  </a>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[#64748B]">
                {lang === 'hi'
                  ? 'सोम – रवि: सुबह 9:00 – शाम 8:00 बजे'
                  : 'Mon – Sun: 9:00 AM – 8:00 PM (Emergency Trauma Available)'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>

      <ContactMapSection />
    </>
  );
}
