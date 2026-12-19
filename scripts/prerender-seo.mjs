import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf-8');
const SITE_URL = 'https://healton-orthopedics-center.web.app';

const routes = [
  {
    outFile: 'index.html',
    lang: 'en-IN',
    enPath: '/',
    hiPath: '/hi',
    title:
      'Healton Orthopedics Center | Orthopaedics, Spine, Trauma & Multi-Speciality Hospital — Manigachhi, Darbhanga',
    description:
      'Healton Orthopedics Center (Dr. Pawan Kumar, MBBS, MS Orthopaedics) at Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Orthopaedics, Spine & Disc Care, Fracture/Trauma, Physiotherapy, Obs & Gynae, Paediatrics, General Medicine, Digital X-Ray, ECG, USG & Authorised Dr. Lal PathLabs.',
    isHindi: false,
  },
  {
    outFile: 'hi/index.html',
    lang: 'hi-IN',
    enPath: '/',
    hiPath: '/hi',
    title:
      'हिल्टन ऑर्थोपेडिक्स सेंटर | हड्डी, रीढ़ (Spine), फ्रैक्चर एवं मल्टी-स्पेशियलिटी हॉस्पिटल — मनीगाछी, दरभंगा',
    description:
      'हिल्टन ऑर्थोपेडिक्स सेंटर (डॉ० पवन कुमार, MBBS, MS ऑर्थोपेडिक्स) — मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा, बिहार 847422। हड्डी, जोड़, रीढ़ (Spine), फ्रैक्चर, फिजियोथेरेपी, स्त्री व प्रसूति रोग, बाल रोग, मेडिसिन, डिजिटल X-Ray व Dr. Lal PathLabs सुविधा।',
    isHindi: true,
  },
  {
    outFile: 'about/index.html',
    lang: 'en-IN',
    enPath: '/about',
    hiPath: '/hi/about',
    title:
      'About Us | Healton Orthopedics Center & Dr. Pawan Kumar — Manigachhi, Darbhanga',
    description:
      'Learn about Healton Orthopedics Center led by Dr. Pawan Kumar (MBBS, MS Orthopaedics) at Mithila Chowk, Manigachhi, Darbhanga, Bihar.',
    isHindi: false,
  },
  {
    outFile: 'hi/about/index.html',
    lang: 'hi-IN',
    enPath: '/about',
    hiPath: '/hi/about',
    title:
      'अस्पताल परिचय | हिल्टन ऑर्थोपेडिक्स सेंटर एवं डॉ० पवन कुमार — मनीगाछी, दरभंगा',
    description:
      'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) के नेतृत्व में हिल्टन ऑर्थोपेडिक्स सेंटर एवं मल्टी-स्पेशियलिटी हॉस्पिटल, मनीगाछी, दरभंगा के बारे में जानें।',
    isHindi: true,
  },
  {
    outFile: 'contact/index.html',
    lang: 'en-IN',
    enPath: '/contact',
    hiPath: '/hi/contact',
    title:
      'Contact & Directions | Healton Orthopedics Center — Mithila Chowk, Manigachhi',
    description:
      'Address: Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Call +91 9325801907 / 9661772013 or email healtonhealthcare@gmail.com.',
    isHindi: false,
  },
  {
    outFile: 'hi/contact/index.html',
    lang: 'hi-IN',
    enPath: '/contact',
    hiPath: '/hi/contact',
    title:
      'संपर्क एवं पता | हिल्टन ऑर्थोपेडिक्स सेंटर — मिथिला चौक, मनीगाछी',
    description:
      'पता: मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा, बिहार 847422। फोन: 9325801907 / 9661772013, ईमेल: healtonhealthcare@gmail.com।',
    isHindi: true,
  },
  {
    outFile: 'book-appointment/index.html',
    lang: 'en-IN',
    enPath: '/book-appointment',
    hiPath: '/hi/book-appointment',
    title:
      'Book OPD Appointment | Healton Orthopedics Center — Manigachhi, Darbhanga',
    description:
      'Book an instant OPD or diagnostic appointment via WhatsApp at Healton Orthopedics Center, Mithila Chowk, Manigachhi, Darbhanga, Bihar 847422.',
    isHindi: false,
  },
  {
    outFile: 'hi/book-appointment/index.html',
    lang: 'hi-IN',
    enPath: '/book-appointment',
    hiPath: '/hi/book-appointment',
    title:
      'OPD अपॉइंटमेंट बुक करें | हिल्टन ऑर्थोपेडिक्स सेंटर — मनीगाछी, दरभंगा',
    description:
      'हिल्टन ऑर्थोपेडिक्स सेंटर, मिथिला चौक, मनीगाछी (दरभंगा, बिहार 847422) में व्हाट्सएप द्वारा तुरंत OPD व जाँच समय बुक करें।',
    isHindi: true,
  },
  {
    outFile: 'my-appointments/index.html',
    lang: 'en-IN',
    enPath: '/my-appointments',
    hiPath: '/hi/my-appointments',
    title: 'My Appointments & Token Slips | Healton Orthopedics Center',
    description:
      'View and print your saved Healton Orthopedics Center appointment token slips.',
    isHindi: false,
  },
  {
    outFile: 'hi/my-appointments/index.html',
    lang: 'hi-IN',
    enPath: '/my-appointments',
    hiPath: '/hi/my-appointments',
    title: 'मेरी बुकिंग एवं टोकन पर्ची | हिल्टन ऑर्थोपेडिक्स सेंटर',
    description:
      'हिल्टन ऑर्थोपेडिक्स सेंटर में बुक की गई अपनी OPD टोकन पर्ची देखें और प्रिंट करें।',
    isHindi: true,
  },
  // Dedicated Navbar Pages
  {
    outFile: 'specialities/index.html',
    lang: 'en-IN',
    enPath: '/specialities',
    hiPath: '/hi/specialities',
    title: 'All Departments & Treatments | Healton Orthopedics Center Manigachhi',
    description: 'Explore dedicated pages for Orthopaedics, Spine, Fracture & Trauma, Physiotherapy, Obs & Gynae, Paediatrics, General Medicine, Digital X-Ray & Dr Lal PathLabs.',
    isHindi: false,
  },
  {
    outFile: 'hi/specialities/index.html',
    lang: 'hi-IN',
    enPath: '/specialities',
    hiPath: '/hi/specialities',
    title: 'सभी विभाग एवं उपचार | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी',
    description: 'हड्डी, रीढ़ (Spine), फ्रैक्चर, फिजियोथेरेपी, महिला रोग, बाल रोग, मेडिसिन, डिजिटल X-Ray व Dr Lal PathLabs के सभी विभाग देखें।',
    isHindi: true,
  },
  {
    outFile: 'doctors/index.html',
    lang: 'en-IN',
    enPath: '/doctors',
    hiPath: '/hi/doctors',
    title: 'Our Specialists & Dr. Pawan Kumar (MS Ortho) | Healton Orthopedics Center',
    description: 'Meet Dr. Pawan Kumar (MBBS, MS Orthopaedics) and our multi-speciality OPD team at Mithila Chowk, Manigachhi, Darbhanga.',
    isHindi: false,
  },
  {
    outFile: 'hi/doctors/index.html',
    lang: 'hi-IN',
    enPath: '/doctors',
    hiPath: '/hi/doctors',
    title: 'हमारे विशेषज्ञ डॉक्टर | डॉ० पवन कुमार (MS ऑर्थो) — मनीगाछी',
    description: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) एवं हमारे अन्य विशेषज्ञ OPD विभागों की जानकारी देखें।',
    isHindi: true,
  },
  {
    outFile: 'facilities/index.html',
    lang: 'en-IN',
    enPath: '/facilities',
    hiPath: '/hi/facilities',
    title: 'Facilities, Digital X-Ray & Dr Lal PathLabs | Healton Orthopedics Center',
    description: 'Digital X-Ray, ECG, Ultrasound (USG), Authorised Dr Lal PathLabs, Minor OT, Guided Plaster, Physiotherapy, Day-Care & Pharmacy in Manigachhi.',
    isHindi: false,
  },
  {
    outFile: 'hi/facilities/index.html',
    lang: 'hi-IN',
    enPath: '/facilities',
    hiPath: '/hi/facilities',
    title: 'अस्पताल सुविधाएँ, X-Ray व Dr Lal PathLabs | मनीगाछी',
    description: 'मनीगाछी में डिजिटल X-Ray, ECG, USG, अधिकृत Dr Lal PathLabs, Minor OT, फिजियोथेरेपी व फार्मेसी सुविधाएँ।',
    isHindi: true,
  },
];

// Dedicated Department & Treatment SEO Routes (EN + HI)
const departmentSlugs = [
  ['orthopaedics-spine', 'Orthopaedics, Bone & Joint Care', 'हड्डी एवं जोड़ रोग विभाग'],
  ['fracture-trauma', 'Fracture, Trauma & Minor OT', 'फ्रैक्चर, ट्रॉमा व Minor OT'],
  ['spine-slip-disc', 'Spine, Slip Disc & Sciatica Clinic', 'रीढ़, स्लिप डिस्क व साइटिका क्लिनिक'],
  ['joint-arthritis', 'Joint Care & Arthritis Unit', 'जोड़ दर्द एवं गठिया यूनिट'],
  ['physiotherapy', 'Physiotherapy & Spine Rehab', 'फिजियोथेरेपी एवं रिहैब सेंटर'],
  ['obs-gynae', 'Obs & Gynae (Women’s Health)', 'स्त्री एवं प्रसूति रोग विभाग'],
  ['pediatrics', 'Child Care & Paediatrics', 'बाल एवं शिशु रोग विभाग'],
  ['general-medicine', 'General Medicine & Day-Care OPD', 'जेनरल मेडिसिन एवं Day-Care'],
  ['diagnostics-lab', 'Digital X-Ray, ECG, USG & Dr Lal PathLabs', 'डिजिटल X-Ray, ECG, USG व Dr Lal PathLabs'],
];

for (const [slug, enName, hiName] of departmentSlugs) {
  routes.push({
    outFile: `departments/${slug}/index.html`,
    lang: 'en-IN',
    enPath: `/departments/${slug}`,
    hiPath: `/hi/departments/${slug}`,
    title: `${enName} | Healton Orthopedics Center Manigachhi, Darbhanga`,
    description: `${enName} at Healton Orthopedics Center, Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga. Book OPD consultation online.`,
    isHindi: false,
  });
  routes.push({
    outFile: `hi/departments/${slug}/index.html`,
    lang: 'hi-IN',
    enPath: `/departments/${slug}`,
    hiPath: `/hi/departments/${slug}`,
    title: `${hiName} | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी, दरभंगा`,
    description: `मिथिला चौक, मनीगाछी, दरभंगा स्थित हिल्टन ऑर्थोपेडिक्स सेंटर में ${hiName} की पूरी सुविधा। ऑनलाइन OPD बुक करें।`,
    isHindi: true,
  });
}

for (const r of routes) {
  const canonicalUrl = `${SITE_URL}${r.isHindi ? r.hiPath : r.enPath}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: r.isHindi
      ? 'हिल्टन ऑर्थोपेडिक्स सेंटर'
      : 'Healton Orthopedics Center',
    description: r.description,
    url: canonicalUrl,
    telephone: ['+91-9325801907', '+91-9661772013'],
    email: 'healtonhealthcare@gmail.com',
    sameAs: [
      'https://www.facebook.com/profile.php?id=61597988901064',
      'https://www.instagram.com/healtonhospital/',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: r.isHindi
        ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने'
        : 'Mithila Chowk, opposite Saraswati Vidya Mandir',
      addressLocality: 'Manigachhi',
      addressRegion: 'Bihar',
      postalCode: '847422',
      addressCountry: 'IN',
    },
    medicalSpecialty: [
      'Orthopedic',
      'Physiotherapy',
      'Obstetrics',
      'Gynecology',
      'Pediatric',
      'GeneralMedicine',
    ],
  };

  const seoTags = `
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="en-IN" href="${SITE_URL}${r.enPath}" />
    <link rel="alternate" hreflang="hi-IN" href="${SITE_URL}${r.hiPath}" />
    <link rel="alternate" hreflang="x-default" href="${SITE_URL}${r.enPath}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${r.title}" />
    <meta property="og:description" content="${r.description}" />
    <meta property="og:locale" content="${r.isHindi ? 'hi_IN' : 'en_IN'}" />
    <script id="healton-medical-clinic-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  `;

  let html = baseHtml
    .replace(/<html lang="[^"]*"/, `<html lang="${r.lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${r.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${r.description}" />`
    )
    .replace('</head>', `${seoTags}\n  </head>`);

  const targetPath = path.join(distDir, r.outFile);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, 'utf-8');
  console.log(`Pre-rendered SEO route: dist/${r.outFile} (${r.lang})`);
}
