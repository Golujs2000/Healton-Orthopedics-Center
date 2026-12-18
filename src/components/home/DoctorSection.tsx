import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  Bone,
  CalendarCheck,
  CheckCircle2,
  Clock,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function DoctorSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const leadDoctor = store.doctors.find((d) => d.isLead) || store.doctors[0];

  const expertiseAreas =
    lang === 'hi'
      ? [
          {
            title: 'जोड़ एवं गठिया रोग',
            desc: 'घुटने, कूल्हे व कंधे के दर्द और गठिया (Arthritis) का आधुनिक इलाज',
          },
          {
            title: 'फ्रैक्चर व कंप्यूटर प्लास्टर',
            desc: 'डिजिटल एक्स-रे देख कर सटीक प्लास्टर एवं ट्रोमा प्रबंधन',
          },
          {
            title: 'रीढ़, कमर व नस रोग',
            desc: 'स्लिप डिस्क, साइटिका, सर्वाइकल और नस दबने का विशेषज्ञ परामर्श',
          },
          {
            title: 'माइनर ओटी व स्टील इम्प्लांट',
            desc: 'स्टील प्लेट/रॉड लगाने व निकालने, ड्रेसिंग और टाँके की सुविधा',
          },
        ]
      : [
          {
            title: 'Joint & Arthritis Relief',
            desc: 'Targeted care for knee, hip & shoulder pain, osteoarthritis, and stiffness',
          },
          {
            title: 'Fracture & Guided Plaster',
            desc: 'Digital X-Ray guided plastering and acute trauma stabilization',
          },
          {
            title: 'Spine, Disc & Nerve Care',
            desc: 'Sciatica, slip disc, cervical spondylitis, and nerve compression relief',
          },
          {
            title: 'Minor OT & Implant Care',
            desc: 'Steel implant fixation & removal, sterile suturing, and wound care',
          },
        ];

  return (
    <section
      id="doctor"
      className="relative overflow-hidden border-y border-slate-200/80 bg-gradient-to-b from-sky-50/60 via-white to-teal-50/30 py-16 sm:py-22"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-12">
        {/* Left Editorial Portrait Showcase */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-sky-200/50 to-teal-200/40 blur-xl" />
            <div className="shadow-soft-xl relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white p-3.5">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-sky-50 to-slate-100">
                <img
                  src={leadDoctor.photo}
                  alt={t(leadDoctor.name)}
                  className="h-[410px] w-full object-cover object-top"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-xs font-extrabold text-sky-700 shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                  {t(leadDoctor.qualifications)}
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/90 px-4 py-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {lang === 'hi' ? 'परामर्श समय' : 'Consultation Schedule'}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
                    <Clock className="h-3.5 w-3.5 text-teal-600" />
                    {t(leadDoctor.opdHours)}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                  <Activity className="h-3 w-3" />
                  {lang === 'hi' ? 'उपलब्ध' : 'Active OPD'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Specialist Narrative & Matrix */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
            <Award className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'प्रमुख विशेषज्ञ सर्जन' : 'Meet Our Lead Surgeon'}
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t(leadDoctor.name)}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm font-bold text-sky-700">
            <span>{t(leadDoctor.qualifications)}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-700">{t(leadDoctor.role)}</span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {t(leadDoctor.bio)}
          </p>

          {/* 4-Card Clinical Expertise Matrix */}
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {expertiseAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:border-sky-300"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                    <Bone className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm font-extrabold text-slate-900">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
              {lang === 'hi'
                ? 'उसी दिन डिजिटल एक्स-रे रिपोर्ट समीक्षा'
                : 'Same-Day Digital X-Ray Review'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
              {lang === 'hi'
                ? 'फिजियोथेरेपी एवं पोस्ट-फ्रैक्चर रिकवरी'
                : 'Integrated Post-Fracture Physiotherapy'}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
              className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700 hover:shadow-md"
            >
              <CalendarCheck className="h-4 w-4" />
              {lang === 'hi'
                ? 'डॉ० पवन कुमार से परामर्श बुक करें'
                : 'Book Consultation with Dr. Pawan Kumar'}
            </Link>
            <a
              href={`tel:+91${store.config.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:border-sky-400 hover:text-sky-700"
            >
              <PhoneCall className="h-4 w-4 text-sky-600" />
              {lang === 'hi' ? 'हेल्पलाइन कॉल' : 'Call Clinic Desk'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
