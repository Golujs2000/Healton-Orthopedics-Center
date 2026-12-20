import { Link } from 'react-router-dom';
import { Calendar, Check, Clock, Phone } from 'lucide-react';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';
import { SeoHead } from '../components/seo/SeoHead';

export function DoctorsPage() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const leadDoctor = store.doctors.find((d) => d.isLead) || store.doctors[0];

  const visitingUnits =
    lang === 'hi'
      ? [
          { unit: 'स्त्री एवं प्रसूति रोग (Obs & Gynae)', schedule: 'नियमित विशेषज्ञ OPD', slug: 'obs-gynae' },
          { unit: 'बाल एवं शिशु रोग (Paediatrics)', schedule: 'नियमित विशेषज्ञ OPD', slug: 'pediatrics' },
          { unit: 'जेनरल मेडिसिन एवं Day-Care', schedule: 'प्रतिदिन सुबह 9 – शाम 8', slug: 'general-medicine' },
          { unit: 'फिजियोथेरेपी एवं रिहैब यूनिट', schedule: 'प्रतिदिन सुबह 9 – शाम 7', slug: 'physiotherapy' },
        ]
      : [
          { unit: 'Gynaecology & Obstetrics (Obs & Gynae)', schedule: 'Scheduled Specialist OPD', slug: 'obs-gynae' },
          { unit: 'Child Care & Paediatrics', schedule: 'Daily / Scheduled OPD', slug: 'pediatrics' },
          { unit: 'General Medicine & Day-Care OPD', schedule: 'Daily 9:00 AM – 8:00 PM', slug: 'general-medicine' },
          { unit: 'Physiotherapy & Rehab Unit', schedule: 'Daily 9:00 AM – 7:00 PM', slug: 'physiotherapy' },
        ];

  return (
    <div className="bg-[#F6F8FB] pb-16">
      <SeoHead page="doctors" />
      {/* Header Band */}
      <section className="border-b border-[#E5E9F0] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
            <span>{lang === 'hi' ? 'चिकित्सक नेतृत्व' : 'Our Medical Team'}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A224E] sm:text-4xl">
            {lang === 'hi' ? 'हमारे विशेषज्ञ डॉक्टर' : 'Meet Our Specialists'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4A5568] sm:text-base">
            {lang === 'hi'
              ? 'मिथिला चौक, मनीगाछी, दरभंगा में अनुभवी हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी चिकित्सकों द्वारा परामर्श।'
              : 'Dedicated orthopaedic, spine, and multi-speciality clinicians serving Manigachhi, Darbhanga, and nearby communities.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10">
        {/* Lead Surgeon Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white p-6 shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)] sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-[#E5E9F0] bg-[#F6F8FB]">
                <img
                  src={leadDoctor.photo}
                  alt={t(leadDoctor.name)}
                  className="aspect-[4/4.4] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
                    {t(leadDoctor.name)}
                  </h2>
                  <div className="mt-0.5 text-sm font-bold text-[#0B7A4B]">
                    {t(leadDoctor.qualifications)}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#64748B]">
                    {t(leadDoctor.role)}
                  </div>
                </div>
                <span className="rounded bg-[#E9F6EF] px-3 py-1 text-[11px] font-bold text-[#0B7A4B]">
                  {lang === 'hi' ? 'OPD उपलब्ध' : 'OPD Available'}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4A5568] sm:text-base">
                {t(leadDoctor.bio)}
              </p>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {(lang === 'hi'
                  ? [
                      'फ्रैक्चर, प्लास्टर व स्टील इम्प्लांट देखभाल',
                      'रीढ़ (Spine), स्लिप डिस्क व साइटिका इलाज',
                      'घुटने, कूल्हे व कंधे के गठिया का प्रबंधन',
                      'उसी दिन डिजिटल X-Ray समीक्षा व Minor OT',
                    ]
                  : [
                      'Fracture, guided plaster & implant care',
                      'Spine, slip disc & sciatica treatment',
                      'Knee, hip & shoulder arthritis care',
                      'Same-day Digital X-Ray review & Minor OT',
                    ]
                ).map((pt) => (
                  <div key={pt} className="flex items-start gap-2 text-xs font-semibold text-[#0A224E]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B7A4B]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E9F0] pt-5">
                <Link
                  to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B7A4B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#08633D]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{lang === 'hi' ? 'डॉ० पवन कुमार से समय लें' : 'Book Consultation'}</span>
                </Link>
                <a
                  href={`tel:+91${store.config.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E9F0] bg-white px-5 py-2.5 text-xs font-bold text-[#0A224E] tabular-nums hover:border-[#0A224E]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0B7A4B]" />
                  +91 {store.config.phones[0]}
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                  <Clock className="h-3.5 w-3.5 text-[#0B7A4B]" />
                  {t(leadDoctor.opdHours)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Specialist OPD Units */}
        <h2 className="mt-12 font-display text-xl font-extrabold text-[#0A224E] sm:text-2xl">
          {lang === 'hi' ? 'अन्य विशेषज्ञ OPD यूनिट' : 'Other Specialist OPD Units'}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visitingUnits.map((v) => (
            <Link
              key={v.slug}
              to={localizedPath(`/departments/${v.slug}`)}
              className="pdf-card rounded-xl p-5"
            >
              <div className="text-sm font-extrabold text-[#0A224E]">{v.unit}</div>
              <div className="mt-1.5 text-xs text-[#64748B]">{v.schedule}</div>
              <div className="mt-4 text-xs font-bold text-[#0B7A4B]">
                {lang === 'hi' ? 'विभाग देखें →' : 'View Department →'}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
