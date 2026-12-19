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
            title: 'हड्डी, रीढ़ (Spine) एवं ट्रॉमा विशेषज्ञता',
            desc: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) द्वारा स्लिप डिस्क, साइटिका, कमर व गर्दन दर्द, गठिया, कंप्यूटर प्लास्टर और Minor OT का पूरा इलाज।',
          },
          {
            title: 'मल्टी-स्पेशियलिटी परिवार OPD',
            desc: 'स्त्री एवं प्रसूति रोग (Obs & Gynae), बाल रोग (Paediatrics), जेनरल मेडिसिन (बुखार, BP, शुगर) और फिजियोथेरेपी एक ही जगह।',
          },
          {
            title: 'डिजिटल X-Ray व Dr. Lal PathLabs',
            desc: 'अस्पताल में ही Digital X-Ray, ECG, अल्ट्रासाउंड (USG) और Dr. Lal PathLabs अधिकृत सैंपल कलेक्शन सेंटर की सुविधा।',
          },
        ]
      : [
          {
            title: 'Orthopaedics, Spine & Trauma Focus',
            desc: 'Dedicated bone, joint, nerve, and spine treatment led by Dr. Pawan Kumar (MBBS, MS Orthopaedics), including computer-guided plastering and Minor OT.',
          },
          {
            title: 'Multi-Speciality Family OPD',
            desc: 'Trusted care for Obstetrics & Gynaecology (Obs & Gynae), Paediatrics, General Medicine, Day-Care, and Physiotherapy under one roof.',
          },
          {
            title: 'In-House Imaging & Dr. Lal PathLabs',
            desc: 'Same-day Digital X-Ray, ECG, Ultrasound (USG), and Authorised Dr. Lal PathLabs pathology testing reviewed directly by our doctors.',
          },
        ];

  return (
    <div className="bg-white pb-16">
      <SeoHead page="about" />

      {/* Calm Light Header */}
      <div className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <Building2 className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'अस्पताल परिचय' : 'About Our Hospital'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A224E] sm:text-4xl">
            {t(store.config.clinicName)}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A5568] sm:text-base">
            {lang === 'hi'
              ? 'मिथिला चौक, सरस्वती विद्या मंदिर स्कूल के सामने, मनीगाछी (दरभंगा) में स्थित हिल्टन ऑर्थोपेडिक्स सेंटर क्षेत्र के मरीजों को किफायती, सही और भरोसेमंद हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी इलाज देने के लिए समर्पित है।'
              : 'Located at Mithila Chowk, opposite Saraswati Vidya Mandir in Manigachhi (Darbhanga, Bihar), Healton Orthopedics Center is an orthopaedic, spine, and multi-speciality hospital committed to accessible, ethical, and modern healthcare.'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12">
        {/* Pillars */}
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-hospital-sm"
            >
              <CheckCircle2 className="h-5 w-5 text-[#0B6E69]" />
              <h2 className="mt-3 font-display text-lg font-extrabold text-[#0B2545]">
                {p.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Lead Specialist Profile */}
        <div className="mt-10 grid items-center gap-8 rounded-xl border border-slate-200 bg-white p-6 shadow-hospital-sm sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={leadDoctor.photo}
              alt={t(leadDoctor.name)}
              className="h-[340px] w-full rounded-lg border border-slate-200 object-cover object-top"
            />
          </div>
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-1.5 rounded bg-[#0B2545] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Award className="h-3.5 w-3.5 text-amber-300" />
              {lang === 'hi' ? 'संस्थापक एवं प्रमुख सर्जन' : 'Lead Specialist & Surgeon'}
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0B2545]">
              {t(leadDoctor.name)} —{' '}
              <span className="text-[#0B6E69]">{t(leadDoctor.qualifications)}</span>
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {t(leadDoctor.role)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t(leadDoctor.bio)}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6E69]" />
                <div>
                  <div className="text-xs font-extrabold text-[#0B2545]">
                    {lang === 'hi' ? '8 प्रमुख OPD व जाँच इकाइयाँ' : '8 Clinical & Diagnostic Units'}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Orthopaedics &amp; Spine, Trauma/OT, Physiotherapy, Obs &amp; Gynae, Paediatrics, Medicine, Imaging &amp; Lab
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-4">
                <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <div className="text-xs font-extrabold text-amber-950">
                    Dr. Lal PathLabs Authorised
                  </div>
                  <div className="mt-0.5 text-xs text-amber-900">
                    {lang === 'hi'
                      ? 'भरोसेमंद खून, शुगर, थायराइड व फुल-बॉडी जाँच'
                      : 'NABL-grade blood, urine & preventive health checkups'}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={localizedPath('/book-appointment')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B7A4B] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#08633D]"
              >
                <CalendarCheck className="h-4 w-4" />
                {lang === 'hi' ? 'OPD बुक करें' : 'Book Appointment'}
              </Link>
              <Link
                to={localizedPath('/contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0B2545] hover:border-[#0B2545]"
              >
                <ShieldCheck className="h-4 w-4 text-[#0E5A8A]" />
                {lang === 'hi' ? 'संपर्क एवं मैप देखें' : 'Contact & Directions'}
              </Link>
            </div>
          </div>
        </div>

        {/* Facility Photos */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {store.gallery.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-hospital-sm"
            >
              <img
                src={item.src}
                alt={t(item.caption)}
                className="h-52 w-full rounded-lg object-cover"
                loading="lazy"
              />
              <div className="px-1.5 pt-2.5 pb-1 text-xs font-bold text-[#0B2545]">
                {t(item.caption)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
