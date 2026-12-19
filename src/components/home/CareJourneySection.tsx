import { useState } from 'react';
import {
  CalendarCheck,
  ChevronDown,
  ClipboardCheck,
  HeartPulse,
  Microscope,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function CareJourneySection() {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps =
    lang === 'hi'
      ? [
          {
            num: '01',
            icon: CalendarCheck,
            title: 'ऑनलाइन / व्हाट्सएप टोकन',
            desc: '30 सेकंड में विभाग चुनें और तुरंत टोकन पर्ची व व्हाट्सएप कन्फर्मेशन पाएँ।',
          },
          {
            num: '02',
            icon: ClipboardCheck,
            title: 'डॉक्टर से जाँच व सलाह',
            desc: 'डॉ० पवन कुमार (MS ऑर्थो) या संबंधित विभाग के विशेषज्ञ डॉक्टर द्वारा पूरी जाँच।',
          },
          {
            num: '03',
            icon: Microscope,
            title: 'X-Ray व Lab जाँच',
            desc: 'अस्पताल में ही Digital X-Ray, ECG, अल्ट्रासाउंड और Dr. Lal PathLabs ब्लड टेस्ट।',
          },
          {
            num: '04',
            icon: HeartPulse,
            title: 'इलाज व फिजियोथेरेपी',
            desc: 'दवा, कंप्यूटर प्लास्टर, Minor OT या फिजियोथेरेपी के साथ पूरी रिकवरी।',
          },
        ]
      : [
          {
            num: '01',
            icon: CalendarCheck,
            title: 'Book OPD Token',
            desc: 'Select your department online in 30 seconds and get an instant token slip plus WhatsApp confirmation.',
          },
          {
            num: '02',
            icon: ClipboardCheck,
            title: 'Specialist Consultation',
            desc: 'Detailed evaluation with Dr. Pawan Kumar (MS Ortho) or our multi-speciality OPD physicians.',
          },
          {
            num: '03',
            icon: Microscope,
            title: 'On-Site Diagnostics',
            desc: 'Digital X-Ray, ECG, Ultrasound (USG), and Authorised Dr. Lal PathLabs tests in the same building.',
          },
          {
            num: '04',
            icon: HeartPulse,
            title: 'Treatment & Rehab',
            desc: 'Guided recovery with pharmacy support, plaster / Minor OT care, and physiotherapy.',
          },
        ];

  const faqs =
    lang === 'hi'
      ? [
          {
            q: 'अस्पताल कहाँ है और OPD का समय क्या है?',
            a: 'हमारा अस्पताल मिथिला चौक, सरस्वती विद्या मंदिर स्कूल के सामने, मनीगाछी (दरभंगा, बिहार 847422) में है। OPD प्रतिदिन सुबह 9:00 बजे से शाम 8:00 बजे तक खुलती है और आपातकालीन फ्रैक्चर व ट्रॉमा सेवा उपलब्ध रहती है।',
          },
          {
            q: 'क्या डिजिटल X-Ray और खून की जाँच (Dr. Lal PathLabs) यहीं होती है?',
            a: 'जी हाँ! हमारे यहाँ Digital X-Ray, ECG, अल्ट्रासाउंड (USG) के साथ-साथ Dr. Lal PathLabs का अधिकृत सैंपल कलेक्शन सेंटर है। खाली पेट शुगर और फुल-बॉडी जाँच के लिए सुबह 7:30 बजे से सैंपल लिया जाता है।',
          },
          {
            q: 'हड्डी और रीढ़ के अलावा यहाँ और कौन-कौन सी सुविधाएँ हैं?',
            a: 'हड्डी, जोड़, रीढ़ (Spine) और फ्रैक्चर इलाज के अलावा हमारे यहाँ स्त्री एवं प्रसूति रोग (Obs & Gynae), बाल रोग (Paediatrics), जेनरल मेडिसिन (बुखार, BP, शुगर), फिजियोथेरेपी, Day-Care और दवा (फार्मेसी) सुविधा उपलब्ध है।',
          },
          {
            q: 'व्हाट्सएप से OPD टोकन कैसे बुक करें?',
            a: 'वेबसाइट पर "OPD बुक करें" दबाएँ, नाम, मोबाइल नंबर, विभाग और समय चुनें। सबमिट करते ही टोकन पर्ची बन जाएगी और अस्पताल के व्हाट्सएप (9325801907) पर आपका विवरण अपने-आप खुल जाएगा।',
          },
        ]
      : [
          {
            q: 'Where is Healton Orthopedics Center located and what are the OPD timings?',
            a: 'We are located at Mithila Chowk, opposite Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Regular OPD runs daily from 9:00 AM to 8:00 PM with emergency fracture & trauma support.',
          },
          {
            q: 'Are Digital X-Ray and Dr. Lal PathLabs blood tests available on-site?',
            a: 'Yes. We operate an Authorised Dr. Lal PathLabs Collection Centre (open from 7:30 AM for fasting blood tests) alongside in-house Digital X-Ray, ECG, and Ultrasound (USG) with same-day doctor review.',
          },
          {
            q: 'Which specialties are available besides Orthopaedics & Spine?',
            a: 'Along with Orthopaedics, Spine & Disc disorders, Trauma/Plaster care, and Physiotherapy, we provide Obstetrics & Gynaecology (Obs & Gynae), Paediatrics, General Medicine (fever, BP, diabetes), Day-Care, and in-house pharmacy support.',
          },
          {
            q: 'How does the online appointment & WhatsApp token work?',
            a: 'Enter your name, 10-digit mobile number, department, and preferred time slot in our booking form. Your printable OPD token is generated immediately and opens directly on our reception WhatsApp desk (+91 9325801907).',
          },
        ];

  return (
    <section className="border-b border-slate-200 bg-[#F4F6F8] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4">
        {/* 4-Step Patient Flow */}
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
            {lang === 'hi' ? 'इलाज और जाँच की आसान सुविधा' : 'Simple Patient Process'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
            {lang === 'hi'
              ? 'परामर्श से इलाज तक 4 आसान चरण'
              : 'From Consultation to Recovery in 4 Steps'}
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-hospital-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-slate-200 tabular-nums">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold text-[#0B2545]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Patient FAQs */}
        <div className="mt-12 grid items-start gap-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0E5A8A]">
              {lang === 'hi' ? 'जरूरी जानकारी' : 'Patient FAQs'}
            </span>
            <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#0B2545] sm:text-2xl">
              {lang === 'hi'
                ? 'अक्सर पूछे जाने वाले सवाल'
                : 'Frequently Asked Questions'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {lang === 'hi'
                ? 'किसी भी अन्य जानकारी के लिए 9325801907 पर कॉल या व्हाट्सएप करें।'
                : 'Need help with OPD timings or lab tests? Call or WhatsApp us at +91 9325801907.'}
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 lg:col-span-8">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-white first:rounded-t-lg last:rounded-b-lg">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0B2545] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0B6E69] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
