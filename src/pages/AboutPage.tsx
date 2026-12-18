import { Link } from 'react-router-dom';
import {
  Award,
  Building2,
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const leadDoctor = store.doctors.find((d) => d.isLead) || store.doctors[0];

  const pillars =
    lang === 'hi'
      ? [
          {
            title: 'विशेषज्ञ ऑर्थोपेडिक एवं ट्रोमा देखभाल',
            desc: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक) द्वारा हड्डी, जोड़, नस, रीढ़ की बीमारियों, कंप्यूटर प्लास्टर और माइनर ओटी का सटीक इलाज।',
          },
          {
            title: 'मल्टी-स्पेशियलिटी पॉलीक्लिनिक',
            desc: 'स्त्री एवं प्रसूति रोग (Obs & Gynae), बाल रोग (Pediatrics), जेनरल मेडिसिन और यूरोलॉजी (मूत्र व पथरी रोग) एक ही छत के नीचे।',
          },
          {
            title: 'आधुनिक डायग्नोस्टिक्स व डॉ लाल पैथलैब्स',
            desc: 'डिजिटल एक्स-रे, ईसीजी, अल्ट्रासाउंड (USG) तथा डॉ लाल पैथलैब्स अधिकृत सैंपल कलेक्शन केंद्र की विश्वसनीय जाँच।',
          },
        ]
      : [
          {
            title: 'Expert Orthopedic & Trauma Care',
            desc: 'Evidence-based bone, joint, nerve, and spine treatment led by Dr. Pawan Kumar (MBBS, MS Orthopedics), including computer-guided plaster and Minor OT.',
          },
          {
            title: 'Multi-Speciality Polyclinic',
            desc: 'Dedicated OPD care for Obstetrics & Gynecology (Obs & Gynae), Pediatrics, General Medicine, Urology, and Physiotherapy under one roof.',
          },
          {
            title: 'In-House Diagnostics & Dr. Lal PathLabs',
            desc: 'Same-day Digital X-Ray, ECG, Ultrasound (USG), and Authorised Dr. Lal PathLabs pathology testing with doctor report review.',
          },
        ];

  return (
    <div className="bg-[#F8FAFC] pb-16">
      <SeoHead page="about" />

      {/* Luminous Aurora Hero Header */}
      <div className="bg-hero-aurora border-b border-slate-200/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Building2 className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'हमारे बारे में' : 'About Healton Center'}
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-5xl">
            {t(store.config.clinicName)}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {lang === 'hi'
              ? 'मिथिला चौक, सरस्वती विद्या मंदिर स्कूल के सामने, मनीगाछी (दरभंगा) में स्थित हिल्टन ऑर्थोपेडिक्स सेंटर एवं सुपर स्पेशियलिटी पॉलीक्लिनिक क्षेत्र के मरीजों को किफायती, सटीक और भरोसेमंद चिकित्सा सेवा प्रदान करने के लिए समर्पित है।'
              : 'Located at Mithila Chowk, opposite Saraswati Vidya Mandir in Manigachhi (Darbhanga, Bihar), Healton Orthopedics Center is a super-speciality polyclinic and diagnostic hub dedicated to accessible, ethical, and modern healthcare.'}
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-lg font-extrabold text-slate-900">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12">
        {/* Lead Specialist Card */}
        <div className="shadow-soft-xl grid items-center gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 lg:grid-cols-12 sm:p-10">
          <div className="lg:col-span-5">
            <img
              src={leadDoctor.photo}
              alt={t(leadDoctor.name)}
              className="h-[380px] w-full rounded-2xl border border-slate-200 object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800">
              <Award className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'संस्थापक एवं प्रमुख सर्जन' : 'Lead Specialist & Surgeon'}
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {t(leadDoctor.name)} —{' '}
              <span className="text-sky-600">{t(leadDoctor.qualifications)}</span>
            </h2>
            <p className="mt-1 text-sm font-bold text-slate-700">
              {t(leadDoctor.role)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t(leadDoctor.bio)}
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                <div>
                  <div className="text-xs font-extrabold text-slate-900">
                    {lang === 'hi' ? '9 प्रमुख ओपीडी विभाग' : '9 Clinical & Diagnostic Units'}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Orthopedics, Obs &amp; Gynae, Pediatrics, Medicine, Urology &amp; Physio
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <div className="text-xs font-extrabold text-amber-950">
                    Dr. Lal PathLabs Authorised
                  </div>
                  <div className="mt-0.5 text-xs text-amber-800">
                    {lang === 'hi'
                      ? 'सटीक रक्त, शुगर, थायराइड व फुल बॉडी जाँच'
                      : 'Trusted blood, urine & full-body preventive diagnostics'}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={localizedPath('/book-appointment')}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-emerald-700"
              >
                <CalendarCheck className="h-4 w-4" />
                {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
              </Link>
              <Link
                to={localizedPath('/contact')}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:border-sky-400 hover:text-sky-700"
              >
                <ShieldCheck className="h-4 w-4 text-sky-600" />
                {lang === 'hi' ? 'संपर्क एवं मैप देखें' : 'Contact & Directions'}
              </Link>
            </div>
          </div>
        </div>

        {/* Clinic Facility Photos */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {store.gallery.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-2xs"
            >
              <img
                src={item.src}
                alt={t(item.caption)}
                className="h-56 w-full rounded-2xl object-cover"
                loading="lazy"
              />
              <div className="px-2 pt-3 pb-1.5 text-xs font-bold text-slate-800">
                {t(item.caption)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
