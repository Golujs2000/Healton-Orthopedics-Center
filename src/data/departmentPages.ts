export interface DepartmentPageData {
  slug: string;
  bookingDeptId: string;
  icon: 'Bone' | 'ShieldPlus' | 'Layers' | 'Activity' | 'ScanLine' | 'Stethoscope' | 'HeartHandshake' | 'Baby' | 'FlaskConical';
  image: string;
  category: 'ortho' | 'family' | 'diagnostics';
  title: { en: string; hi: string };
  shortTitle: { en: string; hi: string };
  kicker: { en: string; hi: string };
  summary: { en: string; hi: string };
  overview: { en: string; hi: string };
  schedule: { en: string; hi: string };
  leadLabel: { en: string; hi: string };
  conditions: { en: string[]; hi: string[] };
  treatments: {
    en: { name: string; desc: string }[];
    hi: { name: string; desc: string }[];
  };
  seoTitle: { en: string; hi: string };
  seoDescription: { en: string; hi: string };
}

export const DEPARTMENT_PAGES: DepartmentPageData[] = [
  {
    slug: 'orthopaedics-spine',
    bookingDeptId: 'orthopedics-spine',
    icon: 'Bone',
    image: '/images/dr-pawan-kumar.jpg',
    category: 'ortho',
    title: {
      en: 'Orthopaedics, Bone & Joint Department',
      hi: 'हड्डी, जोड़ एवं ऑर्थोपेडिक विभाग',
    },
    shortTitle: { en: 'Orthopaedics (Bone & Joint)', hi: 'हड्डी व जोड़ रोग' },
    kicker: { en: 'Flagship Department', hi: 'प्रमुख विभाग' },
    summary: {
      en: 'Comprehensive diagnosis and treatment for bone pain, joint arthritis, fractures, ligament injuries, and spine disorders led by Dr. Pawan Kumar (MBBS, MS Orthopaedics).',
      hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) के नेतृत्व में हड्डी, जोड़ दर्द, गठिया, फ्रैक्चर और रीढ़ (Spine) की सभी समस्याओं का पूरा इलाज।',
    },
    overview: {
      en: 'Every patient visiting our Orthopaedic Department at Mithila Chowk, Manigachhi receives thorough clinical examination supported by same-day Digital X-Ray imaging. From everyday joint pain and age-related arthritis to acute injuries and post-operative follow-up, we focus on safe, ethical, and practical recovery.',
      hi: 'मिथिला चौक, मनीगाछी स्थित हमारे ऑर्थोपेडिक विभाग में हर मरीज की विस्तृत जाँच और उसी दिन डिजिटल X-Ray के बाद सही इलाज शुरू किया जाता है। चाहे साधारण जोड़ दर्द हो, गठिया या गंभीर चोट — हमारा लक्ष्य सुरक्षित और तेज़ रिकवरी है।',
    },
    schedule: { en: 'Daily: 9:00 AM – 8:00 PM', hi: 'प्रतिदिन: सुबह 9:00 – शाम 8:00 बजे' },
    leadLabel: { en: 'Dr. Pawan Kumar (MBBS, MS Ortho)', hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थो)' },
    conditions: {
      en: [
        'Knee, Hip & Shoulder Pain',
        'Osteoarthritis & Stiffness',
        'Bone Pain & Weakness',
        'Ligament & Sports Injuries',
        'Heel & Ankle Pain',
        'Fractures & Dislocations',
      ],
      hi: [
        'घुटने, कूल्हे व कंधे का दर्द',
        'गठिया व जोड़ की जकड़न',
        'हड्डियों में दर्द व कमजोरी',
        'लिगामेंट व खेल-कूद की चोट',
        'एड़ी व टखने का दर्द',
        'हड्डी टूटना (फ्रैक्चर) व खिसकना',
      ],
    },
    treatments: {
      en: [
        { name: 'Digital X-Ray Evaluation', desc: 'Instant on-campus fracture and joint alignment review before treatment.' },
        { name: 'Plaster & Immobilization', desc: 'Computer-guided POP and fibre casting for proper bone healing.' },
        { name: 'Arthritis & Pain Management', desc: 'Structured medication, joint care advice, and mobility rehabilitation.' },
        { name: 'Implant Fixation & Removal', desc: 'Minor OT care for steel plate/rod fixation follow-up and implant removal.' },
      ],
      hi: [
        { name: 'डिजिटल X-Ray जाँच', desc: 'इलाज से पहले तुरंत अस्पताल में ही हड्डी व जोड़ की साफ X-Ray समीक्षा।' },
        { name: 'प्लास्टर व सपोर्ट केयर', desc: 'कंप्यूटर देख कर सटीक POP/फाइबर प्लास्टर ताकि हड्डी सही जुड़े।' },
        { name: 'गठिया व दर्द प्रबंधन', desc: 'सही दवा, जोड़ की देखभाल और फिजियोथेरेपी द्वारा आराम।' },
        { name: 'स्टील इम्प्लांट लगाना व निकालना', desc: 'स्टील प्लेट/रॉड की जाँच, देखभाल व सुरक्षित रूप से निकालना।' },
      ],
    },
    seoTitle: {
      en: 'Orthopaedics, Bone & Joint Care | Healton Orthopedics Center Manigachhi',
      hi: 'हड्डी एवं जोड़ रोग विभाग | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Expert orthopaedic, bone, and joint treatment by Dr. Pawan Kumar (MS Ortho) at Mithila Chowk, Manigachhi, Darbhanga. Digital X-Ray, plaster, arthritis & fracture care.',
      hi: 'डॉ० पवन कुमार (MS ऑर्थो) द्वारा मनीगाछी, दरभंगा में हड्डी, जोड़ दर्द, गठिया, फ्रैक्चर और डिजिटल X-Ray की पूरी सुविधा।',
    },
  },
  {
    slug: 'fracture-trauma',
    bookingDeptId: 'trauma-plaster-ot',
    icon: 'ShieldPlus',
    image: '/images/clinic-exterior-wide.jpg',
    category: 'ortho',
    title: {
      en: 'Complex Fracture, Trauma & Minor OT',
      hi: 'फ्रैक्चर, ट्रॉमा केयर एवं Minor OT',
    },
    shortTitle: { en: 'Fracture & Trauma Care', hi: 'फ्रैक्चर व ट्रॉमा' },
    kicker: { en: 'Emergency & Surgery', hi: 'आपातकालीन व Minor OT' },
    summary: {
      en: 'Rapid stabilization for road accidents, falls, acute fractures, sterile wound suturing, computer-guided plastering, and steel implant care.',
      hi: 'सड़क दुर्घटना, गिरने से फ्रैक्चर, चोट, टाँके (Suturing), कंप्यूटर प्लास्टर और स्टील इम्प्लांट के लिए तुरंत इलाज।',
    },
    overview: {
      en: 'Time matters during any fracture or accident injury. Our Manigachhi facility provides immediate Digital X-Ray evaluation, bone alignment, sterile dressing, and minor OT procedures — reducing unnecessary travel delays to distant cities.',
      hi: 'फ्रैक्चर या दुर्घटना की चोट में समय पर सही इलाज बेहद जरूरी है। मनीगाछी में ही तुरंत X-Ray, हड्डी बैठाना, ड्रेसिंग, टाँके और Minor OT सुविधा उपलब्ध होने से मरीज को दूर भागने की परेशानी नहीं होती।',
    },
    schedule: { en: 'Daily + Emergency Support', hi: 'प्रतिदिन + आपातकालीन सहायता' },
    leadLabel: { en: 'Dr. Pawan Kumar (MS Ortho)', hi: 'डॉ० पवन कुमार (MS ऑर्थो)' },
    conditions: {
      en: [
        'Arm, Wrist & Hand Fractures',
        'Leg, Ankle & Foot Fractures',
        'Road Accident Injuries',
        'Joint Dislocations',
        'Deep Cuts & Wounds',
        'Old Fracture Follow-Up',
      ],
      hi: [
        'हाथ, कलाई व उंगली का फ्रैक्चर',
        'पैर, टखने व पंजे का फ्रैक्चर',
        'सड़क दुर्घटना की चोट',
        'हड्डी या जोड़ खिसकना',
        'गहरा घाव व कटने की चोट',
        'पुराने फ्रैक्चर की जाँच व इलाज',
      ],
    },
    treatments: {
      en: [
        { name: 'Computer-Guided Plastering', desc: 'X-Ray verified alignment and neat POP or lightweight fibre casts.' },
        { name: 'Steel Implant Fixation & Removal', desc: 'Follow-up care and safe minor OT removal of plates, rods, or pins.' },
        { name: 'Sterile Suturing & Dressing', desc: 'Clean minor surgical wound repair and infection-free dressing changes.' },
        { name: 'Post-Plaster Mobility Plan', desc: 'Coordinated physiotherapy after cast removal to prevent stiffness.' },
      ],
      hi: [
        { name: 'कंप्यूटर देख कर प्लास्टर', desc: 'X-Ray से सटीक मिलान कर मजबूत POP व हल्का फाइबर प्लास्टर।' },
        { name: 'स्टील लगाना व निकालना', desc: 'रॉड, प्लेट या पिन की देखभाल व सुरक्षित रूप से निकालने की सुविधा।' },
        { name: 'टाँके व ड्रेसिंग', desc: 'साफ और सुरक्षित Minor OT में टाँके लगाना और ड्रेसिंग बदलना।' },
        { name: 'प्लास्टर के बाद एक्सरसाइज', desc: 'प्लास्टर खुलने के बाद जकड़न दूर करने के लिए फिजियोथेरेपी।' },
      ],
    },
    seoTitle: {
      en: 'Fracture, Trauma & Minor OT | Healton Orthopedics Center Manigachhi',
      hi: 'फ्रैक्चर, ट्रॉमा केयर व Minor OT | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Emergency fracture care, computer-guided plastering, steel implant removal, suturing & Minor OT at Healton Orthopedics Center, Mithila Chowk, Manigachhi.',
      hi: 'मनीगाछी, दरभंगा में फ्रैक्चर इलाज, कंप्यूटर प्लास्टर, स्टील इम्प्लांट निकालना, टाँके व ड्रेसिंग की सुविधा।',
    },
  },
  {
    slug: 'spine-slip-disc',
    bookingDeptId: 'orthopedics-spine',
    icon: 'Layers',
    image: '/images/dr-pawan-kumar.jpg',
    category: 'ortho',
    title: {
      en: 'Spine, Slip Disc & Sciatica Clinic',
      hi: 'रीढ़ (Spine), स्लिप डिस्क एवं साइटिका क्लिनिक',
    },
    shortTitle: { en: 'Spine & Back Pain Care', hi: 'रीढ़ व कमर दर्द' },
    kicker: { en: 'Spine & Nerve Unit', hi: 'रीढ़ एवं नस विभाग' },
    summary: {
      en: 'Focused diagnosis and conservative treatment for lumbar slip disc, sciatica, cervical spondylosis, chronic back pain, and nerve compression.',
      hi: 'स्लिप डिस्क, साइटिका, गर्दन दर्द (Cervical), पुराना कमर दर्द और नस दबने की समस्या का सटीक व भरोसेमंद इलाज।',
    },
    overview: {
      en: 'Back and neck pain often disrupt work, sleep, and daily movement. Our Spine & Nerve clinic evaluates nerve symptoms, posture, and X-Ray findings to craft a practical combination of targeted medication, ergonomic guidance, and guided spine physiotherapy.',
      hi: 'कमर या गर्दन का दर्द रोज़मर्रा के काम और नींद को प्रभावित करता है। हमारे रीढ़ एवं नस क्लिनिक में नस की जाँच, एक्स-रे रिपोर्ट, सही दवा और फिजियोथेरेपी के साथ बिना अनावश्यक परेशानी के राहत देने पर ध्यान दिया जाता है।',
    },
    schedule: { en: 'Daily: 9:00 AM – 8:00 PM', hi: 'प्रतिदिन: सुबह 9:00 – शाम 8:00 बजे' },
    leadLabel: { en: 'Dr. Pawan Kumar (MBBS, MS Ortho)', hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थो)' },
    conditions: {
      en: [
        'Lumbar Slip Disc',
        'Sciatica (Leg Radiating Pain)',
        'Cervical Spondylosis',
        'Chronic Lower Back Pain',
        'Neck Stiffness & Numbness',
        'Nerve Compression',
      ],
      hi: [
        'स्लिप डिस्क (कमर की नस)',
        'साइटिका (पैर में दर्द/झनझनाहट)',
        'गर्दन दर्द (Cervical Spondylosis)',
        'पुराना कमर दर्द',
        'गर्दन में जकड़न व सुन्नपन',
        'नस दबने की समस्या',
      ],
    },
    treatments: {
      en: [
        { name: 'Spine & Nerve Evaluation', desc: 'Detailed clinical exam checking reflexes, strength, and pain pathway.' },
        { name: 'Digital Spine X-Ray', desc: 'Clear cervical and lumbar imaging reviewed directly by Dr. Pawan Kumar.' },
        { name: 'Targeted Pain Management', desc: 'Evidence-based anti-inflammatory and nerve-pain relief regimens.' },
        { name: 'Spine Rehab & Posture Guidance', desc: 'Guided back strengthening exercises to prevent recurring flare-ups.' },
      ],
      hi: [
        { name: 'रीढ़ व नस की जाँच', desc: 'दर्द, सुन्नपन और नस की ताकत की विस्तृत डॉक्टरी जाँच।' },
        { name: 'डिजिटल स्पाइन X-Ray', desc: 'गर्दन व कमर का साफ X-Ray जिसकी समीक्षा सीधे डॉक्टर करते हैं।' },
        { name: 'लक्षित दर्द निवारण दवा', desc: 'सूजन और नस के दर्द से आराम के लिए सुरक्षित उपचार।' },
        { name: 'एक्सरसाइज व पोस्चर सलाह', desc: 'दोबारा दर्द न हो इसके लिए रीढ़ मजबूत करने के उपाय।' },
      ],
    },
    seoTitle: {
      en: 'Spine, Slip Disc & Sciatica Treatment | Healton Orthopedics Center Manigachhi',
      hi: 'स्लिप डिस्क, साइटिका व रीढ़ इलाज | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Specialized spine, slip disc, sciatica, cervical spondylosis & nerve pain care by Dr. Pawan Kumar (MS Ortho) in Manigachhi, Darbhanga.',
      hi: 'मनीगाछी, दरभंगा में डॉ० पवन कुमार (MS ऑर्थो) द्वारा स्लिप डिस्क, साइटिका, कमर व गर्दन दर्द का इलाज।',
    },
  },
  {
    slug: 'joint-arthritis',
    bookingDeptId: 'orthopedics-spine',
    icon: 'Activity',
    image: '/images/clinic-interior-1.jpg',
    category: 'ortho',
    title: {
      en: 'Joint Care & Arthritis Unit',
      hi: 'जोड़ दर्द एवं गठिया (Arthritis) यूनिट',
    },
    shortTitle: { en: 'Joint & Arthritis Care', hi: 'जोड़ व गठिया' },
    kicker: { en: 'Bone & Joint Care', hi: 'हड्डी एवं जोड़ देखभाल' },
    summary: {
      en: 'Practical long-term care for knee osteoarthritis, hip & shoulder pain, frozen shoulder, morning stiffness, and age-related joint wear.',
      hi: 'घुटने का गठिया, कूल्हे व कंधे का दर्द, फ्रोजन शोल्डर, सुबह की जकड़न और उम्र से जुड़े जोड़ दर्द का इलाज।',
    },
    overview: {
      en: 'Joint pain does not always require surgery. Early diagnosis, proper blood panels (via Dr. Lal PathLabs), X-Ray evaluation, and structured joint physiotherapy help most patients walk comfortably and maintain independence.',
      hi: 'हर जोड़ दर्द में ऑपरेशन की जरूरत नहीं होती। समय पर जाँच, Dr. Lal PathLabs की ब्लड रिपोर्ट, X-Ray और नियमित फिजियोथेरेपी से ज्यादातर मरीज आराम से चल-फिर सकते हैं।',
    },
    schedule: { en: 'Daily: 9:00 AM – 8:00 PM', hi: 'प्रतिदिन: सुबह 9:00 – शाम 8:00 बजे' },
    leadLabel: { en: 'Dr. Pawan Kumar (MBBS, MS Ortho)', hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थो)' },
    conditions: {
      en: [
        'Knee Osteoarthritis',
        'Frozen Shoulder',
        'Hip & Pelvic Pain',
        'Rheumatoid Joint Pain',
        'Morning Joint Stiffness',
        'Swollen / Tender Joints',
      ],
      hi: [
        'घुटने का गठिया (Osteoarthritis)',
        'फ्रोजन शोल्डर (कंधा जाम)',
        'कूल्हे का दर्द',
        'जोड़ों में सूजन व गठिया',
        'सुबह उठते ही जकड़न',
        'सीढ़ी चढ़ने में दर्द',
      ],
    },
    treatments: {
      en: [
        { name: 'Joint X-Ray & Blood Work', desc: 'Checks cartilage wear, uric acid, Vitamin D, and inflammatory markers.' },
        { name: 'Medical Arthritis Therapy', desc: 'Balanced pain and swelling control tailored to age and BP/sugar status.' },
        { name: 'Shoulder & Knee Rehab', desc: 'Gentle physiotherapy sessions to restore smooth range of motion.' },
        { name: 'Long-Term Joint Counselling', desc: 'Weight, footwear, diet, and daily activity guidance to protect joints.' },
      ],
      hi: [
        { name: 'जोड़ X-Ray व ब्लड टेस्ट', desc: 'यूरिक एसिड, विटामिन-D और सूजन की सटीक जाँच।' },
        { name: 'सुरक्षित गठिया दवा इलाज', desc: 'उम्र, BP और शुगर को ध्यान में रखकर संतुलित उपचार।' },
        { name: 'घुटना व कंधा रिहैब थेरेपी', desc: 'जकड़न खोलने व चलने में आसानी के लिए फिजियोथेरेपी।' },
        { name: 'खान-पान व जीवनशैली सलाह', desc: 'जोड़ों को सुरक्षित रखने के लिए आसान दैनिक उपाय।' },
      ],
    },
    seoTitle: {
      en: 'Joint Pain & Arthritis Care | Healton Orthopedics Center Manigachhi',
      hi: 'जोड़ दर्द व गठिया इलाज | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Effective knee, hip, shoulder pain and arthritis treatment in Manigachhi, Darbhanga with Digital X-Ray, Dr. Lal PathLabs tests & physiotherapy.',
      hi: 'मनीगाछी, दरभंगा में घुटने, कूल्हे व कंधे के दर्द और गठिया का आधुनिक इलाज एवं फिजियोथेरेपी।',
    },
  },
  {
    slug: 'physiotherapy',
    bookingDeptId: 'physiotherapy',
    icon: 'Activity',
    image: '/images/clinic-interior-2.jpg',
    category: 'ortho',
    title: {
      en: 'Physiotherapy & Spine Rehabilitation',
      hi: 'फिजियोथेरेपी एवं रिहैबिलिटेशन सेंटर',
    },
    shortTitle: { en: 'Physiotherapy & Rehab', hi: 'फिजियोथेरेपी व रिहैब' },
    kicker: { en: 'Mobility & Recovery', hi: 'दर्द राहत व पुनर्वास' },
    summary: {
      en: 'Structured rehabilitation for post-plaster stiffness, frozen shoulder, slip disc & back pain, knee arthritis, and paralysis/stroke recovery.',
      hi: 'प्लास्टर के बाद जकड़न, फ्रोजन शोल्डर, कमर व गर्दन दर्द, गठिया और लकवा (Paralysis) के बाद रिकवरी के लिए फिजियोथेरेपी।',
    },
    overview: {
      en: 'Our physiotherapy unit works hand-in-hand with Dr. Pawan Kumar so every fracture, spine, and arthritis patient progresses smoothly from pain relief to full strength and independent walking.',
      hi: 'हमारी फिजियोथेरेपी यूनिट डॉ० पवन कुमार के साथ मिलकर काम करती है ताकि फ्रैक्चर, रीढ़ और गठिया के मरीज दर्द से राहत पाकर जल्दी पूरी तरह सक्रिय हो सकें।',
    },
    schedule: { en: 'Daily: 9:00 AM – 7:00 PM', hi: 'प्रतिदिन: सुबह 9:00 – शाम 7:00 बजे' },
    leadLabel: { en: 'Physiotherapy & Rehab Unit', hi: 'फिजियोथेरेपी यूनिट' },
    conditions: {
      en: [
        'Post-Fracture Stiffness',
        'Frozen Shoulder',
        'Back & Neck Pain',
        'Paralysis & Stroke Rehab',
        'Knee Arthritis Mobility',
        'Muscle Strain & Weakness',
      ],
      hi: [
        'प्लास्टर के बाद जकड़न',
        'फ्रोजन शोल्डर',
        'कमर व गर्दन दर्द',
        'लकवा व स्ट्रोक रिकवरी',
        'घुटने के दर्द व चलने में दिक्कत',
        'मांसपेशियों में खिंचाव व कमजोरी',
      ],
    },
    treatments: {
      en: [
        { name: 'Joint Mobilization Therapy', desc: 'Gentle guided stretching to unlock stiff elbows, wrists, knees, and shoulders.' },
        { name: 'Electrotherapy & Pain Relief', desc: 'Targeted heat and machine-assisted therapy to calm inflammation.' },
        { name: 'Spine Strengthening Exercises', desc: 'Core and back conditioning to support slip disc and sciatica recovery.' },
        { name: 'Paralysis Gait Training', desc: 'Patient, progressive balance and walking assistance for stroke recovery.' },
      ],
      hi: [
        { name: 'जोड़ मोबिलाइजेशन थेरेपी', desc: 'जाम कोहनी, कलाई, घुटने व कंधे को आराम से खोलने की कसरत।' },
        { name: 'मशीन व सिकाई से दर्द राहत', desc: 'सूजन और दर्द कम करने के लिए सुरक्षित थेरेपी।' },
        { name: 'रीढ़ मजबूत करने की एक्सरसाइज', desc: 'स्लिप डिस्क और साइटिका से राहत के लिए खास अभ्यास।' },
        { name: 'लकवा रिकवरी व चलने का अभ्यास', desc: 'स्ट्रोक के बाद संतुलन व दोबारा चलने में मदद।' },
      ],
    },
    seoTitle: {
      en: 'Physiotherapy & Spine Rehab | Healton Orthopedics Center Manigachhi',
      hi: 'फिजियोथेरेपी सेंटर | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Post-fracture mobility, frozen shoulder, back pain, and paralysis rehabilitation physiotherapy at Healton Orthopedics Center, Manigachhi, Darbhanga.',
      hi: 'मनीगाछी, दरभंगा में प्लास्टर के बाद जकड़न, कमर दर्द, फ्रोजन शोल्डर और लकवा रिकवरी फिजियोथेरेपी।',
    },
  },
  {
    slug: 'obs-gynae',
    bookingDeptId: 'obs-gynae',
    icon: 'HeartHandshake',
    image: '/images/health-camp-2.jpg',
    category: 'family',
    title: {
      en: 'Gynaecology & Obstetrics (Obs & Gynae)',
      hi: 'स्त्री एवं प्रसूति रोग विभाग (Obs & Gynae)',
    },
    shortTitle: { en: 'Obs & Gynae', hi: 'स्त्री एवं प्रसूति रोग' },
    kicker: { en: 'Women’s Health', hi: 'महिला स्वास्थ्य' },
    summary: {
      en: 'Private, respectful women’s healthcare including antenatal pregnancy checkups (ANC), PCOD & menstrual care, and postnatal guidance.',
      hi: 'गर्भावस्था की जाँच (ANC), माहवारी व PCOD इलाज और प्रसूति के बाद सुरक्षित महिला स्वास्थ्य परामर्श।',
    },
    overview: {
      en: 'Supported by on-site Ultrasound (USG) and Dr. Lal PathLabs antenatal blood testing, our Obs & Gynae OPD helps women and expectant mothers in Manigachhi access reliable care close to home.',
      hi: 'अस्पताल में ही अल्ट्रासाउंड (USG) और Dr. Lal PathLabs गर्भावस्था खून जाँच सुविधा होने से महिलाओं और गर्भवती माताओं को घर के पास ही भरोसेमंद देखभाल मिलती है।',
    },
    schedule: { en: 'Scheduled Specialist OPD', hi: 'नियमित विशेषज्ञ OPD' },
    leadLabel: { en: 'Obs & Gynae Specialist OPD', hi: 'स्त्री एवं प्रसूति रोग विशेषज्ञ OPD' },
    conditions: {
      en: [
        'Pregnancy Checkup (ANC)',
        'Irregular Periods / Pain',
        'PCOD / Hormonal Balance',
        'Anaemia & Weakness',
        'Postnatal Care',
        'General Women’s Wellness',
      ],
      hi: [
        'गर्भावस्था जाँच (ANC)',
        'अनियमित माहवारी व दर्द',
        'PCOD व हार्मोन असंतुलन',
        'खून की कमी व कमजोरी',
        'प्रसूति के बाद देखभाल',
        'सामान्य महिला स्वास्थ्य सलाह',
      ],
    },
    treatments: {
      en: [
        { name: 'Antenatal Monitoring (ANC)', desc: 'Regular blood pressure, weight, nutrition, and trimester guidance.' },
        { name: 'PCOD & Menstrual Care', desc: 'Medical and lifestyle plans for comfortable, regular cycles.' },
        { name: 'Ultrasound (USG) Support', desc: 'On-campus imaging review during routine visits.' },
        { name: 'Dr. Lal PathLabs ANC Panels', desc: 'Haemoglobin, thyroid, sugar, and urine testing in the same building.' },
      ],
      hi: [
        { name: 'गर्भावस्था निगरानी (ANC)', desc: 'नियमित BP, वजन, पोषण और सुरक्षित मातृत्व सलाह।' },
        { name: 'PCOD व माहवारी इलाज', desc: 'माहवारी की परेशानी व हार्मोन समस्या का संतुलित उपचार।' },
        { name: 'अल्ट्रासाउंड (USG) सुविधा', desc: 'अस्पताल परिसर में ही जाँच और रिपोर्ट समीक्षा।' },
        { name: 'Dr. Lal PathLabs ANC जाँच', desc: 'हीमोग्लोबिन, थायराइड, शुगर व पेशाब जाँच एक ही जगह।' },
      ],
    },
    seoTitle: {
      en: 'Obs & Gynae (Women’s Health) | Healton Orthopedics Center Manigachhi',
      hi: 'स्त्री एवं प्रसूति रोग विभाग | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Antenatal pregnancy checkups (ANC), PCOD, menstrual care, ultrasound & lab panels at Healton Orthopedics Center, Manigachhi, Darbhanga.',
      hi: 'मनीगाछी, दरभंगा में गर्भावस्था जाँच (ANC), PCOD, माहवारी समस्या और अल्ट्रासाउंड सुविधा।',
    },
  },
  {
    slug: 'pediatrics',
    bookingDeptId: 'pediatrics',
    icon: 'Baby',
    image: '/images/health-camp-2.jpg',
    category: 'family',
    title: {
      en: 'Child Care & Paediatrics',
      hi: 'बाल एवं शिशु रोग विभाग (Paediatrics)',
    },
    shortTitle: { en: 'Paediatrics (Child Care)', hi: 'बाल एवं शिशु रोग' },
    kicker: { en: 'Child & Newborn Care', hi: 'शिशु एवं बाल स्वास्थ्य' },
    summary: {
      en: 'Gentle medical care for newborns, infants, and children covering fever, seasonal infections, nutrition tracking, and vaccination advice.',
      hi: 'नवजात शिशु और बच्चों के बुखार, सर्दी-खांसी, विकास व पोषण जाँच और टीकाकरण (Vaccination) की भरोसेमंद सलाह।',
    },
    overview: {
      en: 'Children need calm, attentive evaluation and clear guidance for parents. Our Paediatric OPD manages common childhood illnesses alongside preventive immunization and healthy growth tracking.',
      hi: 'बच्चों के इलाज में सावधानी और माता-पिता को साफ जानकारी जरूरी है। हमारे बाल रोग OPD में बच्चों की मौसमी बीमारी के साथ वजन, विकास और टीकाकरण की सही सलाह दी जाती है।',
    },
    schedule: { en: 'Daily / Scheduled OPD', hi: 'नियमित OPD' },
    leadLabel: { en: 'Paediatrics Specialist OPD', hi: 'बाल रोग विशेषज्ञ OPD' },
    conditions: {
      en: [
        'Child Fever & Viral Illness',
        'Cough, Cold & Chest Congestion',
        'Stomach Infection & Dehydration',
        'Growth & Weight Concerns',
        'Vaccination Guidance',
        'Skin & Seasonal Allergies',
      ],
      hi: [
        'बच्चों में बुखार व वायरल',
        'सर्दी, खांसी व सीने में जकड़न',
        'दस्त, उल्टी व पेट संक्रमण',
        'वजन व शारीरिक विकास जाँच',
        'टीकाकरण (Vaccination) सलाह',
        'एलर्जी व मौसमी परेशानी',
      ],
    },
    treatments: {
      en: [
        { name: 'Infant & Child Consultation', desc: 'Careful, weight-based medication plans safe for young children.' },
        { name: 'Immunization Counselling', desc: 'Clear schedules for routine and optional childhood vaccinations.' },
        { name: 'Growth & Nutrition Review', desc: 'Tracking height, weight, and healthy feeding milestones.' },
        { name: 'Paediatric Lab Support', desc: 'Reliable blood and urine tests via Dr. Lal PathLabs.' },
      ],
      hi: [
        { name: 'शिशु व बाल परामर्श', desc: 'उम्र और वजन के अनुसार सुरक्षित व सही दवा सलाह।' },
        { name: 'टीकाकरण मार्गदर्शन', desc: 'बच्चों के सभी जरूरी टीकों की सही समय-सारणी।' },
        { name: 'विकास व पोषण जाँच', desc: 'ऊंचाई, वजन और सही खान-पान की नियमित निगरानी।' },
        { name: 'बच्चों की पैथोलॉजी जाँच', desc: 'Dr. Lal PathLabs द्वारा भरोसेमंद खून व पेशाब जाँच।' },
      ],
    },
    seoTitle: {
      en: 'Paediatrics & Child Care | Healton Orthopedics Center Manigachhi',
      hi: 'बाल एवं शिशु रोग विभाग | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Newborn & child fever care, vaccination guidance, growth tracking, and lab support at Healton Orthopedics Center, Manigachhi, Darbhanga.',
      hi: 'मनीगाछी, दरभंगा में नवजात व बच्चों के बुखार, टीकाकरण और विकास जाँच की सुविधा।',
    },
  },
  {
    slug: 'general-medicine',
    bookingDeptId: 'general-medicine',
    icon: 'Stethoscope',
    image: '/images/clinic-interior-1.jpg',
    category: 'family',
    title: {
      en: 'General Medicine & Day-Care OPD',
      hi: 'जेनरल मेडिसिन एवं Day-Care विभाग',
    },
    shortTitle: { en: 'General Medicine OPD', hi: 'जेनरल मेडिसिन' },
    kicker: { en: 'Internal Medicine', hi: 'सामान्य चिकित्सा' },
    summary: {
      en: 'Daily physician consultation for fever, typhoid, Blood Pressure (BP), Diabetes (Sugar), thyroid, gastric issues, and IV day-care.',
      hi: 'बुखार, टाइफाइड, BP, शुगर (Diabetes), थायराइड, गैस और सामान्य बीमारी का इलाज, Day-Care स्लाइन व फार्मेसी।',
    },
    overview: {
      en: 'Our General Medicine unit serves as the first point of trusted medical care for adults and seniors across Manigachhi — combining accurate ECG/lab diagnosis with day-care observation and an in-house pharmacy.',
      hi: 'मनीगाछी में बड़ों और बुजुर्गों के लिए बुखार, BP, शुगर और थायराइड जैसी रोज़मर्रा की बीमारियों के इलाज हेतु ECG, ब्लड टेस्ट, Day-Care और दवा की पूरी सुविधा।',
    },
    schedule: { en: 'Daily: 9:00 AM – 8:00 PM', hi: 'प्रतिदिन: सुबह 9:00 – शाम 8:00 बजे' },
    leadLabel: { en: 'General Physician OPD', hi: 'मेडिसिन विशेषज्ञ OPD' },
    conditions: {
      en: [
        'Viral Fever, Typhoid & Malaria',
        'High Blood Pressure (BP)',
        'Diabetes / Blood Sugar',
        'Thyroid Disorders',
        'Gastric, Acidity & Weakness',
        'Seasonal Cough & Breathing',
      ],
      hi: [
        'बुखार, टाइफाइड व मलेरिया',
        'हाई ब्लड प्रेशर (BP)',
        'शुगर (Diabetes)',
        'थायराइड समस्या',
        'गैस, एसिडिटी व कमजोरी',
        'खांसी व सांस की परेशानी',
      ],
    },
    treatments: {
      en: [
        { name: 'BP & Sugar Management', desc: 'Regular monitoring and balanced long-term medication plans.' },
        { name: 'ECG & Blood Screening', desc: 'Fast heart ECG checkups and Dr. Lal PathLabs blood profiles.' },
        { name: 'Day-Care IV Observation', desc: 'Comfortable daytime hydration and drip support when needed.' },
        { name: 'In-House Pharmacy', desc: 'Genuine prescribed medicines readily available inside the centre.' },
      ],
      hi: [
        { name: 'BP व शुगर नियंत्रण', desc: 'नियमित जाँच और सुरक्षित दैनिक दवा प्रबंधन।' },
        { name: 'ECG व ब्लड जाँच', desc: 'तुरंत दिल की ECG और Dr. Lal PathLabs रिपोर्ट।' },
        { name: 'Day-Care स्लाइन सुविधा', desc: 'जरूरत पड़ने पर दिन में आरामदायक ड्रिप व देखभाल।' },
        { name: 'इन-हाउस फार्मेसी', desc: 'अस्पताल के अंदर ही असली दवाओं की उपलब्धता।' },
      ],
    },
    seoTitle: {
      en: 'General Medicine & Day-Care | Healton Orthopedics Center Manigachhi',
      hi: 'जेनरल मेडिसिन एवं Day-Care | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    },
    seoDescription: {
      en: 'Fever, BP, diabetes, thyroid, ECG, day-care IV drip, and in-house pharmacy at Healton Orthopedics Center, Mithila Chowk, Manigachhi.',
      hi: 'मनीगाछी, दरभंगा में बुखार, BP, शुगर, थायराइड, ECG, Day-Care स्लाइन और फार्मेसी सुविधा।',
    },
  },
  {
    slug: 'diagnostics-lab',
    bookingDeptId: 'lal-pathlabs',
    icon: 'FlaskConical',
    image: '/images/health-camp-1.jpg',
    category: 'diagnostics',
    title: {
      en: 'Digital X-Ray, ECG, USG & Dr Lal PathLabs',
      hi: 'डिजिटल X-Ray, ECG, अल्ट्रासाउंड एवं Dr Lal PathLabs',
    },
    shortTitle: { en: 'Diagnostics & PathLabs', hi: 'जाँच व Dr Lal PathLabs' },
    kicker: { en: 'Authorised Diagnostic Wing', hi: 'अधिकृत जाँच केंद्र' },
    summary: {
      en: 'On-campus Digital X-Ray, ECG, Ultrasound (USG), and Authorised Dr. Lal PathLabs blood & pathology testing with morning fasting collection from 7:30 AM.',
      hi: 'अस्पताल में ही Digital X-Ray, ECG, अल्ट्रासाउंड (USG) और सुबह 7:30 बजे से Dr. Lal PathLabs खून व पैथोलॉजी जाँच।',
    },
    overview: {
      en: 'Accurate diagnosis leads to faster recovery. Rather than sending patients to separate centres, Healton Orthopedics Center offers high-clarity imaging alongside authorised Dr. Lal PathLabs sample collection — with direct doctor report review.',
      hi: 'सही जाँच ही सही इलाज की शुरुआत है। बाहर भटकने के बजाय एक ही परिसर में साफ डिजिटल X-Ray, ECG, USG और Dr. Lal PathLabs की भरोसेमंद रिपोर्ट उपलब्ध है।',
    },
    schedule: { en: 'Lab: 7:30 AM – 7:00 PM • Imaging: 8 AM – 8 PM', hi: 'लैब: सुबह 7:30 – शाम 7 • X-Ray: 8 – 8' },
    leadLabel: { en: 'Authorised Dr. Lal PathLabs Centre', hi: 'अधिकृत Dr. Lal PathLabs केंद्र' },
    conditions: {
      en: [
        'Digital Fracture & Spine X-Ray',
        'ECG Heart Checkup',
        'Ultrasound (USG)',
        'Diabetes & HbA1c Panels',
        'Thyroid, Liver & Kidney Tests',
        'Full-Body Health Packages',
      ],
      hi: [
        'फ्रैक्चर व रीढ़ का डिजिटल X-Ray',
        'ECG (दिल की जाँच)',
        'अल्ट्रासाउंड (USG)',
        'शुगर व HbA1c जाँच',
        'थायराइड, लिवर व किडनी प्रोफाइल',
        'फुल-बॉडी हेल्थ चेकअप पैकेज',
      ],
    },
    treatments: {
      en: [
        { name: 'Morning Fasting Collection', desc: 'Open daily from 7:30 AM for accurate fasting sugar and lipid panels.' },
        { name: 'Trusted Dr. Lal PathLabs Reports', desc: 'NABL-grade digital and printed reports delivered reliably.' },
        { name: 'Same-Day Digital X-Ray', desc: 'High-clarity imaging immediately reviewed by Dr. Pawan Kumar.' },
        { name: 'Preventive Family Packages', desc: 'Affordable blood profiles for seniors, women, and diabetes tracking.' },
      ],
      hi: [
        { name: 'सुबह 7:30 से खाली पेट सैंपल', desc: 'शुगर व लिपिड प्रोफाइल के लिए सुबह से सैंपल कलेक्शन।' },
        { name: 'भरोसेमंद Dr. Lal PathLabs रिपोर्ट', desc: 'सटीक डिजिटल व प्रिंटेड रिपोर्ट समय पर।' },
        { name: 'उसी दिन डिजिटल X-Ray', desc: 'तुरंत डॉक्टर द्वारा X-Ray रिपोर्ट की समीक्षा।' },
        { name: 'फुल-बॉडी फैमिली पैकेज', desc: 'बुजुर्गों, महिलाओं व शुगर जाँच के किफायती पैकेज।' },
      ],
    },
    seoTitle: {
      en: 'Digital X-Ray, ECG, USG & Dr Lal PathLabs | Healton Orthopedics Center Manigachhi',
      hi: 'डिजिटल X-Ray, ECG, USG व Dr Lal PathLabs | मनीगाछी, दरभंगा',
    },
    seoDescription: {
      en: 'Authorised Dr. Lal PathLabs collection centre, Digital X-Ray, ECG, and Ultrasound (USG) at Healton Orthopedics Center, Mithila Chowk, Manigachhi.',
      hi: 'मनीगाछी, दरभंगा में अधिकृत Dr. Lal PathLabs ब्लड टेस्ट, डिजिटल X-Ray, ECG और अल्ट्रासाउंड की सुविधा।',
    },
  },
];

export function getDepartmentBySlug(slug?: string): DepartmentPageData | undefined {
  if (!slug) return undefined;
  return DEPARTMENT_PAGES.find((d) => d.slug === slug);
}
