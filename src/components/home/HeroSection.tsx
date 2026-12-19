import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bone,
  CalendarCheck,
  Clock,
  FlaskConical,
  MapPin,
  PhoneCall,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function HeroSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const { config, doctors } = store;
  const leadDoctor = doctors.find((d) => d.isLead) || doctors[0];

  const quickDockItems =
    lang === 'hi'
      ? [
          {
            icon: CalendarCheck,
            title: 'OPD अपॉइंटमेंट',
            sub: 'ऑनलाइन टोकन बुक करें',
            to: localizedPath('/book-appointment'),
            isAnchor: false,
          },
          {
            icon: Bone,
            title: 'हड्डी व रीढ़ (Spine)',
            sub: 'फ्रैक्चर, स्लिप डिस्क, गठिया',
            to: '#ortho-spine',
            isAnchor: true,
          },
          {
            icon: Stethoscope,
            title: 'सभी विभाग (OPD)',
            sub: 'महिला, बाल व मेडिसिन',
            to: '#departments',
            isAnchor: true,
          },
          {
            icon: FlaskConical,
            title: 'X-Ray व PathLabs',
            sub: 'Dr. Lal PathLabs जाँच',
            to: '#diagnostics',
            isAnchor: true,
          },
          {
            icon: MapPin,
            title: 'पता व रास्ता',
            sub: 'मिथिला चौक, मनीगाछी',
            to: '#contact',
            isAnchor: true,
          },
        ]
      : [
          {
            icon: CalendarCheck,
            title: 'Book Appointment',
            sub: 'Instant OPD Token Slip',
            to: localizedPath('/book-appointment'),
            isAnchor: false,
          },
          {
            icon: Bone,
            title: 'Ortho & Spine Unit',
            sub: 'Joint, Disc & Trauma Care',
            to: '#ortho-spine',
            isAnchor: true,
          },
          {
            icon: Stethoscope,
            title: 'Multi-Speciality OPD',
            sub: 'Gynae, Child & Medicine',
            to: '#departments',
            isAnchor: true,
          },
          {
            icon: FlaskConical,
            title: 'Lab & Digital X-Ray',
            sub: 'Dr. Lal PathLabs Centre',
            to: '#diagnostics',
            isAnchor: true,
          },
          {
            icon: MapPin,
            title: 'Directions & Map',
            sub: 'Mithila Chowk, Manigachhi',
            to: '#contact',
            isAnchor: true,
          },
        ];

  const keyFacts =
    lang === 'hi'
      ? [
          { icon: Award, label: 'MBBS, MS (Ortho)', sub: 'डॉ० पवन कुमार — प्रमुख सर्जन' },
          { icon: Bone, label: 'हड्डी व रीढ़ (Spine)', sub: 'स्लिप डिस्क, गठिया व प्लास्टर' },
          { icon: ScanLine, label: 'X-Ray • ECG • USG', sub: 'उसी दिन डॉक्टर रिपोर्ट समीक्षा' },
          { icon: FlaskConical, label: 'Dr. Lal PathLabs', sub: 'अधिकृत ब्लड व पैथोलॉजी केंद्र' },
        ]
      : [
          { icon: Award, label: 'MBBS, MS (Ortho)', sub: 'Dr. Pawan Kumar — Lead Surgeon' },
          { icon: Bone, label: 'Ortho & Spine Care', sub: 'Fracture, Disc, Sciatica & Arthritis' },
          { icon: ScanLine, label: 'X-Ray • ECG • USG', sub: 'Same-Day Imaging & Review' },
          { icon: FlaskConical, label: 'Dr. Lal PathLabs', sub: 'Authorised Collection Centre' },
        ];

  return (
    <section className="relative border-b border-slate-200 bg-white">
      {/* Main Institutional Hero Split */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Clinical Headline Column */}
        <div className="lg:col-span-7">
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded border border-[#0B6E69]/25 bg-[#0B6E69]/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {lang === 'hi'
                ? 'ऑर्थोपेडिक्स, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी हॉस्पिटल'
                : 'Orthopaedics, Spine & Multi-Speciality Hospital'}
            </div>
            <div className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold text-[#0B2545]">
              <MapPin className="h-3.5 w-3.5 text-[#0E5A8A]" />
              {lang === 'hi'
                ? 'मिथिला चौक, मनीगाछी, दरभंगा'
                : 'Mithila Chowk, Manigachhi, Darbhanga'}
            </div>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.16] tracking-tight text-[#0B2545] sm:text-4xl lg:text-[2.95rem]">
            {lang === 'hi'
              ? 'हड्डी, जोड़, रीढ़ (Spine) एवं परिवार के संपूर्ण इलाज का भरोसेमंद अस्पताल'
              : 'Trusted Orthopaedic, Spine & Multi-Speciality Hospital in Darbhanga'}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {lang === 'hi'
              ? 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) के नेतृत्व में हड्डी व फ्रैक्चर, रीढ़ व स्लिप डिस्क, साइटिका, कंप्यूटर प्लास्टर एवं फिजियोथेरेपी — साथ ही स्त्री व प्रसूति रोग (Obs & Gynae), बाल रोग, जेनरल मेडिसिन, डिजिटल X-Ray और Dr. Lal PathLabs जाँच एक ही परिसर में।'
              : 'Led by Dr. Pawan Kumar (MBBS, MS Orthopaedics), providing dedicated bone, joint, spine & trauma care alongside Obstetrics & Gynaecology, Paediatrics, General Medicine, Physiotherapy, Digital X-Ray, ECG, Ultrasound, and Authorised Dr. Lal PathLabs diagnostics under one roof.'}
          </p>

          {/* Primary Institutional Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={localizedPath('/book-appointment')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B6E69] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#095854]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{lang === 'hi' ? 'OPD अपॉइंटमेंट बुक करें' : 'Book OPD Appointment'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-[#0B2545] transition hover:border-[#0B2545] hover:bg-slate-50 tabular-nums"
            >
              <PhoneCall className="h-4 w-4 text-[#B91C1C]" />
              <span>+91 {config.phones[0]}</span>
            </a>
          </div>

          {/* Factual Key Credentials Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
            {keyFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div key={fact.label}>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B2545]">
                    <Icon className="h-4 w-4 shrink-0 text-[#0B6E69]" />
                    <span className="truncate">{fact.label}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-600">
                    {fact.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Clean Editorial Doctor Portrait Card (No floating blur/glass gimmicks) */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-hospital-md">
            <div className="relative bg-slate-100">
              <img
                src={leadDoctor.photo}
                alt={t(leadDoctor.name)}
                className="h-[340px] w-full object-cover object-top sm:h-[380px]"
              />
            </div>

            <div className="border-t border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0B2545]">
                    {t(leadDoctor.name)}
                  </h2>
                  <div className="text-xs font-bold text-[#0B6E69]">
                    {t(leadDoctor.qualifications)}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {t(leadDoctor.role)}
                  </div>
                </div>
                <Link
                  to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
                  className="shrink-0 rounded-lg bg-[#0B2545] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#0E5A8A]"
                >
                  {lang === 'hi' ? 'टोकन लें' : 'Book OPD'}
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#0E5A8A]" />
                  {t(leadDoctor.opdHours)}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-[#0B6E69]">
                  <MapPin className="h-3.5 w-3.5" />
                  {lang === 'hi'
                    ? 'मिथिला चौक, मनीगाछी, दरभंगा'
                    : 'Mithila Chowk, Manigachhi, Darbhanga'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medanta-Style Quick Action Dock ("Digital Front Door") */}
      <div className="border-t border-slate-200 bg-[#0B2545]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
          {quickDockItems.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="group flex h-full items-center gap-3 px-4 py-4 transition hover:bg-[#0E335E]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-teal-300 transition group-hover:bg-[#0B6E69] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-white sm:text-sm">
                    {item.title}
                  </div>
                  <div className="truncate text-[11px] text-slate-300">
                    {item.sub}
                  </div>
                </div>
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
      </div>
    </section>
  );
}
