import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const publicDir = path.resolve(process.cwd(), 'public');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf-8');
const SITE_URL = (
  process.env.SITE_URL || 'https://healton-orthopedics-center.web.app'
).replace(/\/+$/, '');
const LASTMOD = new Date().toISOString().slice(0, 10);
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=26.211774189863885,86.1468873741932';

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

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
    heading: 'Healton Orthopedics Center — Orthopaedics, Spine & Multi-Speciality Hospital',
    isHindi: false,
    priority: '1.0',
    changefreq: 'weekly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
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
    heading: 'हिल्टन ऑर्थोपेडिक्स सेंटर — हड्डी, रीढ़ (Spine) एवं मल्टी-स्पेशियलिटी हॉस्पिटल',
    isHindi: true,
    priority: '1.0',
    changefreq: 'weekly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
  },
  {
    outFile: 'about/index.html',
    lang: 'en-IN',
    enPath: '/about',
    hiPath: '/hi/about',
    title:
      'About Us | Healton Orthopedics Center & Dr. Pawan Kumar — Manigachhi, Darbhanga',
    description:
      'Learn about Healton Orthopedics Center led by Dr. Pawan Kumar (MBBS, MS Orthopaedics) at Mithila Chowk, Manigachhi, Darbhanga, Bihar 847422.',
    heading: 'About Healton Orthopedics Center',
    breadcrumb: 'About Us',
    isHindi: false,
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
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
    heading: 'हिल्टन ऑर्थोपेडिक्स सेंटर परिचय',
    breadcrumb: 'अस्पताल परिचय',
    isHindi: true,
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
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
    heading: 'Contact Healton Orthopedics Center',
    breadcrumb: 'Contact & Directions',
    isHindi: false,
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-signage.jpg',
    indexable: true,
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
    heading: 'हिल्टन ऑर्थोपेडिक्स सेंटर से संपर्क करें',
    breadcrumb: 'संपर्क एवं पता',
    isHindi: true,
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-signage.jpg',
    indexable: true,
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
    heading: 'Book OPD Appointment',
    breadcrumb: 'Book OPD Appointment',
    isHindi: false,
    priority: '0.9',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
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
    heading: 'OPD अपॉइंटमेंट बुक करें',
    breadcrumb: 'OPD अपॉइंटमेंट',
    isHindi: true,
    priority: '0.9',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
  },
  {
    outFile: 'specialities/index.html',
    lang: 'en-IN',
    enPath: '/specialities',
    hiPath: '/hi/specialities',
    title: 'All Departments & Treatments | Healton Orthopedics Center Manigachhi, Darbhanga',
    description:
      'Explore dedicated pages for Orthopaedics, Spine & Slip Disc, Fracture & Trauma, Joint & Arthritis, Physiotherapy, Obs & Gynae, Paediatrics, General Medicine, Digital X-Ray & Dr. Lal PathLabs.',
    heading: 'All Clinical Departments & Treatments',
    breadcrumb: 'Specialities',
    isHindi: false,
    priority: '0.9',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
  },
  {
    outFile: 'hi/specialities/index.html',
    lang: 'hi-IN',
    enPath: '/specialities',
    hiPath: '/hi/specialities',
    title: 'सभी विभाग एवं उपचार | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी, दरभंगा',
    description:
      'हड्डी, रीढ़ (Spine), स्लिप डिस्क, फ्रैक्चर, गठिया, फिजियोथेरेपी, महिला रोग, बाल रोग, मेडिसिन, डिजिटल X-Ray व Dr. Lal PathLabs के सभी विभाग देखें।',
    heading: 'हमारे सभी विभाग और इलाज देखें',
    breadcrumb: 'सभी विभाग',
    isHindi: true,
    priority: '0.9',
    changefreq: 'monthly',
    image: '/images/clinic-exterior-wide.jpg',
    indexable: true,
  },
  {
    outFile: 'doctors/index.html',
    lang: 'en-IN',
    enPath: '/doctors',
    hiPath: '/hi/doctors',
    title: 'Our Specialists & Dr. Pawan Kumar (MS Ortho) | Healton Orthopedics Center',
    description:
      'Meet Dr. Pawan Kumar (MBBS, MS Orthopaedics) and our multi-speciality OPD team at Mithila Chowk, Manigachhi, Darbhanga.',
    heading: 'Meet Our Specialists — Dr. Pawan Kumar (MBBS, MS Orthopaedics)',
    breadcrumb: 'Our Specialists',
    isHindi: false,
    priority: '0.9',
    changefreq: 'monthly',
    image: '/images/dr-pawan-kumar.jpg',
    indexable: true,
  },
  {
    outFile: 'hi/doctors/index.html',
    lang: 'hi-IN',
    enPath: '/doctors',
    hiPath: '/hi/doctors',
    title: 'हमारे विशेषज्ञ डॉक्टर | डॉ० पवन कुमार (MS ऑर्थो) — मनीगाछी, दरभंगा',
    description:
      'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) एवं हमारे अन्य विशेषज्ञ OPD विभागों की जानकारी देखें।',
    heading: 'हमारे विशेषज्ञ डॉक्टर — डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स)',
    breadcrumb: 'हमारे विशेषज्ञ डॉक्टर',
    isHindi: true,
    priority: '0.9',
    changefreq: 'monthly',
    image: '/images/dr-pawan-kumar.jpg',
    indexable: true,
  },
  {
    outFile: 'facilities/index.html',
    lang: 'en-IN',
    enPath: '/facilities',
    hiPath: '/hi/facilities',
    title: 'Facilities, Digital X-Ray & Dr. Lal PathLabs | Healton Orthopedics Center',
    description:
      'Digital X-Ray, ECG, Ultrasound (USG), Authorised Dr. Lal PathLabs, Minor OT, Computer-Guided Plaster, Physiotherapy, Day-Care & Pharmacy in Manigachhi.',
    heading: 'Hospital Facilities, Digital X-Ray & Dr. Lal PathLabs',
    breadcrumb: 'Facilities',
    isHindi: false,
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/clinic-interior-1.jpg',
    indexable: true,
  },
  {
    outFile: 'hi/facilities/index.html',
    lang: 'hi-IN',
    enPath: '/facilities',
    hiPath: '/hi/facilities',
    title: 'अस्पताल सुविधाएँ, डिजिटल X-Ray व Dr. Lal PathLabs | मनीगाछी, दरभंगा',
    description:
      'मनीगाछी में डिजिटल X-Ray, ECG, USG, अधिकृत Dr. Lal PathLabs, Minor OT, फिजियोथेरेपी व फार्मेसी सुविधाएँ।',
    heading: 'अस्पताल सुविधाएँ, डिजिटल X-Ray व Dr. Lal PathLabs',
    breadcrumb: 'सुविधाएँ',
    isHindi: true,
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/clinic-interior-1.jpg',
    indexable: true,
  },
  // Utility (noindex) routes
  {
    outFile: 'my-appointments/index.html',
    lang: 'en-IN',
    enPath: '/my-appointments',
    hiPath: '/hi/my-appointments',
    title: 'My Appointments & Token Slips | Healton Orthopedics Center',
    description: 'View and print your saved Healton Orthopedics Center appointment token slips.',
    heading: 'My Appointments & Token Slips',
    isHindi: false,
    image: '/images/clinic-exterior-wide.jpg',
    indexable: false,
    robots: 'noindex, follow',
  },
  {
    outFile: 'hi/my-appointments/index.html',
    lang: 'hi-IN',
    enPath: '/my-appointments',
    hiPath: '/hi/my-appointments',
    title: 'मेरी बुकिंग एवं टोकन पर्ची | हिल्टन ऑर्थोपेडिक्स सेंटर',
    description: 'हिल्टन ऑर्थोपेडिक्स सेंटर में बुक की गई अपनी OPD टोकन पर्ची देखें और प्रिंट करें।',
    heading: 'मेरी बुकिंग एवं टोकन पर्ची',
    isHindi: true,
    image: '/images/clinic-exterior-wide.jpg',
    indexable: false,
    robots: 'noindex, follow',
  },
  {
    outFile: 'admin/index.html',
    lang: 'en-IN',
    enPath: '/admin',
    hiPath: '/admin',
    title: 'Hospital Admin Portal | Healton Orthopedics Center',
    description: 'Private hospital administration portal.',
    heading: 'Hospital Admin Portal',
    isHindi: false,
    image: '/images/clinic-exterior-wide.jpg',
    indexable: false,
    robots: 'noindex, nofollow',
  },
];

// Dedicated Department & Treatment SEO Routes (EN + HI)
const departmentSlugs = [
  [
    'orthopaedics-spine',
    'Orthopaedics, Bone & Joint Care',
    'हड्डी एवं जोड़ रोग विभाग',
    '/images/dr-pawan-kumar.jpg',
  ],
  [
    'fracture-trauma',
    'Fracture, Trauma & Minor OT',
    'फ्रैक्चर, ट्रॉमा व Minor OT',
    '/images/clinic-exterior-wide.jpg',
  ],
  [
    'spine-slip-disc',
    'Spine, Slip Disc & Sciatica Clinic',
    'रीढ़, स्लिप डिस्क व साइटिका क्लिनिक',
    '/images/dr-pawan-kumar.jpg',
  ],
  [
    'joint-arthritis',
    'Joint Care & Arthritis Unit',
    'जोड़ दर्द एवं गठिया यूनिट',
    '/images/clinic-interior-1.jpg',
  ],
  [
    'physiotherapy',
    'Physiotherapy & Spine Rehab',
    'फिजियोथेरेपी एवं रिहैब सेंटर',
    '/images/clinic-interior-2.jpg',
  ],
  [
    'obs-gynae',
    'Obs & Gynae (Women’s Health)',
    'स्त्री एवं प्रसूति रोग विभाग',
    '/images/clinic-exterior-wide.jpg',
  ],
  [
    'pediatrics',
    'Child Care & Paediatrics',
    'बाल एवं शिशु रोग विभाग',
    '/images/clinic-exterior-wide.jpg',
  ],
  [
    'general-medicine',
    'General Medicine & Day-Care OPD',
    'जेनरल मेडिसिन एवं Day-Care',
    '/images/clinic-interior-1.jpg',
  ],
  [
    'diagnostics-lab',
    'Digital X-Ray, ECG, USG & Dr. Lal PathLabs',
    'डिजिटल X-Ray, ECG, USG व Dr. Lal PathLabs',
    '/images/clinic-exterior-signage.jpg',
  ],
];

for (const [slug, enName, hiName, img] of departmentSlugs) {
  routes.push({
    outFile: `departments/${slug}/index.html`,
    lang: 'en-IN',
    enPath: `/departments/${slug}`,
    hiPath: `/hi/departments/${slug}`,
    title: `${enName} | Healton Orthopedics Center Manigachhi, Darbhanga`,
    description: `${enName} at Healton Orthopedics Center, Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Book OPD consultation online.`,
    heading: enName,
    breadcrumb: enName,
    deptSlug: slug,
    isHindi: false,
    priority: '0.9',
    changefreq: 'monthly',
    image: img,
    indexable: true,
  });
  routes.push({
    outFile: `hi/departments/${slug}/index.html`,
    lang: 'hi-IN',
    enPath: `/departments/${slug}`,
    hiPath: `/hi/departments/${slug}`,
    title: `${hiName} | हिल्टन ऑर्थोपेडिक्स सेंटर, मनीगाछी, दरभंगा`,
    description: `मिथिला चौक, मनीगाछी, दरभंगा स्थित हिल्टन ऑर्थोपेडिक्स सेंटर में ${hiName} की पूरी सुविधा। ऑनलाइन OPD बुक करें।`,
    heading: hiName,
    breadcrumb: hiName,
    deptSlug: slug,
    isHindi: true,
    priority: '0.9',
    changefreq: 'monthly',
    image: img,
    indexable: true,
  });
}

function buildSchemaGraph(r, canonicalUrl) {
  const clinicId = `${SITE_URL}/#clinic`;
  const physicianId = `${SITE_URL}/#dr-pawan-kumar`;

  const graph = [
    {
      '@type': 'MedicalClinic',
      '@id': clinicId,
      name: r.isHindi
        ? 'हिल्टन ऑर्थोपेडिक्स सेंटर'
        : 'Healton Orthopedics Center',
      alternateName: 'Healton Orthopedics Center Manigachhi',
      description: r.description,
      url: SITE_URL,
      image: [
        `${SITE_URL}/images/clinic-exterior-wide.jpg`,
        `${SITE_URL}/images/clinic-exterior-signage.jpg`,
        `${SITE_URL}/images/dr-pawan-kumar.jpg`,
      ],
      telephone: ['+91-9325801907', '+91-9661772013'],
      email: 'healtonhealthcare@gmail.com',
      hasMap: MAP_URL,
      priceRange: '₹₹',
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
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 26.211774189863885,
        longitude: 86.1468873741932,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '09:00',
          closes: '20:00',
        },
      ],
      areaServed: [
        'Manigachhi',
        'Darbhanga',
        'Sakri',
        'Benipur',
        'Jhanjharpur',
        'Nehra',
        'Bahera',
        'Bihar',
      ],
      medicalSpecialty: [
        'Orthopedic',
        'Physiotherapy',
        'Obstetrics',
        'Gynecology',
        'Pediatric',
        'GeneralMedicine',
      ],
    },
    {
      '@type': 'Physician',
      '@id': physicianId,
      name: r.isHindi ? 'डॉ० पवन कुमार' : 'Dr. Pawan Kumar',
      jobTitle: r.isHindi
        ? 'वरिष्ठ हड्डी, जोड़, रीढ़ (Spine) एवं ट्रॉमा सर्जन'
        : 'Senior Consultant — Orthopaedics, Spine & Trauma Surgeon',
      medicalSpecialty: 'Orthopedic',
      image: `${SITE_URL}/images/dr-pawan-kumar.jpg`,
      url: `${SITE_URL}${r.isHindi ? '/hi/doctors' : '/doctors'}`,
      telephone: '+91-9325801907',
      worksFor: { '@id': clinicId },
    },
  ];

  if (r.deptSlug) {
    graph.push({
      '@type': 'MedicalWebPage',
      name: r.heading,
      description: r.description,
      url: canonicalUrl,
      inLanguage: r.lang,
      provider: { '@id': clinicId },
      reviewedBy: { '@id': physicianId },
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: r.isHindi ? 'होम' : 'Home',
          item: `${SITE_URL}${r.isHindi ? '/hi' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: r.isHindi ? 'सभी विभाग' : 'Specialities',
          item: `${SITE_URL}${r.isHindi ? '/hi/specialities' : '/specialities'}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: r.breadcrumb,
          item: canonicalUrl,
        },
      ],
    });
  } else if (r.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: r.isHindi ? 'होम' : 'Home',
          item: `${SITE_URL}${r.isHindi ? '/hi' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: r.breadcrumb,
          item: canonicalUrl,
        },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function buildSemanticFallback(r) {
  const deptLinks = departmentSlugs
    .map(([slug, enName, hiName]) => {
      const href = r.isHindi ? `/hi/departments/${slug}` : `/departments/${slug}`;
      return `<li><a href="${href}">${escapeHtml(r.isHindi ? hiName : enName)}</a></li>`;
    })
    .join('');

  return `<main style="max-width:1024px;margin:0 auto;padding:24px;font-family:sans-serif;color:#0A224E">
    <h1>${escapeHtml(r.heading)}</h1>
    <p>${escapeHtml(r.description)}</p>
    <p><strong>${r.isHindi ? 'पता:' : 'Address:'}</strong> ${
      r.isHindi
        ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा, बिहार 847422'
        : 'Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422'
    }</p>
    <p><strong>${r.isHindi ? 'फोन:' : 'Phone:'}</strong> <a href="tel:+919325801907">+91 9325801907</a>, <a href="tel:+919661772013">+91 9661772013</a></p>
    <nav aria-label="Departments"><ul>${deptLinks}</ul></nav>
  </main>`;
}

for (const r of routes) {
  const canonicalUrl = `${SITE_URL}${r.isHindi ? r.hiPath : r.enPath}`;
  const ogImageUrl = `${SITE_URL}${r.image || '/images/clinic-exterior-wide.jpg'}`;
  const robots = r.robots || 'index, follow, max-image-preview:large, max-snippet:-1';
  const jsonLd = buildSchemaGraph(r, canonicalUrl);

  const seoTags = [
    `<meta name="robots" content="${robots}" />`,
    r.indexable ? `<link rel="canonical" href="${canonicalUrl}" />` : '',
    r.indexable
      ? `<link rel="alternate" hreflang="en-IN" href="${SITE_URL}${r.enPath}" />`
      : '',
    r.indexable
      ? `<link rel="alternate" hreflang="hi-IN" href="${SITE_URL}${r.hiPath}" />`
      : '',
    r.indexable
      ? `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${r.enPath}" />`
      : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Healton Orthopedics Center" />`,
    `<meta property="og:title" content="${escapeHtml(r.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(r.description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:image" content="${ogImageUrl}" />`,
    `<meta property="og:locale" content="${r.isHindi ? 'hi_IN' : 'en_IN'}" />`,
    `<meta property="og:locale:alternate" content="${r.isHindi ? 'en_IN' : 'hi_IN'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(r.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(r.description)}" />`,
    `<meta name="twitter:image" content="${ogImageUrl}" />`,
    r.indexable
      ? `<script id="healton-medical-clinic-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  const html = baseHtml
    .replace(/<html lang="[^"]*"/, `<html lang="${r.lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(r.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${escapeHtml(r.description)}" />`
    )
    .replace('</head>', `    ${seoTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${buildSemanticFallback(r)}</div>`);

  const targetPath = path.join(distDir, r.outFile);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, 'utf-8');
  console.log(`Pre-rendered SEO route: dist/${r.outFile} (${r.lang}${r.indexable ? '' : ', noindex'})`);
}

// Auto-generate complete sitemap.xml from indexable routes
const sitemapEntries = routes
  .filter((r) => r.indexable)
  .map((r) => {
    const loc = `${SITE_URL}${r.isHindi ? r.hiPath : r.enPath}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${SITE_URL}${r.enPath}" />
    <xhtml:link rel="alternate" hreflang="hi-IN" href="${SITE_URL}${r.hiPath}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${r.enPath}" />
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${r.priority || '0.8'}</priority>
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(
  `Generated sitemap.xml with ${routes.filter((r) => r.indexable).length} indexable URLs (dist/sitemap.xml & public/sitemap.xml)`
);
