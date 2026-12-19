import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Check,
  ChevronRight,
  FlaskConical,
  HeartHandshake,
  Layers,
  ScanLine,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface SidebarDept {
  id: string;
  slug: string;
  bookDept: string;
  icon: React.ComponentType<{ className?: string }>;
  tabLabel: { en: string; hi: string };
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  body: { en: string; hi: string };
  services: { en: string[]; hi: string[] };
}

const SIDEBAR_DEPTS: SidebarDept[] = [
  {
    id: 'ortho-bone-joint',
    slug: 'orthopaedics-spine',
    bookDept: 'orthopedics-spine',
    icon: Bone,
    tabLabel: { en: 'Orthopaedic (Bone & Joint)', hi: 'हड्डी व जोड़ रोग (Orthopaedic)' },
    title: { en: 'Orthopaedic (Bone & Joint)', hi: 'हड्डी एवं जोड़ रोग विभाग' },
    subtitle: {
      en: 'Comprehensive bone, joint, spine, and arthritis care led by Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics).',
      hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) के नेतृत्व में हड्डी, जोड़ और गठिया का पूरा इलाज।',
    },
    body: {
      en: 'Patients across Manigachhi and Darbhanga undergo thorough clinical evaluation and Digital X-Ray imaging before treatment. Simple fractures are managed with computer-guided plastering, while complex trauma and joint disorders receive structured medical and surgical care.',
      hi: 'मनीगाछी और दरभंगा के मरीजों की पूरी जाँच और डिजिटल X-Ray के बाद सटीक इलाज किया जाता है — चाहे गठिया, पुराना जोड़ दर्द हो या फ्रैक्चर व प्लास्टर।',
    },
    services: {
      en: [
        'Fracture treatment & Plaster / POP',
        'Knee, shoulder, hip & back pain care',
        'Spine disorders, Slip Disc & Sciatica',
        'Steel implant fixation & removal',
      ],
      hi: [
        'फ्रैक्चर इलाज व कंप्यूटर प्लास्टर / POP',
        'घुटना, कंधा, कूल्हा व कमर दर्द इलाज',
        'रीढ़ (Spine), स्लिप डिस्क व साइटिका',
        'स्टील प्लेट/रॉड लगाना व निकालना',
      ],
    },
  },
  {
    id: 'trauma-plaster',
    slug: 'fracture-trauma',
    bookDept: 'trauma-plaster-ot',
    icon: ShieldPlus,
    tabLabel: { en: 'Trauma & Fracture Injury', hi: 'ट्रोमा, फ्रैक्चर व Minor OT' },
    title: { en: 'Trauma, Fracture & Minor OT', hi: 'ट्रोमा केयर, फ्रैक्चर व Minor OT' },
    subtitle: {
      en: 'Rapid stabilization for road accidents, falls, acute fractures, wounds, and minor surgical procedures.',
      hi: 'सड़क दुर्घटना, गिरने से फ्रैक्चर, चोट, घाव और Minor OT के लिए तुरंत आपातकालीन इलाज।',
    },
    body: {
      en: 'Equipped with in-house Digital X-Ray review, plaster room, sterile dressing, and minor OT facilities for safe emergency management and follow-up.',
      hi: 'इन-हाउस डिजिटल X-Ray, प्लास्टर रूम, ड्रेसिंग और माइनर ओटी की सुरक्षित व्यवस्था एक ही जगह उपलब्ध।',
    },
    services: {
      en: [
        'Computer-guided plastering',
        'Steel rod / plate fixation & removal',
        'Sterile suturing & wound dressing',
        'Dislocation reduction & acute care',
      ],
      hi: [
        'कंप्यूटर देख कर सटीक प्लास्टर',
        'स्टील रॉड/प्लेट लगाना व निकालना',
        'टाँके (Suturing) व ड्रेसिंग सुविधा',
        'हड्डी खिसकने व चोट का तुरंत इलाज',
      ],
    },
  },
  {
    id: 'spine-back',
    slug: 'spine-slip-disc',
    bookDept: 'orthopedics-spine',
    icon: Layers,
    tabLabel: { en: 'Spine & Back Pain Care', hi: 'रीढ़ (Spine) व कमर दर्द' },
    title: { en: 'Spine, Slip Disc & Back Pain Care', hi: 'रीढ़ (Spine), स्लिप डिस्क व कमर दर्द' },
    subtitle: {
      en: 'Targeted diagnosis and pain management for lumbar slip disc, sciatica, cervical spondylitis, and nerve pain.',
      hi: 'स्लिप डिस्क, साइटिका, गर्दन दर्द (Cervical) और नस दबने की समस्या का विशेषज्ञ इलाज।',
    },
    body: {
      en: 'We focus on accurate nerve evaluation, conservative medication, spine-strengthening rehabilitation, and targeted guidance to restore comfortable daily movement.',
      hi: 'सही नस जाँच, दवा, फिजियोथेरेपी और एक्सरसाइज मार्गदर्शन के साथ कमर व गर्दन दर्द से राहत।',
    },
    services: {
      en: [
        'Slip disc & chronic back pain',
        'Sciatica & radiating leg pain',
        'Cervical spondylosis & neck stiffness',
        'Nerve compression consultation',
      ],
      hi: [
        'स्लिप डिस्क व पुराना कमर दर्द',
        'साइटिका व पैर में झनझनाहट/दर्द',
        'गर्दन दर्द (Cervical) व जकड़न',
        'नस दबने की समस्या का परामर्श',
      ],
    },
  },
  {
    id: 'physio-rehab',
    slug: 'physiotherapy',
    bookDept: 'physiotherapy',
    icon: Activity,
    tabLabel: { en: 'Physiotherapy & Rehab', hi: 'फिजियोथेरेपी व रिहैब' },
    title: { en: 'Physiotherapy & Spine Rehabilitation', hi: 'फिजियोथेरेपी एवं रिहैबिलिटेशन' },
    subtitle: {
      en: 'Post-fracture stiffness recovery, frozen shoulder care, back strengthening, and paralysis mobility therapy.',
      hi: 'प्लास्टर खुलने के बाद जकड़न, फ्रोजन शोल्डर, कमर दर्द और लकवा रिकवरी थेरेपी।',
    },
    body: {
      en: 'Individualized recovery sessions coordinated directly with Dr. Pawan Kumar so bone, joint, and spine patients regain strength and mobility safely.',
      hi: 'डॉ० पवन कुमार के मार्गदर्शन में एक्सरसाइज और सिकाई थेरेपी ताकि मरीज जल्दी चल-फिर सके।',
    },
    services: {
      en: [
        'Post-plaster joint mobility',
        'Frozen shoulder & knee rehab',
        'Paralysis & stroke recovery',
        'Electrotherapy & pain relief',
      ],
      hi: [
        'प्लास्टर के बाद जोड़ की जकड़न',
        'फ्रोजन शोल्डर व घुटना थेरेपी',
        'लकवा (Paralysis) रिकवरी',
        'मशीन द्वारा दर्द निवारण थेरेपी',
      ],
    },
  },
  {
    id: 'diagnostics-lab',
    slug: 'diagnostics-lab',
    bookDept: 'lal-pathlabs',
    icon: ScanLine,
    tabLabel: { en: 'Diagnostic & Lab Services', hi: 'जाँच एवं Dr. Lal PathLabs' },
    title: { en: 'Diagnostic Imaging & Authorised Lab', hi: 'डिजिटल X-Ray, ECG, USG व पैथलैब' },
    subtitle: {
      en: 'In-house Digital X-Ray, Ultrasound (USG), ECG, and Authorised Dr. Lal PathLabs blood & pathology testing.',
      hi: 'एक ही छत के नीचे डिजिटल X-Ray, ECG, अल्ट्रासाउंड और Dr. Lal PathLabs खून जाँच।',
    },
    body: {
      en: 'Fasting blood sample collection begins daily at 7:30 AM. All imaging and lab reports are reviewed directly by our physicians for faster treatment decisions.',
      hi: 'सुबह 7:30 बजे से खाली पेट सैंपल कलेक्शन उपलब्ध। सभी रिपोर्ट सीधे डॉक्टर द्वारा देखी जाती हैं।',
    },
    services: {
      en: [
        'Fracture & spine Digital X-Ray',
        'ECG heart screening & USG',
        'Sugar, thyroid, kidney & liver panels',
        'Full-body preventive health packages',
      ],
      hi: [
        'फ्रैक्चर व रीढ़ का डिजिटल X-Ray',
        'ECG व अल्ट्रासाउंड (USG)',
        'शुगर, थायराइड, किडनी व लिवर जाँच',
        'फुल-बॉडी हेल्थ पैकेज',
      ],
    },
  },
  {
    id: 'general-med',
    slug: 'general-medicine',
    bookDept: 'general-medicine',
    icon: Stethoscope,
    tabLabel: { en: 'General Medicine OPD', hi: 'जेनरल मेडिसिन OPD' },
    title: { en: 'General Medicine & Day-Care OPD', hi: 'जेनरल मेडिसिन एवं Day-Care' },
    subtitle: {
      en: 'Daily physician care for fever, infections, Blood Pressure (BP), Diabetes (Sugar), thyroid, and gastric concerns.',
      hi: 'बुखार, टाइफाइड, BP, शुगर (Diabetes), थायराइड, गैस व सामान्य बीमारी का इलाज।',
    },
    body: {
      en: 'Supported by day-care observation beds, IV drip facility, and an in-house pharmacy for prompt outpatient recovery.',
      hi: 'Day-Care देखभाल, स्लाइन (IV) और अस्पताल में ही दवा (फार्मेसी) सुविधा उपलब्ध।',
    },
    services: {
      en: [
        'Fever, typhoid & seasonal infections',
        'BP, Diabetes & thyroid monitoring',
        'Day-care IV drip observation',
        'In-house pharmacy support',
      ],
      hi: [
        'बुखार, टाइफाइड व मौसमी संक्रमण',
        'BP, शुगर व थायराइड प्रबंधन',
        'Day-Care स्लाइन (IV) सुविधा',
        'अस्पताल में दवा (फार्मेसी) उपलब्ध',
      ],
    },
  },
  {
    id: 'obs-gynae-tab',
    slug: 'obs-gynae',
    bookDept: 'obs-gynae',
    icon: HeartHandshake,
    tabLabel: { en: 'Gynaecology & Obstetrics', hi: 'स्त्री एवं प्रसूति रोग' },
    title: { en: 'Gynaecology & Obstetrics (Obs & Gynae)', hi: 'स्त्री एवं प्रसूति रोग विभाग' },
    subtitle: {
      en: 'Dedicated women’s healthcare including antenatal pregnancy checkups (ANC), PCOD, and menstrual wellness.',
      hi: 'गर्भावस्था जाँच (ANC), माहवारी व PCOD इलाज और महिला स्वास्थ्य परामर्श।',
    },
    body: {
      en: 'Respectful, private consultation paired with on-site Ultrasound (USG) and Dr. Lal PathLabs antenatal blood panels.',
      hi: 'अल्ट्रासाउंड (USG) और Dr. Lal PathLabs गर्भावस्था जाँच सुविधा के साथ महिला विशेषज्ञ परामर्श।',
    },
    services: {
      en: [
        'Antenatal & pregnancy checkups (ANC)',
        'PCOD & menstrual disorder care',
        'Postnatal recovery guidance',
        'Ultrasound & ANC lab packages',
      ],
      hi: [
        'गर्भावस्था जाँच (ANC) व सलाह',
        'माहवारी व PCOD का इलाज',
        'प्रसूति के बाद देखभाल',
        'अल्ट्रासाउंड व ANC ब्लड पैकेज',
      ],
    },
  },
  {
    id: 'pediatrics-tab',
    slug: 'pediatrics',
    bookDept: 'pediatrics',
    icon: Baby,
    tabLabel: { en: 'Child Care & Paediatrics', hi: 'बाल एवं शिशु रोग' },
    title: { en: 'Child Care & Paediatrics', hi: 'बाल एवं शिशु रोग विभाग' },
    subtitle: {
      en: 'Gentle medical attention for newborns, infants, and children covering fever, nutrition, and vaccination.',
      hi: 'नवजात शिशु और बच्चों का इलाज, बुखार, विकास जाँच और टीकाकरण (Vaccination) सलाह।',
    },
    body: {
      en: 'Focused on safe, parent-friendly guidance for seasonal illnesses, growth milestones, and immunization schedules.',
      hi: 'बच्चों की मौसमी बीमारी, वजन व विकास जाँच और समय पर टीकाकरण पर भरोसेमंद सलाह।',
    },
    services: {
      en: [
        'Newborn & child fever care',
        'Vaccination / immunization guidance',
        'Growth & nutrition monitoring',
        'Seasonal cold & infection relief',
      ],
      hi: [
        'नवजात व बच्चों के बुखार का इलाज',
        'टीकाकरण (Vaccination) सलाह',
        'बच्चों के विकास व पोषण की जाँच',
        'सर्दी-खांसी व संक्रमण इलाज',
      ],
    },
  },
];

export function DepartmentsSection() {
  const { lang, localizedPath } = useLanguage();
  const [selectedId, setSelectedId] = useState(SIDEBAR_DEPTS[0].id);

  const flagshipUnits =
    lang === 'hi'
      ? [
          {
            icon: Bone,
            title: 'फ्रैक्चर व कंप्यूटर प्लास्टर',
            desc: 'डिजिटल X-Ray जाँच, POP/फाइबर प्लास्टर और स्टील प्लेट/रॉड लगाने व निकालने की सुविधा।',
            tags: ['POP प्लास्टर', 'स्टील इम्प्लांट', 'आपातकालीन इलाज'],
            slug: 'fracture-trauma',
          },
          {
            icon: Layers,
            title: 'रीढ़ (Spine), स्लिप डिस्क व साइटिका',
            desc: 'कमर दर्द, गर्दन दर्द (Cervical), स्लिप डिस्क, साइटिका और नस दबने का विशेषज्ञ इलाज।',
            tags: ['स्लिप डिस्क', 'साइटिका राहत', 'गर्दन दर्द'],
            slug: 'spine-slip-disc',
          },
          {
            icon: Activity,
            title: 'जोड़ व गठिया (Arthritis) यूनिट',
            desc: 'घुटने, कूल्हे व कंधे के दर्द, गठिया, फ्रोजन शोल्डर और जोड़ जकड़न का पूरा इलाज।',
            tags: ['घुटने का दर्द', 'गठिया इलाज', 'कंधा व कूल्हा'],
            slug: 'joint-arthritis',
          },
          {
            icon: ShieldPlus,
            title: 'ट्रॉमा, Minor OT व फिजियोथेरेपी',
            desc: 'चोट, घाव व टाँके, प्लास्टर के बाद जकड़न सुधार, लकवा रिकवरी और दर्द निवारण थेरेपी।',
            tags: ['Minor OT', 'फिजियोथेरेपी', 'लकवा रिकवरी'],
            slug: 'physiotherapy',
          },
        ]
      : [
          {
            icon: Bone,
            title: 'Complex Fracture & Trauma Care',
            desc: 'Digital X-Ray evaluation, computer-guided POP/fibre casting, and steel plate/rod fixation & removal.',
            tags: ['POP Casting', 'Plate & Nail Fixation', 'Emergency Care'],
            slug: 'fracture-trauma',
          },
          {
            icon: Layers,
            title: 'Spine, Slip Disc & Sciatica Clinic',
            desc: 'Targeted management for lumbar slip disc, sciatica, cervical spondylosis, and nerve compression.',
            tags: ['Slip Disc', 'Sciatica Relief', 'Cervical Pain'],
            slug: 'spine-slip-disc',
          },
          {
            icon: Activity,
            title: 'Joint Care & Arthritis Unit',
            desc: 'Comprehensive arthritis management, joint preservation therapy, frozen shoulder, and knee/hip pain.',
            tags: ['Arthritis Care', 'Knee & Hip Pain', 'Frozen Shoulder'],
            slug: 'joint-arthritis',
          },
          {
            icon: ShieldPlus,
            title: 'Minor OT & Spine Rehabilitation',
            desc: 'Sterile suturing & dressing, post-fracture stiffness recovery, paralysis rehab, and pain relief therapy.',
            tags: ['Minor OT', 'Physiotherapy', 'Mobility Rehab'],
            slug: 'physiotherapy',
          },
        ];

  const activeDept =
    SIDEBAR_DEPTS.find((d) => d.id === selectedId) || SIDEBAR_DEPTS[0];
  const ActiveIcon = activeDept.icon;

  return (
    <>
      {/* FLAGSHIP INSTITUTE OF ORTHOPAEDICS, SPINE & TRAUMA (Matching PDF Page 1) */}
      <section id="ortho-spine" className="border-b border-[#E5E9F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
                <span className="h-0.5 w-6 bg-[#0B7A4B]" />
                <span>{lang === 'hi' ? 'प्रमुख उत्कृष्टता केंद्र' : 'Flagship Centre of Excellence'}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
                {lang === 'hi'
                  ? 'हड्डी, रीढ़ (Spine) एवं ट्रॉमा संस्थान'
                  : 'Institute of Orthopaedics, Spine & Trauma Care'}
              </h2>
              <p className="mt-2 text-sm text-[#4A5568]">
                {lang === 'hi'
                  ? 'इन-हाउस डिजिटल X-Ray, प्लास्टर/Minor OT और फिजियोथेरेपी के साथ हड्डी, रीढ़ व जोड़ का पूरा इलाज।'
                  : 'Orthopaedics, Spine, and Trauma Care form our core clinical foundation — backed by in-house Digital X-Ray, Minor OT, and rehabilitation.'}
              </p>
            </div>

            <Link
              to={`${localizedPath('/book-appointment')}?dept=orthopedics-spine`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0B7A4B] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#08633D]"
            >
              <span>{lang === 'hi' ? 'हड्डी व रीढ़ OPD बुक करें' : 'Book Ortho & Spine Visit'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {flagshipUnits.map((unit) => {
              const Icon = unit.icon;
              return (
                <Link
                  key={unit.title}
                  to={localizedPath(`/departments/${unit.slug}`)}
                  className="pdf-card group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0A224E] transition group-hover:bg-[#E9F6EF] group-hover:text-[#0B7A4B]">
                      <Icon className="h-5 w-5" />
                    </span>

                    <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0A224E]">
                      {unit.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A5568]">
                      {unit.desc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {unit.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[#E5E9F0] bg-[#F6F8FB] px-2 py-0.5 text-[10px] font-semibold text-[#4A5568]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A224E] group-hover:text-[#0B7A4B]">
                    <span>{lang === 'hi' ? 'विभाग पेज देखें' : 'Explore Clinical Unit'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MULTI-SPECIALITY INTERACTIVE SIDEBAR + DR LAL PATHLABS BANNER (Matching PDF Page 2) */}
      <section id="departments" className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
                <span className="h-0.5 w-6 bg-[#0B7A4B]" />
                <span>{lang === 'hi' ? 'सभी विभाग व विशेषज्ञता' : 'Specialities & Clinical Departments'}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
                {lang === 'hi'
                  ? 'एक ही छत के नीचे संपूर्ण मल्टी-स्पेशियलिटी देखभाल'
                  : 'Comprehensive Multi-Speciality Care Under One Roof'}
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#64748B]">
              {lang === 'hi'
                ? 'प्रमुख इलाज और OPD जानकारी देखने के लिए किसी भी विभाग को चुनें।'
                : 'Select a clinical department to inspect key procedures, symptoms, and OPD options.'}
            </p>
          </div>

          {/* Interactive Sidebar Tabs + Detail Panel */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)]">
            <div className="grid lg:grid-cols-12">
              {/* Left Sidebar */}
              <div className="border-b border-[#E5E9F0] bg-white lg:col-span-4 lg:border-r lg:border-b-0">
                <div className="border-b border-[#E5E9F0] px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {lang === 'hi'
                    ? `अस्पताल विभाग (${SIDEBAR_DEPTS.length})`
                    : `Clinical Departments (${SIDEBAR_DEPTS.length})`}
                </div>
                <div className="divide-y divide-[#F1F5F9]">
                  {SIDEBAR_DEPTS.map((dept) => {
                    const Icon = dept.icon;
                    const active = dept.id === activeDept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => setSelectedId(dept.id)}
                        className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-xs font-bold transition sm:text-[13px] ${
                          active
                            ? 'bg-[#0A224E] text-white'
                            : 'text-[#0A224E] hover:bg-[#F6F8FB]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-emerald-300' : 'text-[#0B7A4B]'
                            }`}
                          />
                          <span className="truncate">{dept.tabLabel[lang]}</span>
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-white' : 'text-[#94A3B8]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Detail Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-8">
                <div>
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0A224E]">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-[#0A224E] sm:text-2xl">
                        {activeDept.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#64748B] sm:text-sm">
                        {activeDept.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#4A5568]">
                    {activeDept.body[lang]}
                  </p>

                  <div className="mt-6">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      {lang === 'hi' ? 'प्रमुख सेवाएँ एवं इलाज' : 'Key Services & Treatments'}
                    </div>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {activeDept.services[lang].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 rounded-lg border border-[#E5E9F0] bg-[#F6F8FB] px-3.5 py-2.5 text-xs font-semibold text-[#0A224E]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#0B7A4B]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to={localizedPath(`/departments/${activeDept.slug}`)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A224E] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#07193A]"
                  >
                    <span>
                      {lang === 'hi' ? 'पूरा विभाग पेज देखें' : 'View Full Department Page'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`${localizedPath('/book-appointment')}?dept=${activeDept.bookDept}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0B7A4B]/40 bg-white px-5 py-2.5 text-xs font-bold text-[#0B7A4B] transition hover:bg-[#E9F6EF]"
                  >
                    {lang === 'hi' ? 'इस विभाग में समय बुक करें' : 'Book Appointment in Department'}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Authorised Dr Lal PathLabs On-Campus Banner (Matching PDF Page 2) */}
          <div
            id="facilities"
            className="mt-10 overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)]"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'hi'
                      ? 'अधिकृत डायग्नोस्टिक कलेक्शन सेंटर'
                      : 'Authorised Diagnostic Collection Centre'}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E]">
                  {lang === 'hi'
                    ? 'अस्पताल परिसर में ही Dr Lal PathLabs खून व पैथोलॉजी जाँच'
                    : 'Dr Lal PathLabs Blood & Pathology Testing On-Campus'}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                  {lang === 'hi'
                    ? 'इन-हाउस डिजिटल X-Ray, अल्ट्रासाउंड (USG) और ECG के साथ-साथ Dr Lal PathLabs द्वारा रक्त, पेशाब, थायराइड, शुगर, किडनी व लिवर प्रोफाइल जाँच। सुबह 7:30 बजे से खाली पेट सैंपल सुविधा।'
                    : 'In-house Digital X-Ray, Ultrasound (USG), and ECG complemented by authorised Dr Lal PathLabs pathology testing — covering blood, urine, thyroid, diabetes, liver, and kidney profiles across Manigachhi.'}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={localizedPath('/departments/diagnostics-lab')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A224E] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#07193A]"
                  >
                    <span>{lang === 'hi' ? 'जाँच विभाग देखें' : 'View Diagnostics Unit'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`${localizedPath('/book-appointment')}?dept=lal-pathlabs`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0B7A4B]/40 bg-white px-5 py-2.5 text-xs font-bold text-[#0B7A4B] transition hover:bg-[#E9F6EF]"
                  >
                    {lang === 'hi' ? 'ब्लड टेस्ट बुक करें' : 'Book Lab / Blood Test'}
                  </Link>
                </div>
              </div>

              <div className="bg-[#F6F8FB] lg:col-span-5">
                <img
                  src="/images/health-camp-1.jpg"
                  alt="Dr Lal PathLabs Health Checkup Camp at Healton Orthopedics Center"
                  className="h-full min-h-[240px] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
