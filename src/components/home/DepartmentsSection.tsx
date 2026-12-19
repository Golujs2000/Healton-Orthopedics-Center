import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  CheckCircle2,
  Clock,
  FlaskConical,
  HeartHandshake,
  ScanLine,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bone,
  ShieldPlus,
  HeartHandshake,
  Baby,
  Stethoscope,
  Activity,
  ScanLine,
  FlaskConical,
};

const ORTHO_SPINE_IDS = ['orthopedics-spine', 'trauma-plaster-ot', 'physiotherapy'];
const MULTI_SPEC_IDS = ['obs-gynae', 'pediatrics', 'general-medicine'];
const DIAGNOSTICS_IDS = ['modern-diagnostics', 'lal-pathlabs'];

type MultiTab = 'all' | 'family' | 'medicine';

export function DepartmentsSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();
  const navigate = useNavigate();
  const [multiTab, setMultiTab] = useState<MultiTab>('all');

  if (!store) return null;
  const activeServices = store.services.filter(
    (s) => s.active && s.id.toLowerCase() !== 'urology'
  );

  const orthoServices = activeServices.filter((s) => ORTHO_SPINE_IDS.includes(s.id));
  const multiServices = activeServices.filter((s) => MULTI_SPEC_IDS.includes(s.id));
  const diagServices = activeServices.filter((s) => DIAGNOSTICS_IDS.includes(s.id));

  const visibleMulti =
    multiTab === 'all'
      ? multiServices
      : multiTab === 'family'
      ? multiServices.filter((s) => ['obs-gynae', 'pediatrics'].includes(s.id))
      : multiServices.filter((s) => s.id === 'general-medicine');

  const commonSymptoms =
    lang === 'hi'
      ? [
          { label: 'कमर दर्द / स्लिप डिस्क', dept: 'orthopedics-spine', note: 'कमर दर्द / स्लिप डिस्क' },
          { label: 'साइटिका / नस दबना', dept: 'orthopedics-spine', note: 'साइटिका / नस दबना' },
          { label: 'घुटने व जोड़ का गठिया', dept: 'orthopedics-spine', note: 'घुटने व जोड़ का गठिया' },
          { label: 'गर्दन दर्द (Cervical)', dept: 'orthopedics-spine', note: 'गर्दन दर्द (Cervical)' },
          { label: 'फ्रैक्चर / प्लास्टर', dept: 'trauma-plaster-ot', note: 'फ्रैक्चर / प्लास्टर' },
          { label: 'स्टील रॉड/प्लेट निकालना', dept: 'trauma-plaster-ot', note: 'स्टील रॉड/प्लेट' },
          { label: 'फ्रोजन शोल्डर / जकड़न', dept: 'physiotherapy', note: 'फ्रोजन शोल्डर / फिजियोथेरेपी' },
        ]
      : [
          { label: 'Back Pain / Slip Disc', dept: 'orthopedics-spine', note: 'Back Pain / Slip Disc' },
          { label: 'Sciatica / Nerve Pain', dept: 'orthopedics-spine', note: 'Sciatica / Nerve Compression' },
          { label: 'Knee & Hip Arthritis', dept: 'orthopedics-spine', note: 'Knee / Hip Arthritis' },
          { label: 'Neck / Cervical Pain', dept: 'orthopedics-spine', note: 'Cervical / Neck Pain' },
          { label: 'Fracture & Plaster', dept: 'trauma-plaster-ot', note: 'Fracture / Plaster' },
          { label: 'Steel Implant Removal', dept: 'trauma-plaster-ot', note: 'Steel Implant Removal' },
          { label: 'Frozen Shoulder / Rehab', dept: 'physiotherapy', note: 'Frozen Shoulder / Physiotherapy' },
        ];

  const handleBookSymptom = (dept: string, symptom: string) => {
    navigate(
      `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(
        dept
      )}&symptom=${encodeURIComponent(symptom)}`
    );
  };

  return (
    <>
      {/* SECTION 1: FLAGSHIP CENTRE OF EXCELLENCE — ORTHOPAEDICS, SPINE & TRAUMA */}
      <section id="ortho-spine" className="border-b border-slate-200 bg-[#F4F6F8] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-300 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
                {lang === 'hi' ? 'प्रमुख उत्कृष्टता केंद्र' : 'Flagship Centre of Excellence'}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                {lang === 'hi'
                  ? 'हड्डी, रीढ़ (Spine), जोड़ एवं ट्रॉमा विभाग'
                  : 'Orthopaedics, Spine & Trauma Care'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {lang === 'hi'
                  ? 'डॉ० पवन कुमार (MBBS, MS ऑर्थो) द्वारा कमर व गर्दन दर्द, स्लिप डिस्क, साइटिका, गठिया, फ्रैक्चर प्लास्टर और फिजियोथेरेपी का संपूर्ण इलाज।'
                  : 'Comprehensive bone, joint, spine, nerve, and fracture care led by Dr. Pawan Kumar (MBBS, MS Orthopaedics) with in-house Digital X-Ray and rehabilitation.'}
              </p>
            </div>
            <Link
              to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0B2545] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0E5A8A]"
            >
              {lang === 'hi' ? 'हड्डी व रीढ़ OPD बुक करें' : 'Consult Ortho & Spine Specialist'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 3-Column Structured Ortho, Spine & Trauma Cards */}
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {orthoServices.map((service) => {
              const Icon = iconMap[service.icon] || Bone;
              return (
                <div
                  key={service.id}
                  onClick={() =>
                    navigate(
                      `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(service.id)}`
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(
                        `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(service.id)}`
                      );
                    }
                  }}
                  className="hospital-card group flex cursor-pointer flex-col justify-between rounded-xl border-t-4 border-t-[#0B2545] p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B2545]/5 text-[#0B2545]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded bg-[#0B6E69]/10 px-2.5 py-1 text-[11px] font-bold text-[#0B6E69]">
                        {t(service.shortTag)}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold text-[#0B2545] group-hover:text-[#0E5A8A]">
                      {t(service.name)}
                    </h3>

                    {service.doctorName && (
                      <div className="mt-1 text-xs font-semibold text-[#0B6E69]">
                        {t(service.doctorName)}
                      </div>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {t(service.description)}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {service.highlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B6E69]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {service.opdSchedule ? t(service.opdSchedule) : 'Daily OPD'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0E5A8A] group-hover:underline">
                      {lang === 'hi' ? 'टोकन बुक करें' : 'Book OPD'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Common Conditions / Symptom Pathways */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#0B2545]">
                  {lang === 'hi'
                    ? 'समस्या चुनें और सीधे OPD टोकन बुक करें:'
                    : 'Common Bone, Spine & Joint Conditions We Treat:'}
                </h3>
                <p className="text-xs text-slate-500">
                  {lang === 'hi'
                    ? 'नीचे दी गई समस्या पर क्लिक करें — बुकिंग फॉर्म में यह पहले से भर जाएगी।'
                    : 'Select a condition to start booking with your symptom pre-filled.'}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {commonSymptoms.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleBookSymptom(item.dept, item.note)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#0B6E69] hover:bg-[#0B6E69] hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MULTI-SPECIALITY POLYCLINIC DEPARTMENTS */}
      <section id="departments" className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E5A8A]">
                {lang === 'hi' ? 'अन्य विशेषज्ञ विभाग' : 'Multi-Speciality Polyclinic'}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                {lang === 'hi'
                  ? 'परिवार के स्वास्थ्य के लिए अन्य OPD विभाग'
                  : 'Additional Clinical Departments Under One Roof'}
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {lang === 'hi'
                  ? 'हड्डी व रीढ़ के साथ-साथ महिला व गर्भावस्था जाँच, बच्चों का इलाज और सामान्य बीमारी (BP, शुगर, बुखार) की पूरी सुविधा।'
                  : 'Beyond orthopaedics and spine care, our polyclinic provides trusted family healthcare across women’s health, paediatrics, and internal medicine.'}
              </p>
            </div>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-bold">
              {(lang === 'hi'
                ? [
                    { id: 'all' as MultiTab, label: 'सभी विभाग' },
                    { id: 'family' as MultiTab, label: 'महिला व बाल रोग' },
                    { id: 'medicine' as MultiTab, label: 'मेडिसिन व Day-Care' },
                  ]
                : [
                    { id: 'all' as MultiTab, label: 'All Units' },
                    { id: 'family' as MultiTab, label: 'Mother & Child' },
                    { id: 'medicine' as MultiTab, label: 'General Medicine' },
                  ]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMultiTab(tab.id)}
                  className={`rounded-md px-3.5 py-1.5 transition ${
                    multiTab === tab.id
                      ? 'bg-[#0B2545] text-white'
                      : 'text-slate-600 hover:text-[#0B2545]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {visibleMulti.map((service) => {
              const Icon = iconMap[service.icon] || Stethoscope;
              return (
                <div
                  key={service.id}
                  onClick={() =>
                    navigate(
                      `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(service.id)}`
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(
                        `${localizedPath('/book-appointment')}?dept=${encodeURIComponent(service.id)}`
                      );
                    }
                  }}
                  className="hospital-card group flex cursor-pointer flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0E5A8A]/10 text-[#0E5A8A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                        {t(service.shortTag)}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold text-[#0B2545] group-hover:text-[#0E5A8A]">
                      {t(service.name)}
                    </h3>

                    {service.doctorName && (
                      <div className="mt-1 text-xs font-semibold text-[#0B6E69]">
                        {t(service.doctorName)}
                      </div>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {t(service.description)}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                      {service.highlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E5A8A]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {service.opdSchedule ? t(service.opdSchedule) : 'Scheduled OPD'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0B2545] group-hover:text-[#0E5A8A] group-hover:underline">
                      {lang === 'hi' ? 'बुक करें' : 'Book Token'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: IN-HOUSE DIAGNOSTICS & AUTHORISED DR. LAL PATHLABS */}
      <section id="diagnostics" className="border-b border-slate-200 bg-[#F4F6F8] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
              {lang === 'hi' ? 'अस्पताल में जाँच सुविधा' : 'Diagnostics & Pathology Wing'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
              {lang === 'hi'
                ? 'डिजिटल X-Ray, ECG, अल्ट्रासाउंड एवं Dr. Lal PathLabs'
                : 'In-House Imaging & Authorised Dr. Lal PathLabs Centre'}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {diagServices.map((service) => {
              const Icon = iconMap[service.icon] || FlaskConical;
              const isLab = service.id === 'lal-pathlabs';
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-xl border bg-white p-6 shadow-hospital-sm sm:p-7 ${
                    isLab ? 'border-amber-300 border-l-4 border-l-amber-500' : 'border-slate-200 border-l-4 border-l-[#0E5A8A]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                            isLab ? 'bg-amber-50 text-amber-700' : 'bg-sky-50 text-[#0E5A8A]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider ${
                              isLab ? 'text-amber-700' : 'text-[#0E5A8A]'
                            }`}
                          >
                            {t(service.shortTag)}
                          </span>
                          <h3 className="font-display text-lg font-extrabold text-[#0B2545]">
                            {t(service.name)}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {t(service.description)}
                    </p>

                    <div className="mt-4 grid gap-2 sm:grid-cols-3">
                      {service.highlights[lang].map((h) => (
                        <div
                          key={h}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                        >
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {service.opdSchedule ? t(service.opdSchedule) : 'Daily'}
                    </span>
                    <Link
                      to={`${localizedPath('/book-appointment')}?dept=${service.id}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                        isLab
                          ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                          : 'bg-[#0E5A8A] text-white hover:bg-[#0B4B74]'
                      }`}
                    >
                      {lang === 'hi' ? 'जाँच बुक करें' : 'Book Diagnostic Test'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-white px-5 py-3 text-xs text-slate-600">
            <strong className="text-[#0B2545]">
              {lang === 'hi' ? 'खाली पेट (Fasting) सैंपल समय:' : 'Morning Fasting Sample Note:'}
            </strong>{' '}
            {lang === 'hi'
              ? 'शुगर, थायराइड, लिपिड प्रोफाइल और फुल-बॉडी जाँच के लिए सुबह 7:30 बजे से Dr. Lal PathLabs सैंपल कलेक्शन उपलब्ध है।'
              : 'Fasting blood sample collection for Diabetes, Thyroid, Lipid Profile, and full-body packages starts daily at 7:30 AM.'}
          </div>
        </div>
      </section>
    </>
  );
}
