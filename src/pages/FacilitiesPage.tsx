import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  FlaskConical,
  Pill,
  ScanLine,
  ShieldPlus,
} from 'lucide-react';
import { GallerySection } from '../components/home/GallerySection';
import { useLanguage } from '../context/LanguageContext';
import { SeoHead } from '../components/seo/SeoHead';

export function FacilitiesPage() {
  const { lang, localizedPath } = useLanguage();

  const facilities =
    lang === 'hi'
      ? [
          {
            icon: ScanLine,
            title: 'डिजिटल X-Ray, ECG व अल्ट्रासाउंड (USG)',
            desc: 'हड्डी व रीढ़ के साफ डिजिटल X-Ray, दिल की ECG और अल्ट्रासाउंड जाँच — उसी दिन डॉक्टर द्वारा रिपोर्ट समीक्षा।',
            timing: 'सुबह 8:00 – शाम 8:00',
            to: '/departments/diagnostics-lab',
          },
          {
            icon: FlaskConical,
            title: 'Dr Lal PathLabs अधिकृत कलेक्शन सेंटर',
            desc: 'खून, पेशाब, शुगर, थायराइड, किडनी, लिवर और फुल-बॉडी जाँच। सुबह 7:30 बजे से खाली पेट सैंपल सुविधा।',
            timing: 'सुबह 7:30 – शाम 7:00',
            to: '/departments/diagnostics-lab',
          },
          {
            icon: ShieldPlus,
            title: 'Minor OT एवं कंप्यूटर प्लास्टर रूम',
            desc: 'स्वच्छ Minor OT में फ्रैक्चर प्लास्टर, स्टील रॉड/प्लेट लगाने व निकालने, टाँके और ड्रेसिंग की सुविधा।',
            timing: 'प्रतिदिन + आपातकालीन',
            to: '/departments/fracture-trauma',
          },
          {
            icon: Activity,
            title: 'फिजियोथेरेपी एवं रिहैब यूनिट',
            desc: 'प्लास्टर के बाद जकड़न, कमर-गर्दन दर्द, गठिया और लकवा रिकवरी के लिए सिकाई व एक्सरसाइज थेरेपी।',
            timing: 'सुबह 9:00 – शाम 7:00',
            to: '/departments/physiotherapy',
          },
          {
            icon: Pill,
            title: 'इन-हाउस फार्मेसी (दवा सुविधा)',
            desc: 'डॉक्टर के पर्चे के अनुसार सभी जरूरी और असली दवाएँ अस्पताल परिसर के अंदर ही उपलब्ध।',
            timing: 'सुबह 9:00 – शाम 8:00',
            to: '/book-appointment',
          },
          {
            icon: Check,
            title: 'Day-Care व स्लाइन (IV) सुविधा',
            desc: 'कमजोरी, बुखार या डिहाइड्रेशन में दिन के समय आरामदायक बेड और देखभाल।',
            timing: 'OPD समय में उपलब्ध',
            to: '/departments/general-medicine',
          },
        ]
      : [
          {
            icon: ScanLine,
            title: 'Digital X-Ray, ECG & Ultrasound (USG)',
            desc: 'High-clarity fracture & spine X-Rays, cardiac ECG screening, and USG with same-day doctor review.',
            timing: '8:00 AM – 8:00 PM',
            to: '/departments/diagnostics-lab',
          },
          {
            icon: FlaskConical,
            title: 'Authorised Dr Lal PathLabs Centre',
            desc: 'Blood, urine, thyroid, sugar, kidney, liver, and full-body panels. Fasting sample collection from 7:30 AM.',
            timing: '7:30 AM – 7:00 PM',
            to: '/departments/diagnostics-lab',
          },
          {
            icon: ShieldPlus,
            title: 'Minor OT & Guided Plaster Room',
            desc: 'Computer-guided POP/fibre casting, steel implant fixation/removal, sterile suturing, and dressing.',
            timing: 'Daily + Emergency',
            to: '/departments/fracture-trauma',
          },
          {
            icon: Activity,
            title: 'Physiotherapy & Rehab Unit',
            desc: 'Post-fracture stiffness recovery, frozen shoulder care, spine rehab, and paralysis mobility therapy.',
            timing: '9:00 AM – 7:00 PM',
            to: '/departments/physiotherapy',
          },
          {
            icon: Pill,
            title: 'In-House Pharmacy',
            desc: 'Genuine prescribed orthopaedic, general, and paediatric medicines readily available on-site.',
            timing: '9:00 AM – 8:00 PM',
            to: '/book-appointment',
          },
          {
            icon: Check,
            title: 'Day-Care & IV Observation',
            desc: 'Comfortable daytime bed observation and IV drip support for fever, weakness, or recovery.',
            timing: 'During OPD Hours',
            to: '/departments/general-medicine',
          },
        ];

  return (
    <div className="bg-white">
      <SeoHead page="facilities" />
      <section className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
            <span>{lang === 'hi' ? 'अस्पताल सुविधाएँ' : 'Infrastructure & Facilities'}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A224E] sm:text-4xl">
            {lang === 'hi'
              ? 'आधुनिक जाँच एवं इलाज सुविधाएँ एक ही परिसर में'
              : 'On-Campus Facilities & Diagnostic Services'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4A5568] sm:text-base">
            {lang === 'hi'
              ? 'मिथिला चौक, मनीगाछी में मरीजों को बाहर भागदौड़ से बचाने के लिए सभी जरूरी जाँच व इलाज सुविधाएँ।'
              : 'Everything needed for rapid diagnosis, safe outpatient care, and smooth recovery inside our Manigachhi facility.'}
          </p>
        </div>
      </section>

      <section className="border-b border-[#E5E9F0] bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                to={localizedPath(f.to)}
                className="pdf-card group flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0A224E] group-hover:bg-[#E9F6EF] group-hover:text-[#0B7A4B]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-extrabold text-[#0A224E] group-hover:text-[#0B7A4B]">
                    {f.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A5568] sm:text-sm">
                    {f.desc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5E9F0] pt-4 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Clock className="h-3.5 w-3.5" />
                    {f.timing}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#0A224E] group-hover:text-[#0B7A4B]">
                    {lang === 'hi' ? 'आगे देखें' : 'Learn More'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <GallerySection />
    </div>
  );
}
