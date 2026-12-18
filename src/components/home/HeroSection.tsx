import { Link } from 'react-router-dom';
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function HeroSection() {
  const { store } = useClinicStore();
  const { lang, t, localizedPath } = useLanguage();

  if (!store) return null;
  const { config, doctors } = store;
  const leadDoctor = doctors.find((d) => d.isLead) || doctors[0];

  const trustPills =
    lang === 'hi'
      ? [
          'हड्डी, नस, जोड़ एवं रीढ़ विशेषज्ञ',
          'कंप्यूटर प्लास्टर व माइनर ओटी',
          'स्त्री-प्रसूति, बाल रोग, मेडिसिन व यूरोलॉजी',
          'डिजिटल एक्स-रे, ईसीजी, अल्ट्रासाउंड व डॉ लाल पैथलैब्स',
        ]
      : [
          'Bone, Joint, Nerve & Spine Care',
          'Computer Plaster & Minor OT',
          'Obs & Gynae • Pediatrics • Medicine • Urology',
          'Digital X-Ray, ECG, USG & Dr. Lal PathLabs',
        ];

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-teal-50/70 py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-12">
        {/* Left Hero Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-sky-700 shadow-xs">
            <ShieldCheck className="h-4 w-4 text-teal-600" />
            {lang === 'hi'
              ? 'मनीगाछी, दरभंगा का विश्वसनीय सुपर स्पेशियलिटी पॉलीक्लिनिक'
              : 'Trusted Super Speciality Polyclinic in Manigachhi, Darbhanga'}
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            {lang === 'hi' ? (
              <>
                हिल्टन ऑर्थोपेडिक्स सेंटर —{' '}
                <span className="text-sky-600">हड्डी, नस, स्त्री व बाल रोग, मेडिसिन और यूरोलॉजी</span>{' '}
                की संपूर्ण देखभाल
              </>
            ) : (
              <>
                Complete{' '}
                <span className="text-sky-600">Orthopedic, Trauma &amp; Multi-Speciality</span>{' '}
                Care Under One Roof
              </>
            )}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {lang === 'hi'
              ? 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक) के नेतृत्व में फ्रैक्चर, जोड़-रीढ़ दर्द, स्त्री एवं प्रसूति रोग, बाल रोग, जेनरल मेडिसिन, यूरोलॉजी, फिजियोथेरेपी, एक्स-रे व डॉ लाल पैथलैब्स की एकीकृत सुविधा।'
              : 'Led by Dr. Pawan Kumar (MBBS, MS Orthopedics), offering expert Bone & Spine care, Obs & Gynae, Pediatrics, General Medicine, Urology, Physiotherapy, Digital X-Ray, and Authorised Dr. Lal PathLabs diagnostics.'}
          </p>

          {/* Trust Pills */}
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {trustPills.map((pill) => (
              <div
                key={pill}
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 shadow-2xs sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                <span>{pill}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={localizedPath('/book-appointment')}
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              {lang === 'hi' ? 'व्हाट्सएप से अपॉइंटमेंट बुक करें' : 'Book Appointment on WhatsApp'}
            </Link>

            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-3.5 text-sm font-bold text-sky-700 shadow-xs transition hover:bg-sky-50 sm:text-base"
            >
              <Phone className="h-4 w-4" />
              {lang === 'hi' ? `कॉल करें: ${config.phones[0]}` : `Call ${config.phones[0]}`}
            </a>

            <Link
              to={localizedPath('/my-appointments')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <CalendarCheck className="h-4 w-4 text-sky-600" />
              {lang === 'hi' ? 'मेरी बुकिंग देखें' : 'My Bookings'}
            </Link>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
            <MapPin className="h-4 w-4 shrink-0 text-sky-600" />
            <span>{t(config.address)}</span>
          </div>
        </div>

        {/* Right Hero Doctor Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md sm:p-5">
            <div className="relative overflow-hidden rounded-xl bg-sky-50">
              <img
                src={leadDoctor.photo}
                alt={t(leadDoctor.name)}
                className="h-[340px] w-full object-cover object-top sm:h-[390px]"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/80 bg-white/95 p-3 shadow-sm backdrop-blur-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-lg font-bold text-slate-900">
                      {t(leadDoctor.name)}
                    </div>
                    <div className="text-xs font-semibold text-sky-700">
                      {t(leadDoctor.qualifications)}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      {t(leadDoctor.role)}
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700 border border-teal-200">
                    <Award className="h-3.5 w-3.5" />
                    {lang === 'hi' ? 'प्रतिदिन ओपीडी' : 'Daily OPD'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 text-center text-xs">
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-2.5">
                <div className="font-bold text-amber-900">Dr. Lal PathLabs</div>
                <div className="mt-0.5 text-amber-800">
                  {lang === 'hi' ? 'अधिकृत जाँच केंद्र' : 'Authorised Collection Centre'}
                </div>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-2.5">
                <div className="font-bold text-sky-900">X-Ray • ECG • USG</div>
                <div className="mt-0.5 text-sky-800">
                  {lang === 'hi' ? 'तुरंत डिजिटल रिपोर्ट' : 'Same-Day Digital Reports'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
