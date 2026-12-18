import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Award,
  Clock,
  FlaskConical,
  MapPin,
  MessageCircle,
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
  const navigate = useNavigate();

  if (!store) return null;
  const { config, doctors } = store;
  const leadDoctor = doctors.find((d) => d.isLead) || doctors[0];

  const quickSpecialties =
    lang === 'hi'
      ? [
          { label: 'हड्डी व जोड़ दर्द', id: 'orthopedics-spine' },
          { label: 'फ्रैक्चर व प्लास्टर', id: 'trauma-plaster-ot' },
          { label: 'स्त्री व प्रसूति', id: 'obs-gynae' },
          { label: 'बाल व शिशु रोग', id: 'pediatrics' },
          { label: 'मेडिसिन (BP/शुगर)', id: 'general-medicine' },
          { label: 'यूरोलॉजी (पथरी)', id: 'urology' },
          { label: 'डॉ लाल पैथलैब्स', id: 'lal-pathlabs' },
        ]
      : [
          { label: 'Bone, Joint & Spine', id: 'orthopedics-spine' },
          { label: 'Fracture & Plaster', id: 'trauma-plaster-ot' },
          { label: 'Obs & Gynae', id: 'obs-gynae' },
          { label: 'Pediatrics', id: 'pediatrics' },
          { label: 'General Medicine', id: 'general-medicine' },
          { label: 'Urology & Stone', id: 'urology' },
          { label: 'Dr. Lal PathLabs', id: 'lal-pathlabs' },
        ];

  const stats =
    lang === 'hi'
      ? [
          {
            icon: Stethoscope,
            value: '9+ विभाग',
            label: 'सुपर स्पेशियलिटी ओपीडी एवं जाँच',
            tint: 'bg-sky-50 text-sky-600 border-sky-100',
          },
          {
            icon: Award,
            value: 'MS ऑर्थो',
            label: 'डॉ० पवन कुमार (हड्डी व नस सर्जन)',
            tint: 'bg-teal-50 text-teal-600 border-teal-100',
          },
          {
            icon: ScanLine,
            value: 'X-Ray • USG',
            label: 'ईसीजी व कंप्यूटर प्लास्टर सुविधा',
            tint: 'bg-indigo-50 text-indigo-600 border-indigo-100',
          },
          {
            icon: FlaskConical,
            value: 'Dr. Lal PathLabs',
            label: 'अधिकृत रक्त एवं पैथोलॉजी केंद्र',
            tint: 'bg-amber-50 text-amber-600 border-amber-100',
          },
        ]
      : [
          {
            icon: Stethoscope,
            value: '9 Specialties',
            label: 'Multi-Speciality Polyclinic OPD',
            tint: 'bg-sky-50 text-sky-600 border-sky-100',
          },
          {
            icon: Award,
            value: 'MBBS, MS Ortho',
            label: 'Dr. Pawan Kumar • Bone & Spine',
            tint: 'bg-teal-50 text-teal-600 border-teal-100',
          },
          {
            icon: ScanLine,
            value: 'X-Ray • ECG • USG',
            label: 'Digital Imaging & Minor OT',
            tint: 'bg-indigo-50 text-indigo-600 border-indigo-100',
          },
          {
            icon: FlaskConical,
            value: 'Dr. Lal PathLabs',
            label: 'Authorised Collection Centre',
            tint: 'bg-amber-50 text-amber-600 border-amber-100',
          },
        ];

  return (
    <section className="bg-hero-aurora relative overflow-hidden border-b border-slate-200/80 pt-10 pb-14 sm:pt-14 sm:pb-18">
      {/* Subtle architectural dot pattern */}
      <div className="bg-medical-grid pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Live OPD Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-200/90 bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-800 shadow-2xs backdrop-blur-xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>
                {lang === 'hi'
                  ? 'प्रतिदिन ओपीडी एवं आपातकालीन ट्रोमा सेवा • मनीगाछी, दरभंगा'
                  : 'Daily OPD & Trauma Care Open • Mithila Chowk, Manigachhi'}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.3rem]">
              {lang === 'hi' ? (
                <>
                  हड्डी, जोड़, रीढ़ एवं{' '}
                  <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    संपूर्ण परिवार के स्वास्थ्य
                  </span>{' '}
                  का विश्वसनीय केंद्र
                </>
              ) : (
                <>
                  Precision{' '}
                  <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    Orthopedic, Spine
                  </span>{' '}
                  &amp; Multi-Speciality Care
                </>
              )}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {lang === 'hi'
                ? 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक) के मार्गदर्शन में हड्डी व फ्रैक्चर, स्त्री एवं प्रसूति, बाल रोग, जेनरल मेडिसिन, यूरोलॉजी, फिजियोथेरेपी, डिजिटल एक्स-रे और डॉ लाल पैथलैब्स जाँच — एक ही परिसर में।'
                : 'Led by Dr. Pawan Kumar (MBBS, MS Orthopedics) — bringing advanced fracture & joint care, Obs & Gynae, Pediatrics, General Medicine, Urology, Physiotherapy, Digital X-Ray, and Authorised Dr. Lal PathLabs diagnostics under one roof.'}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to={localizedPath('/book-appointment')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-md ring-1 ring-emerald-700/10 transition hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                <span>
                  {lang === 'hi'
                    ? 'व्हाट्सएप से परामर्श बुक करें'
                    : 'Book Consultation on WhatsApp'}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <a
                href={`tel:+91${config.phones[0]}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-300/90 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-2xs transition hover:border-sky-400 hover:text-sky-700 sm:text-base"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                  <PhoneCall className="h-3.5 w-3.5" />
                </span>
                +91 {config.phones[0]}
              </a>
            </div>

            {/* Interactive Quick-Book Specialty Pills */}
            <div className="mt-7">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'hi'
                  ? 'विभाग चुनें और सीधे टोकन बुक करें:'
                  : 'Quick-Select Department to Book:'}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {quickSpecialties.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() =>
                      navigate(
                        `${localizedPath('/book-appointment')}?dept=${chip.id}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700"
                  >
                    <span>{chip.label}</span>
                    <ArrowRight className="h-3 w-3 text-sky-500" />
                  </button>
                ))}
              </div>
            </div>

            {/* Location & Timings Footnote */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/70 pt-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-600" />
                {t(config.address)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal-600" />
                {t(leadDoctor.opdHours)}
              </span>
            </div>
          </div>

          {/* Right Framed Doctor Composition */}
          <div className="relative lg:col-span-5">
            {/* Soft decorative halo */}
            <div className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-sky-200/40 via-teal-100/30 to-amber-100/40 blur-2xl" />

            <div className="shadow-soft-xl relative rounded-[2rem] border border-white bg-white/90 p-3.5 backdrop-blur-md sm:p-4">
              {/* Floating Top-Left Authorised Lab Pill */}
              <div className="animate-float-slow absolute -top-3.5 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-3.5 py-1.5 text-xs font-bold text-amber-900 shadow-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <FlaskConical className="h-3 w-3" />
                </span>
                <span>Dr. Lal PathLabs Authorised</span>
              </div>

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-sky-100/70 via-slate-50 to-white">
                <img
                  src={leadDoctor.photo}
                  alt={t(leadDoctor.name)}
                  className="h-[370px] w-full object-cover object-top sm:h-[420px]"
                />

                {/* Subtle bottom gradient veil for legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/70 to-transparent" />

                {/* Floating Glass Doctor Plate */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h2 className="font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                          {t(leadDoctor.name)}
                        </h2>
                        <ShieldCheck className="h-4 w-4 text-sky-600" />
                      </div>
                      <div className="text-xs font-bold text-sky-700">
                        {t(leadDoctor.qualifications)}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-600">
                        {t(leadDoctor.role)}
                      </div>
                    </div>

                    <Link
                      to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
                      className="shrink-0 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-sky-700"
                    >
                      {lang === 'hi' ? 'टोकन लें' : 'Book OPD'}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom Mini Facility Strip inside frame */}
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-slate-100 bg-slate-50/90 px-2 py-2">
                  <div className="text-[11px] font-extrabold text-slate-900">
                    Digital X-Ray
                  </div>
                  <div className="text-[10px] font-medium text-slate-500">
                    {lang === 'hi' ? 'कंप्यूटर प्लास्टर' : 'Guided Plaster'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/90 px-2 py-2">
                  <div className="text-[11px] font-extrabold text-slate-900">
                    Minor OT
                  </div>
                  <div className="text-[10px] font-medium text-slate-500">
                    {lang === 'hi' ? 'फ्रैक्चर व इम्प्लांट' : 'Trauma & Implant'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/90 px-2 py-2">
                  <div className="flex items-center justify-center gap-1 text-[11px] font-extrabold text-teal-700">
                    <Activity className="h-3 w-3" />
                    ECG • USG
                  </div>
                  <div className="text-[10px] font-medium text-slate-500">
                    {lang === 'hi' ? 'तुरंत जाँच' : 'Same-Day Scan'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Elevated 4-Metric Clinical Ribbon */}
        <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xs backdrop-blur-xs transition hover:border-sky-300"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${item.tint}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-base font-extrabold text-slate-900">
                    {item.value}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
