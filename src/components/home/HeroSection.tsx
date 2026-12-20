import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bone,
  Calendar,
  Clock,
  FlaskConical,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function HeroSection() {
  const { store } = useClinicStore();
  const { lang, localizedPath } = useLanguage();

  if (!store) return null;
  const { config } = store;

  const quickDock =
    lang === 'hi'
      ? [
          {
            icon: Calendar,
            title: 'OPD बुक करें',
            sub: 'तुरंत टोकन स्लिप पाएँ',
            to: localizedPath('/book-appointment'),
            isAnchor: false,
          },
          {
            icon: Bone,
            title: 'हड्डी व रीढ़ केयर',
            sub: 'फ्रैक्चर, जोड़ व रीढ़ (Spine)',
            to: localizedPath('/departments/orthopaedics-spine'),
            isAnchor: false,
          },
          {
            icon: Stethoscope,
            title: 'डॉक्टर से परामर्श',
            sub: 'डॉ० पवन कुमार (MS ऑर्थो)',
            to: localizedPath('/doctors'),
            isAnchor: false,
          },
          {
            icon: FlaskConical,
            title: 'X-Ray व लैब जाँच',
            sub: 'USG, ECG व Dr. Lal PathLabs',
            to: localizedPath('/facilities'),
            isAnchor: false,
          },
        ]
      : [
          {
            icon: Calendar,
            title: 'Book Appointment',
            sub: 'Schedule OPD consultation',
            to: localizedPath('/book-appointment'),
            isAnchor: false,
          },
          {
            icon: Bone,
            title: 'Ortho & Spine Care',
            sub: 'Fracture, joint & spine unit',
            to: localizedPath('/departments/orthopaedics-spine'),
            isAnchor: false,
          },
          {
            icon: Stethoscope,
            title: 'Consult Specialist',
            sub: 'Dr. Pawan Kumar (MS Ortho)',
            to: localizedPath('/doctors'),
            isAnchor: false,
          },
          {
            icon: FlaskConical,
            title: 'Diagnostics & Lab',
            sub: 'X-Ray, USG, ECG & Pathology',
            to: localizedPath('/facilities'),
            isAnchor: false,
          },
        ];

  const keyMetrics =
    lang === 'hi'
      ? [
          { k: 'आपातकालीन सेवा', v: '24×7 ट्रॉमा व फ्रैक्चर' },
          { k: 'प्रमुख विशेषज्ञता', v: 'Ortho, Spine & Trauma' },
          { k: 'लैब पार्टनर', v: 'Dr Lal PathLabs' },
          { k: 'इन-हाउस जाँच', v: 'Digital X-Ray, ECG, USG' },
        ]
      : [
          { k: 'Emergency Care', v: 'Open 24×7' },
          { k: 'Primary Focus', v: 'Ortho, Spine & Trauma' },
          { k: 'Lab Partner', v: 'Dr Lal PathLabs' },
          { k: 'On-Campus Imaging', v: 'X-Ray, ECG & USG' },
        ];

  return (
    <section className="border-b border-[#E5E9F0] bg-[#F6F8FB]">
      {/* Hero Split */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
            <span>
              {lang === 'hi'
                ? 'हड्डी, रीढ़ एवं मल्टी-स्पेशियलिटी • मिथिला चौक, मनीगाछी, दरभंगा'
                : 'Multi-Speciality Hospital • Mithila Chowk, Manigachhi, Darbhanga'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.13] tracking-tight text-[#0A224E] sm:text-5xl">
            {lang === 'hi' ? (
              <>हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी इलाज का प्रमुख केंद्र</>
            ) : (
              <>Centre of Excellence in Orthopaedics, Spine &amp; Multi-Speciality Care</>
            )}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A5568] sm:text-base">
            {lang === 'hi'
              ? 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) के नेतृत्व में फ्रैक्चर प्लास्टर, स्लिप डिस्क, साइटिका और 24×7 ट्रॉमा केयर — साथ ही स्त्री व प्रसूति रोग, बाल रोग, जेनरल मेडिसिन एवं अधिकृत जाँच सुविधाएँ।'
              : 'Led by Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics), Healton Orthopedics Center provides specialized fracture fixation, spine disorder management, and trauma care alongside Obs & Gynaecology, Paediatrics, General Medicine, and authorised diagnostics.'}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={localizedPath('/book-appointment')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0A224E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#07193A]"
            >
              <Calendar className="h-4 w-4" />
              <span>{lang === 'hi' ? 'OPD परामर्श बुक करें' : 'Book OPD Consultation'}</span>
            </Link>

            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50/70 px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-100/70 tabular-nums"
            >
              <Phone className="h-4 w-4" />
              <span>
                {lang === 'hi' ? 'इमरजेंसी:' : 'Emergency:'} {config.phones[0]}
              </span>
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0B7A4B]" />
              {lang === 'hi' ? 'OPD: सुबह 9:00 – शाम 8:00 (प्रतिदिन)' : 'OPD: 9:00 AM – 8:00 PM (Daily)'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0B7A4B]" />
              {lang === 'hi' ? 'Dr. Lal PathLabs अधिकृत केंद्र' : 'Authorised Dr. Lal PathLabs Centre'}
            </span>
          </div>
        </div>

        {/* Right Framed Doctor Spotlight (Dr. Pawan Kumar) */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white p-2 shadow-[0_14px_38px_-12px_rgba(10,34,78,0.12)]">
            <div className="relative overflow-hidden rounded-xl bg-[#F6F8FB]">
              <img
                src="/images/dr-pawan-kumar.jpg"
                alt={
                  lang === 'hi'
                    ? 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) — हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी, दरभंगा'
                    : 'Dr. Pawan Kumar (MBBS, MS Orthopaedics) — Healton Orthopedics Center, Manigachhi, Darbhanga'
                }
                fetchPriority="high"
                className="aspect-[4/3.6] w-full object-cover object-top sm:aspect-[16/11]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A224E]/95 via-[#0A224E]/75 to-transparent px-4 pt-12 pb-3.5 text-white sm:px-5 sm:pb-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded bg-[#0B7A4B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {lang === 'hi' ? 'प्रमुख विशेषज्ञ' : 'Lead Specialist'}
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-extrabold leading-tight sm:text-2xl">
                      {lang === 'hi' ? 'डॉ० पवन कुमार' : 'Dr. Pawan Kumar'}
                    </h2>
                    <div className="text-xs font-semibold text-emerald-300 sm:text-sm">
                      {lang === 'hi'
                        ? 'MBBS, MS (ऑर्थोपेडिक्स) • हड्डी, जोड़ एवं रीढ़ सर्जन'
                        : 'MBBS, MS (Orthopaedics) • Bone, Joint & Spine Surgeon'}
                    </div>
                  </div>
                  <Link
                    to={localizedPath('/doctors')}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition hover:bg-white/25"
                  >
                    {lang === 'hi' ? 'प्रोफाइल देखें' : 'View Profile'}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pt-2.5 pb-1 text-[11px] font-semibold">
              <span className="text-[#0A224E]">
                {lang === 'hi'
                  ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा – 847422'
                  : 'Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga – 847422'}
              </span>
              <span className="text-[#0B7A4B] tabular-nums">
                {config.phones[0]} / {config.phones[1]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Card Quick Action Dock (Matching PDF Page 1) */}
      <div className="border-t border-[#E5E9F0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {quickDock.map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="pdf-card group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0A224E] transition group-hover:bg-[#E9F6EF] group-hover:text-[#0B7A4B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#0A224E]">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-[#64748B]">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#0B7A4B] transition-transform group-hover:translate-x-0.5" />
                </div>
              );
              return item.isAnchor ? (
                <a key={item.title} href={item.to}>
                  {inner}
                </a>
              ) : (
                <Link key={item.title} to={item.to}>
                  {inner}
                </Link>
              );
            })}
          </div>

          {/* 4-Column Left-Border Key Facts Strip */}
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E5E9F0] pt-5 lg:grid-cols-4">
            {keyMetrics.map((m) => (
              <div key={m.k} className="border-l-2 border-[#0B7A4B] pl-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {m.k}
                </div>
                <div className="mt-0.5 text-sm font-extrabold text-[#0A224E]">
                  {m.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
