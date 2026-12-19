import { Link } from 'react-router-dom';
import { Calendar, Check, Clock, Phone } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function DoctorSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const leadDoctor = store.doctors.find((d) => d.isLead) || store.doctors[0];

  const credentials =
    lang === 'hi'
      ? [
          { label: 'विशेषज्ञता', value: 'हड्डी, जोड़, रीढ़ (Spine) एवं ट्रॉमा सर्जन' },
          { label: 'OPD समय', value: t(leadDoctor.opdHours) },
          { label: 'स्थान', value: 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा – 847422' },
        ]
      : [
          { label: 'Speciality', value: 'Orthopaedic, Joint, Spine & Trauma Surgeon' },
          { label: 'OPD Schedule', value: t(leadDoctor.opdHours) },
          { label: 'Location', value: 'Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga – 847422' },
        ];

  const expertise =
    lang === 'hi'
      ? [
          'फ्रैक्चर इलाज, प्लास्टर / POP व स्टील फिक्सेशन',
          'रीढ़ (Spine), स्लिप डिस्क व साइटिका इलाज',
          'घुटने, कमर, गर्दन व जोड़ दर्द का प्रबंधन',
          'ट्रॉमा चोट, Minor OT व फिजियोथेरेपी मार्गदर्शन',
        ]
      : [
          'Fracture treatment, Plaster / POP & implant fixation',
          'Spine disorders, Slip Disc & Sciatica care',
          'Knee, back, neck & joint pain management',
          'Accident trauma, Minor OT & mobility rehab',
        ];

  return (
    <section id="doctor" className="border-b border-[#E5E9F0] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
              <span className="h-0.5 w-6 bg-[#0B7A4B]" />
              <span>{lang === 'hi' ? 'प्रमुख चिकित्सक नेतृत्व' : 'Clinical Leadership'}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
              {lang === 'hi' ? 'हमारे प्रमुख विशेषज्ञ डॉक्टर' : 'Meet Our Lead Specialist'}
            </h2>
          </div>
          <Link
            to={localizedPath('/about')}
            className="text-xs font-bold text-[#0A224E] hover:text-[#0B7A4B]"
          >
            {lang === 'hi' ? 'अस्पताल परिचय देखें →' : 'View Hospital Profile →'}
          </Link>
        </div>

        {/* Clean Lead Specialist Card (Matching PDF Page 2) */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white p-5 shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)] sm:p-7">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Real Portrait of Dr. Pawan Kumar */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-[#E5E9F0] bg-[#F6F8FB]">
                <img
                  src={leadDoctor.photo}
                  alt={t(leadDoctor.name)}
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Credentials & Actions */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
                    {t(leadDoctor.name)}
                  </h3>
                  <div className="mt-0.5 text-sm font-bold text-[#0B7A4B]">
                    {t(leadDoctor.qualifications)}
                  </div>
                </div>
                <span className="rounded bg-[#E9F6EF] px-2.5 py-1 text-[11px] font-bold text-[#0B7A4B]">
                  {lang === 'hi' ? 'OPD उपलब्ध' : 'OPD Available'}
                </span>
              </div>

              <dl className="mt-5 divide-y divide-[#E5E9F0] border-y border-[#E5E9F0] text-xs sm:text-sm">
                {credentials.map((row) => (
                  <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                    <dt className="font-semibold text-[#64748B] sm:col-span-3">
                      {row.label}
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 font-bold text-[#0A224E] sm:col-span-9">
                      {row.label === 'OPD Schedule' || row.label === 'OPD समय' ? (
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#0B7A4B]" />
                      ) : null}
                      <span>{row.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {lang === 'hi' ? 'प्रमुख विशेषज्ञता क्षेत्र' : 'Areas of Clinical Expertise'}
                </div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {expertise.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-semibold text-[#0A224E]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B7A4B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B7A4B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#08633D]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}</span>
                </Link>
                <a
                  href={`tel:+91${store.config.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E9F0] bg-white px-5 py-2.5 text-xs font-bold text-[#0A224E] transition hover:border-[#0A224E] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0B7A4B]" />
                  <span>+91 {store.config.phones[0]}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
