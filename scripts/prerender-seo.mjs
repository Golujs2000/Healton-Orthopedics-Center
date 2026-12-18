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
      'Healton Orthopedics Center | Bone, Spine, Obs & Gynae, Pediatrics, Medicine & Urology — Manigachhi, Bihar',
    description:
      'Healton Orthopedics Center & Super Speciality Polyclinic (Dr. Pawan Kumar, MBBS, MS Ortho) at Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Bihar 847422. Orthopedics, Trauma, Obs & Gynae, Pediatrics, General Medicine, Urology, Physiotherapy, Digital X-Ray & Dr. Lal PathLabs.',
    isHindi: false,
  },
  {
    outFile: 'hi/index.html',
    lang: 'hi-IN',
    enPath: '/',
    hiPath: '/hi',
    title:
      'हिल्टन ऑर्थोपेडिक्स सेंटर | हड्डी, नस, स्त्री व प्रसूति, बाल रोग, मेडिसिन एवं यूरोलॉजी — मनीगाछी, बिहार',
    description:
      'हिल्टन ऑर्थोपेडिक्स सेंटर एवं सुपर स्पेशियलिटी पॉलीक्लिनिक (डॉ० पवन कुमार, MBBS, MS ऑर्थोपेडिक) — मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, बिहार 847422। हड्डी, नस, स्त्री व प्रसूति, बाल रोग, जेनरल मेडिसिन, यूरोलॉजी, फिजियोथेरेपी, एक्स-रे एवं डॉ लाल पैथलैब्स सुविधा।',
    isHindi: true,
  },
  {
    outFile: 'about/index.html',
    lang: 'en-IN',
    enPath: '/about',
    hiPath: '/hi/about',
    title: 'About Us | Healton Orthopedics Center & Dr. Pawan Kumar — Manigachhi, Bihar',
    description:
      'Learn about Healton Orthopedics Center & Super Speciality Polyclinic led by Dr. Pawan Kumar (MBBS, MS Ortho) at Mithila Chowk, Manigachhi, Bihar.',
    isHindi: false,
  },
  {
    outFile: 'hi/about/index.html',
    lang: 'hi-IN',
    enPath: '/about',
    hiPath: '/hi/about',
    title: 'हमारे बारे में | हिल्टन ऑर्थोपेडिक्स सेंटर एवं डॉ० पवन कुमार — मनीगाछी, बिहार',
    description:
      'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक) के नेतृत्व में हिल्टन ऑर्थोपेडिक्स सेंटर एवं सुपर स्पेशियलिटी पॉलीक्लिनिक, मनीगाछी, बिहार के बारे में जानें।',
    isHindi: true,
  },
  {
    outFile: 'contact/index.html',
    lang: 'en-IN',
    enPath: '/contact',
    hiPath: '/hi/contact',
    title: 'Contact & Directions | Healton Orthopedics Center — Mithila Chowk, Manigachhi',
    description:
      'Address: Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Bihar 847422. Call +91 9325801907 / 9661772013 or email healtonhealthcare@gmail.com.',
    isHindi: false,
  },
  {
    outFile: 'hi/contact/index.html',
    lang: 'hi-IN',
    enPath: '/contact',
    hiPath: '/hi/contact',
    title: 'संपर्क एवं पता | हिल्टन ऑर्थोपेडिक्स सेंटर — मिथिला चौक, मनीगाछी',
    description:
      'पता: मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, बिहार 847422। फोन: 9325801907 / 9661772013, ईमेल: healtonhealthcare@gmail.com।',
    isHindi: true,
  },
  {
    outFile: 'book-appointment/index.html',
    lang: 'en-IN',
    enPath: '/book-appointment',
    hiPath: '/hi/book-appointment',
    title: 'Book WhatsApp Appointment | Healton Orthopedics Center — Manigachhi',
    description:
      'Book an instant OPD or diagnostic appointment via WhatsApp at Healton Orthopedics Center, Mithila Chowk, Manigachhi, Bihar 847422.',
    isHindi: false,
  },
  {
    outFile: 'hi/book-appointment/index.html',
    lang: 'hi-IN',
    enPath: '/book-appointment',
    hiPath: '/hi/book-appointment',
    title: 'व्हाट्सएप परामर्श बुक करें | हिल्टन ऑर्थोपेडिक्स सेंटर — मनीगाछी',
    description:
      'हिल्टन ऑर्थोपेडिक्स सेंटर, मिथिला चौक, मनीगाछी (बिहार 847422) में व्हाट्सएप द्वारा तुरंत ओपीडी व जाँच परामर्श बुक करें।',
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
      'हिल्टन ऑर्थोपेडिक्स सेंटर में बुक की गई अपनी परामर्श टोकन पर्ची देखें और प्रिंट करें।',
    isHindi: true,
  },
];

for (const r of routes) {
  const canonicalUrl = `${SITE_URL}${r.isHindi ? r.hiPath : r.enPath}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: r.isHindi
      ? 'हिल्टन ऑर्थोपेडिक्स सेंटर (हिल्टन ऑर्थो क्लिनिक)'
      : 'Healton Orthopedics Center',
    description: r.description,
    url: canonicalUrl,
    telephone: ['+91-9325801907', '+91-9661772013'],
    email: 'healtonhealthcare@gmail.com',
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
      'Obstetrics',
      'Gynecology',
      'Pediatric',
      'GeneralMedicine',
      'Urology',
      'Physiotherapy',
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
