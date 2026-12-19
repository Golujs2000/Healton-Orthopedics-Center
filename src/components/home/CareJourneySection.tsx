import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function CareJourneySection() {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs =
    lang === 'hi'
      ? [
          {
            q: 'क्या यहाँ आपातकालीन फ्रैक्चर एवं ट्रॉमा सेवा उपलब्ध है?',
            a: 'जी हाँ। फ्रैक्चर, दुर्घटना चोट, तेज दर्द और आपातकालीन समस्या के लिए आप +91 9325801907 या +91 9661772013 पर कभी भी संपर्क कर सकते हैं।',
          },
          {
            q: 'यहाँ के प्रमुख हड्डी एवं रीढ़ विशेषज्ञ कौन हैं?',
            a: 'डॉ० पवन कुमार (M.B.B.S., M.S. ऑर्थोपेडिक्स) — हड्डी, जोड़, रीढ़ (Spine), स्लिप डिस्क, साइटिका और फ्रैक्चर सर्जन।',
          },
          {
            q: 'क्या Digital X-Ray, अल्ट्रासाउंड, ECG और Dr Lal PathLabs जाँच यहीं होती है?',
            a: 'जी हाँ। Digital X-Ray, ECG, अल्ट्रासाउंड (USG) और Dr Lal PathLabs अधिकृत सैंपल कलेक्शन सेंटर इसी परिसर में है। खाली पेट ब्लड सैंपल सुबह 7:30 बजे से उपलब्ध है।',
          },
          {
            q: 'नियमित OPD का समय क्या है?',
            a: 'सोमवार से रविवार प्रतिदिन सुबह 9:00 बजे से शाम 8:00 बजे तक।',
          },
          {
            q: 'हड्डी व रीढ़ के अलावा यहाँ और कौन-से विभाग उपलब्ध हैं?',
            a: 'स्त्री एवं प्रसूति रोग (Obs & Gynae), बाल एवं शिशु रोग (Paediatrics), जेनरल मेडिसिन (बुखार, BP, शुगर), फिजियोथेरेपी और Day-Care सेवा।',
          },
        ]
      : [
          {
            q: 'Is emergency fracture & trauma care available at Healton Orthopedics Center?',
            a: 'Yes. For fractures, road accidents, acute pain, and medical emergencies, call +91 9325801907 or +91 9661772013 anytime.',
          },
          {
            q: 'Who is the lead Orthopaedic & Spine specialist?',
            a: 'Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics), specializing in bone, joint, spine, slip disc, sciatica, and fracture/trauma care.',
          },
          {
            q: 'Are Digital X-Ray, Ultrasound, ECG and Dr Lal PathLabs tests available inside?',
            a: 'Yes. Digital X-Ray, ECG, Ultrasound (USG), and our Authorised Dr. Lal PathLabs Collection Centre are all inside the campus. Fasting sample collection opens daily at 7:30 AM.',
          },
          {
            q: 'What are the regular OPD timings?',
            a: 'Monday to Sunday: 9:00 AM – 8:00 PM daily.',
          },
          {
            q: 'Which specialties are available besides Orthopaedics & Spine?',
            a: 'Obstetrics & Gynaecology, Paediatrics, General Medicine (fever, BP, diabetes), Physiotherapy, Day-Care, and an in-house pharmacy.',
          },
        ];

  return (
    <section className="border-b border-[#E5E9F0] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
            <span>{lang === 'hi' ? 'सामान्य प्रश्न' : 'Frequently Asked Questions'}</span>
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
          </div>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
            {lang === 'hi'
              ? 'मरीजों व परिवारों के लिए जरूरी जानकारी'
              : 'Quick Answers for Patients & Families'}
          </h2>
        </div>

        <div className="mt-8 space-y-2.5">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-[#E5E9F0] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#F6F8FB]"
                >
                  <span className="text-sm font-bold text-[#0A224E]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0B7A4B] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E5E9F0] bg-[#F6F8FB]/70 px-5 py-3.5 text-xs leading-relaxed text-[#4A5568] sm:text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
