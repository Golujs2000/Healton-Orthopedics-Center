import { useState } from 'react';
import {
  CalendarCheck,
  ChevronDown,
  ClipboardCheck,
  HeartPulse,
  HelpCircle,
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
            desc: 'वेबसाइट पर 30 सेकंड में विभाग चुनें और तुरंत प्रिंटेबल टोकन पर्ची व व्हाट्सएप कन्फर्मेशन पाएँ।',
          },
          {
            num: '02',
            icon: ClipboardCheck,
            title: 'विशेषज्ञ डॉक्टर परामर्श',
            desc: 'डॉ० पवन कुमार (MS ऑर्थो) या संबंधित विभाग के विशेषज्ञ डॉक्टर द्वारा विस्तृत जाँच।',
          },
          {
            num: '03',
            icon: Microscope,
            title: 'इन-हाउस एक्स-रे व पैथलैब',
            desc: 'परिसर में ही डिजिटल एक्स-रे, ईसीजी, अल्ट्रासाउंड और डॉ लाल पैथलैब्स रक्त जाँच की सुविधा।',
          },
          {
            num: '04',
            icon: HeartPulse,
            title: 'सटीक इलाज व फिजियोथेरेपी',
            desc: 'दवा, कंप्यूटर प्लास्टर, माइनर ओटी या फिजियोथेरेपी के साथ पूर्ण स्वास्थ्य लाभ।',
          },
        ]
      : [
          {
            num: '01',
            icon: CalendarCheck,
            title: 'Instant WhatsApp Token',
            desc: 'Choose your department online in 30 seconds, get a printable OPD token slip, and connect on WhatsApp.',
          },
          {
            num: '02',
            icon: ClipboardCheck,
            title: 'Specialist OPD Evaluation',
            desc: 'Thorough clinical consultation with Dr. Pawan Kumar (MS Ortho) or our polyclinic specialists.',
          },
          {
            num: '03',
            icon: Microscope,
            title: 'On-Site X-Ray & PathLabs',
            desc: 'Digital X-Ray, ECG, Ultrasound, and Authorised Dr. Lal PathLabs testing in the same building.',
          },
          {
            num: '04',
            icon: HeartPulse,
            title: 'Treatment & Rehab Follow-Up',
            desc: 'Guided recovery with pharmacy support, computer plaster/Minor OT, and physiotherapy.',
          },
        ];

  const faqs =
    lang === 'hi'
      ? [
          {
            q: 'क्लिनिक कहाँ स्थित है और ओपीडी का समय क्या है?',
            a: 'हमारा क्लिनिक मिथिला चौक, सरस्वती विद्या मंदिर स्कूल के सामने, मनीगाछी (दरभंगा, बिहार 847422) में स्थित है। ओपीडी प्रतिदिन सुबह 9:00 बजे से शाम 8:00 बजे तक खुलती है और आपातकालीन फ्रैक्चर/ट्रोमा सेवा उपलब्ध रहती है।',
          },
          {
            q: 'क्या डिजिटल एक्स-रे और डॉ लाल पैथलैब्स की जाँच क्लिनिक में ही होती है?',
            a: 'जी हाँ! हमारे यहाँ डिजिटल एक्स-रे, ईसीजी, अल्ट्रासाउंड (USG) के साथ-साथ डॉ लाल पैथलैब्स (Dr. Lal PathLabs) का अधिकृत कलेक्शन सेंटर है। सुबह 7:30 बजे से खाली पेट (Fasting) ब्लड सैंपल की सुविधा उपलब्ध है।',
          },
          {
            q: 'हड्डी रोग के अलावा और कौन-कौन से विभाग उपलब्ध हैं?',
            a: 'ऑर्थोपेडिक्स और ट्रोमा के अलावा हमारे पॉलीक्लिनिक में स्त्री एवं प्रसूति रोग (Obs & Gynae), बाल एवं शिशु रोग (Pediatrics), जेनरल मेडिसिन (बुखार, बीपी, शुगर), यूरोलॉजी (पथरी व मूत्र रोग) और फिजियोथेरेपी विभाग उपलब्ध हैं।',
          },
          {
            q: 'व्हाट्सएप से परामर्श टोकन कैसे बुक करें?',
            a: 'वेबसाइट पर "परामर्श बुक करें" बटन दबाएँ, मरीज का नाम, मोबाइल नंबर, विभाग और तारीख चुनें। सबमिट करते ही टोकन पर्ची बन जाएगी और क्लिनिक के व्हाट्सएप (9325801907) पर आपका विवरण स्वतः खुल जाएगा।',
          },
        ]
      : [
          {
            q: 'Where is Healton Orthopedics Center located and what are the OPD timings?',
            a: 'We are located at Mithila Chowk, opposite Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Regular OPD runs daily from 9:00 AM to 8:00 PM with emergency fracture & trauma care support.',
          },
          {
            q: 'Are Digital X-Ray and Dr. Lal PathLabs blood tests available on-site?',
            a: 'Yes. We are an Authorised Collection Centre for Dr. Lal PathLabs (open from 7:30 AM for fasting blood tests) and also provide in-house Digital X-Ray, ECG, and Ultrasound (USG) with same-day doctor review.',
          },
          {
            q: 'Which medical specialties are available besides Orthopedics?',
            a: 'Along with Orthopedics, Joint/Spine & Trauma care, our Super Speciality Polyclinic offers Obstetrics & Gynecology (Obs & Gynae), Pediatrics, General Medicine, Urology (kidney stone & urinary care), and Physiotherapy.',
          },
          {
            q: 'How does the online WhatsApp booking & token slip work?',
            a: 'Fill in your name, 10-digit mobile number, department, and preferred slot in our booking form. Your token ID is saved immediately with a printable OPD slip, and WhatsApp opens directly to our reception desk (+91 9325801907).',
          },
        ];

  return (
    <section className="bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4">
        {/* 4-Step Care Journey */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
            {lang === 'hi' ? 'सरल एवं पारदर्शी प्रक्रिया' : 'Seamless Patient Experience'}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {lang === 'hi'
              ? '4 आसान चरणों में परामर्श से पूर्ण स्वास्थ्य तक'
              : 'How Your Care Journey Works'}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50/70 to-white p-6 shadow-2xs transition hover:border-sky-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-sky-100">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 grid items-start gap-8 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-700">
              <HelpCircle className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'सामान्य प्रश्न' : 'Patient FAQs'}
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
              {lang === 'hi'
                ? 'मरीजों द्वारा अक्सर पूछे जाने वाले सवाल'
                : 'Frequently Asked Questions'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {lang === 'hi'
                ? 'यदि आपका कोई अन्य प्रश्न है, तो हमें 9325801907 पर कॉल या व्हाट्सएप करें।'
                : 'Have another question about OPD timings or lab tests? Call or WhatsApp us anytime at +91 9325801907.'}
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-bold text-slate-900 sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-sky-600 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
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
