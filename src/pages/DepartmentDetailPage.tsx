import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Baby,
  Bone,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  FlaskConical,
  HeartHandshake,
  Layers,
  Phone,
  ScanLine,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { DEPARTMENT_PAGES, getDepartmentBySlug } from '../data/departmentPages';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';
import { BookingForm } from '../components/booking/BookingForm';
import { setLinkTag, setMetaTag } from '../components/seo/SeoHead';

const iconMap = {
  Bone,
  ShieldPlus,
  Layers,
  Activity,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  FlaskConical,
};

export function DepartmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { store } = useClinicStore();
  const { lang, localizedPath } = useLanguage();
  const [selectedSymptom, setSelectedSymptom] = useState<string | undefined>(undefined);

  const dept = getDepartmentBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSymptom(undefined);
  }, [slug]);

  useEffect(() => {
    if (!dept) return;
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://healton-orthopedics-center.web.app';

    const title = dept.seoTitle[lang];
    const description = dept.seoDescription[lang];
    const enPath = `/departments/${dept.slug}`;
    const hiPath = `/hi/departments/${dept.slug}`;
    const canonicalUrl = `${origin}${lang === 'hi' ? hiPath : enPath}`;
    const ogImageUrl = `${origin}${dept.image || '/images/clinic-exterior-wide.jpg'}`;

    document.title = title;
    document.documentElement.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';

    setMetaTag('description', description);
    setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1');
    setMetaTag('og:type', 'website', true);
    setMetaTag('og:site_name', 'Healton Orthopedics Center', true);
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:url', canonicalUrl, true);
    setMetaTag('og:image', ogImageUrl, true);
    setMetaTag('og:locale', lang === 'hi' ? 'hi_IN' : 'en_IN', true);
    setMetaTag('og:locale:alternate', lang === 'hi' ? 'en_IN' : 'hi_IN', true);
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImageUrl);

    setLinkTag('canonical', canonicalUrl);
    setLinkTag('alternate', `${origin}${enPath}`, 'en-IN');
    setLinkTag('alternate', `${origin}${hiPath}`, 'hi-IN');
    setLinkTag('alternate', `${origin}${enPath}`, 'x-default');

    // Connected MedicalWebPage + MedicalClinic + BreadcrumbList JSON-LD
    const schemaId = 'healton-medical-clinic-jsonld';
    let script = document.getElementById(schemaId);
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }

    const clinicId = `${origin}/#clinic`;
    const physicianId = `${origin}/#dr-pawan-kumar`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalClinic',
          '@id': clinicId,
          name:
            lang === 'hi'
              ? 'हिल्टन ऑर्थोपेडिक्स सेंटर'
              : 'Healton Orthopedics Center',
          url: origin,
          telephone: ['+91-9325801907', '+91-9661772013'],
          email: 'healtonhealthcare@gmail.com',
          hasMap:
            'https://www.google.com/maps/search/?api=1&query=26.211774189863885,86.1468873741932',
          sameAs: [
            'https://www.facebook.com/profile.php?id=61597988901064',
            'https://www.instagram.com/healtonhospital/',
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress:
              lang === 'hi'
                ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने'
                : 'Mithila Chowk, opposite Saraswati Vidya Mandir',
            addressLocality: 'Manigachhi',
            addressRegion: 'Bihar',
            postalCode: '847422',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 26.211774189863885,
            longitude: 86.1468873741932,
          },
        },
        {
          '@type': 'MedicalWebPage',
          name: dept.title[lang],
          description,
          url: canonicalUrl,
          inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
          about: {
            '@type': 'MedicalSpecialty',
            name: dept.shortTitle[lang],
          },
          provider: { '@id': clinicId },
          reviewedBy: {
            '@type': 'Physician',
            '@id': physicianId,
            name: lang === 'hi' ? 'डॉ० पवन कुमार' : 'Dr. Pawan Kumar',
            medicalSpecialty: 'Orthopedic',
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: lang === 'hi' ? 'होम' : 'Home',
              item: `${origin}${lang === 'hi' ? '/hi' : '/'}`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: lang === 'hi' ? 'सभी विभाग' : 'Specialities',
              item: `${origin}${lang === 'hi' ? '/hi/specialities' : '/specialities'}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: dept.shortTitle[lang],
              item: canonicalUrl,
            },
          ],
        },
      ],
    };

    script.textContent = JSON.stringify(schema);
  }, [dept, lang]);

  if (!dept) {
    return <Navigate to={localizedPath('/')} replace />;
  }

  const Icon = iconMap[dept.icon] || Bone;
  const phone1 = store?.config.phones[0] || '9325801907';
  const otherDepts = DEPARTMENT_PAGES.filter((d) => d.slug !== dept.slug);

  const handleConditionClick = (cond: string) => {
    setSelectedSymptom(cond);
    const el = document.getElementById('dept-booking');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb + Hero Band */}
      <section className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          {/* Breadcrumb */}
          <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to={localizedPath('/')} className="hover:text-[#0A224E]">
              {lang === 'hi' ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <a href={`${localizedPath('/')}#departments`} className="hover:text-[#0A224E]">
              {lang === 'hi' ? 'विभाग व सेवाएँ' : 'Departments'}
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0A224E]">
              {dept.shortTitle[lang]}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
                <span className="h-0.5 w-6 bg-[#0B7A4B]" />
                <span>{dept.kicker[lang]}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0A224E] sm:text-4xl lg:text-[2.65rem]">
                {dept.title[lang]}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4A5568] sm:text-base">
                {dept.summary[lang]}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#0A224E]">
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-[#0B7A4B]" />
                  {dept.leadLabel[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#0B7A4B]" />
                  {dept.schedule[lang]}
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#dept-booking"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A224E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#07193A]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{lang === 'hi' ? 'OPD अपॉइंटमेंट बुक करें' : 'Book Appointment'}</span>
                </a>
                <a
                  href={`tel:+91${phone1}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50/70 px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-100/70 tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 {phone1}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white p-2 shadow-[0_12px_32px_-12px_rgba(10,34,78,0.12)]">
                <img
                  src={dept.image}
                  alt={dept.title[lang]}
                  className="aspect-[16/11] w-full rounded-xl object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview, Conditions & Treatments */}
      <section className="border-b border-[#E5E9F0] bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-[#0A224E]">
              {lang === 'hi' ? 'विभाग की जानकारी' : 'About This Department'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {dept.overview[lang]}
            </p>

            {/* Key Treatments & Procedures */}
            <h3 className="mt-9 font-display text-xl font-extrabold text-[#0A224E]">
              {lang === 'hi' ? 'प्रमुख इलाज एवं सुविधाएँ' : 'Key Treatments & Services'}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {dept.treatments[lang].map((tr) => (
                <div
                  key={tr.name}
                  className="rounded-xl border border-[#E5E9F0] bg-[#F6F8FB] p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9F6EF] text-[#0B7A4B]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#0A224E]">
                        {tr.name}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">
                        {tr.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar: Conditions Treated */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E5E9F0] bg-[#F6F8FB] p-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
                {lang === 'hi' ? 'इन समस्याओं का इलाज' : 'Conditions We Treat'}
              </div>
              <h3 className="mt-1 font-display text-lg font-extrabold text-[#0A224E]">
                {lang === 'hi'
                  ? 'समस्या चुनें और सीधे समय बुक करें'
                  : 'Select a Condition to Book'}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {dept.conditions[lang].map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => handleConditionClick(cond)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      selectedSymptom === cond
                        ? 'border-[#0A224E] bg-[#0A224E] text-white'
                        : 'border-[#E5E9F0] bg-white text-[#0A224E] hover:border-[#0B7A4B] hover:text-[#0B7A4B]'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>

              <div className="mt-6 border-t border-[#E5E9F0] pt-4 text-xs text-[#64748B]">
                <strong className="text-[#0A224E]">
                  {lang === 'hi' ? 'अस्पताल का पता:' : 'Clinic Location:'}
                </strong>{' '}
                {lang === 'hi'
                  ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा – 847422'
                  : 'Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga – 847422'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Selected Department Booking Form */}
      <section id="dept-booking" className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
              <span className="h-0.5 w-6 bg-[#0B7A4B]" />
              <span>{lang === 'hi' ? 'ऑनलाइन टोकन बुकिंग' : 'Quick OPD Registration'}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
              {lang === 'hi'
                ? `${dept.shortTitle.hi} के लिए OPD बुक करें`
                : `Book Appointment for ${dept.shortTitle.en}`}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
              {lang === 'hi'
                ? 'नाम और मोबाइल नंबर भरकर 20 सेकंड में तुरंत टोकन पर्ची पाएँ।'
                : 'Fill in your name and mobile number to generate your instant OPD token slip and open WhatsApp.'}
            </p>
            <Link
              to={localizedPath('/')}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A224E] hover:text-[#0B7A4B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'होम पेज पर वापस जाएँ' : 'Back to Homepage'}
            </Link>
          </div>

          <div className="lg:col-span-7">
            <BookingForm
              initialDepartmentId={dept.bookingDeptId}
              initialSymptom={selectedSymptom}
            />
          </div>
        </div>
      </section>

      {/* Other Departments & Treatments */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-xl font-extrabold text-[#0A224E] sm:text-2xl">
            {lang === 'hi' ? 'अन्य विभाग एवं इलाज' : 'Explore Other Departments & Treatments'}
          </h2>
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {otherDepts.map((other) => {
              const OtherIcon = iconMap[other.icon] || Bone;
              return (
                <Link
                  key={other.slug}
                  to={localizedPath(`/departments/${other.slug}`)}
                  className="pdf-card group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0A224E] group-hover:bg-[#E9F6EF] group-hover:text-[#0B7A4B]">
                      <OtherIcon className="h-4 w-4" />
                    </span>
                    <span className="truncate text-xs font-bold text-[#0A224E]">
                      {other.shortTitle[lang]}
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0B7A4B] transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
