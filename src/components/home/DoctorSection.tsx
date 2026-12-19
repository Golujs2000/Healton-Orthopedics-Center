import { Link } from 'react-router-dom';
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  PhoneCall,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function DoctorSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const leadDoctor = store.doctors.find((d) => d.isLead) || store.doctors[0];

  const credentialsRows =
    lang === 'hi'
      ? [
          { label: 'डिग्री / योग्यता', value: t(leadDoctor.qualifications) },
          { label: 'प्रमुख क्षेत्र', value: 'हड्डी, जोड़, रीढ़ (Spine), नस एवं ट्रॉमा सर्जरी' },
          { label: 'OPD समय', value: t(leadDoctor.opdHours) },
          { label: 'स्थान', value: 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी' },
        ]
      : [
          { label: 'Qualifications', value: t(leadDoctor.qualifications) },
          { label: 'Primary Focus', value: 'Orthopaedics, Spine & Disc Disorders, Trauma & Joints' },
          { label: 'OPD Schedule', value: t(leadDoctor.opdHours) },
          { label: 'Hospital Desk', value: 'Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi' },
        ];

  const clinicalFocus =
    lang === 'hi'
      ? [
          'कमर दर्द, स्लिप डिस्क, साइटिका व नस दबने का इलाज',
          'घुटने, कूल्हे व कंधे के दर्द एवं गठिया (Arthritis) की देखभाल',
          'कंप्यूटर / डिजिटल X-Ray देख कर सटीक फ्रैक्चर प्लास्टर',
          'स्टील प्लेट/रॉड लगाने व निकालने और Minor OT की सुविधा',
        ]
      : [
          'Slip disc, sciatica, cervical spondylitis & chronic back/neck pain',
          'Knee, hip & shoulder osteoarthritis and joint stiffness management',
          'Digital X-Ray / computer-guided plastering & acute fracture care',
          'Steel implant fixation & removal, sterile suturing & wound care',
        ];

  return (
    <section id="doctor" className="border-b border-slate-200 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4">
        <div className="border-b border-slate-200 pb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
            {lang === 'hi' ? 'प्रमुख विशेषज्ञ डॉक्टर' : 'Meet Our Lead Specialist'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
            {lang === 'hi'
              ? 'डॉ० पवन कुमार — हड्डी, रीढ़ एवं ट्रॉमा सर्जन'
              : 'Consultant Profile & Clinical Expertise'}
          </h2>
        </div>

        <div className="mt-8 grid items-start gap-8 rounded-xl border border-slate-200 bg-[#F4F6F8] p-5 sm:p-8 lg:grid-cols-12">
          {/* Doctor Portrait */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <img
                src={leadDoctor.photo}
                alt={t(leadDoctor.name)}
                className="h-[340px] w-full object-cover object-top sm:h-[380px]"
              />
              <div className="border-t border-slate-200 bg-white px-4 py-3 text-center">
                <div className="font-display text-base font-extrabold text-[#0B2545]">
                  {t(leadDoctor.name)}
                </div>
                <div className="text-xs font-bold text-[#0B6E69]">
                  {t(leadDoctor.qualifications)}
                </div>
              </div>
            </div>
          </div>

          {/* Structured Hospital Consultant Details */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-1.5 rounded bg-[#0B2545] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Award className="h-3.5 w-3.5 text-amber-300" />
              {lang === 'hi' ? 'वरिष्ठ परामर्शदाता एवं सर्जन' : 'Senior Consultant & Lead Surgeon'}
            </div>

            <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0B2545]">
              {t(leadDoctor.name)}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#0B6E69]">
              {t(leadDoctor.role)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {t(leadDoctor.bio)}
            </p>

            {/* Credentials Table */}
            <dl className="mt-5 grid overflow-hidden rounded-lg border border-slate-200 bg-white sm:grid-cols-2">
              {credentialsRows.map((row, idx) => (
                <div
                  key={row.label}
                  className={`p-3.5 ${idx < 2 ? 'border-b border-slate-200' : ''} ${
                    idx % 2 === 0 ? 'sm:border-r sm:border-slate-200' : ''
                  }`}
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 text-xs font-bold text-[#0B2545] sm:text-sm">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Clinical Focus List */}
            <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {lang === 'hi' ? 'मुख्य इलाज व सुविधाएँ' : 'Areas of Clinical Focus'}
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {clinicalFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B6E69]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B6E69] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#095854]"
              >
                <CalendarCheck className="h-4 w-4" />
                {lang === 'hi'
                  ? 'डॉ० पवन कुमार से OPD बुक करें'
                  : 'Book Consultation with Dr. Pawan Kumar'}
              </Link>
              <a
                href={`tel:+91${store.config.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0B2545] transition hover:border-[#0B2545] tabular-nums"
              >
                <PhoneCall className="h-4 w-4 text-[#B91C1C]" />
                +91 {store.config.phones[0]}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Clock className="h-3.5 w-3.5 text-[#0E5A8A]" />
                {lang === 'hi' ? 'प्रतिदिन उपलब्ध' : 'Available Daily'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
