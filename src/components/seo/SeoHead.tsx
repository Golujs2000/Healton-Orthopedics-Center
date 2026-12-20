import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export type SeoPageKey =
  | 'home'
  | 'about'
  | 'contact'
  | 'book'
  | 'specialities'
  | 'doctors'
  | 'facilities'
  | 'my-appointments'
  | 'admin'
  | 'not-found';

interface SeoHeadProps {
  page?: SeoPageKey;
}

const DEFAULT_ORIGIN = 'https://healton-orthopedics-center.web.app';
const DEFAULT_OG_IMAGE = '/images/clinic-exterior-wide.jpg';
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=26.211774189863885,86.1468873741932';

const PATH_MAP: Record<SeoPageKey, string> = {
  home: '/',
  about: '/about',
  contact: '/contact',
  book: '/book-appointment',
  specialities: '/specialities',
  doctors: '/doctors',
  facilities: '/facilities',
  'my-appointments': '/my-appointments',
  admin: '/admin',
  'not-found': '/404',
};

const TITLE_MAP: Record<SeoPageKey, { en: string; hi: string }> = {
  home: {
    en: 'Healton Orthopedics Center | Orthopaedics, Spine, Trauma & Multi-Speciality Hospital — Manigachhi, Darbhanga',
    hi: 'हिल्टन ऑर्थोपेडिक्स सेंटर | हड्डी, रीढ़ (Spine), फ्रैक्चर एवं मल्टी-स्पेशियलिटी हॉस्पिटल — मनीगाछी, दरभंगा',
  },
  about: {
    en: 'About Us | Healton Orthopedics Center & Dr. Pawan Kumar — Manigachhi, Darbhanga',
    hi: 'अस्पताल परिचय | हिल्टन ऑर्थोपेडिक्स सेंटर एवं डॉ० पवन कुमार — मनीगाछी, दरभंगा',
  },
  contact: {
    en: 'Contact & Directions | Healton Orthopedics Center — Mithila Chowk, Manigachhi',
    hi: 'संपर्क एवं पता | हिल्टन ऑर्थोपेडिक्स सेंटर — मिथिला चौक, मनीगाछी',
  },
  book: {
    en: 'Book OPD Appointment | Healton Orthopedics Center — Manigachhi, Darbhanga',
    hi: 'OPD अपॉइंटमेंट बुक करें | हिल्टन ऑर्थोपेडिक्स सेंटर — मनीगाछी, दरभंगा',
  },
  specialities: {
    en: 'All Departments & Treatments | Healton Orthopedics Center — Manigachhi, Darbhanga',
    hi: 'सभी विभाग एवं उपचार | हिल्टन ऑर्थोपेडिक्स सेंटर — मनीगाछी, दरभंगा',
  },
  doctors: {
    en: 'Our Specialists & Dr. Pawan Kumar (MS Ortho) | Healton Orthopedics Center',
    hi: 'हमारे विशेषज्ञ डॉक्टर | डॉ० पवन कुमार (MS ऑर्थो) — हिल्टन ऑर्थोपेडिक्स सेंटर',
  },
  facilities: {
    en: 'Facilities, Digital X-Ray & Dr. Lal PathLabs | Healton Orthopedics Center',
    hi: 'अस्पताल सुविधाएँ, डिजिटल X-Ray व Dr. Lal PathLabs | मनीगाछी, दरभंगा',
  },
  'my-appointments': {
    en: 'My Appointments & Token Slips | Healton Orthopedics Center',
    hi: 'मेरी बुकिंग एवं टोकन पर्ची | हिल्टन ऑर्थोपेडिक्स सेंटर',
  },
  admin: {
    en: 'Hospital Admin Portal | Healton Orthopedics Center',
    hi: 'अस्पताल एडमिन पोर्टल | हिल्टन ऑर्थोपेडिक्स सेंटर',
  },
  'not-found': {
    en: 'Page Not Found | Healton Orthopedics Center',
    hi: 'पेज नहीं मिला | हिल्टन ऑर्थोपेडिक्स सेंटर',
  },
};

const DESC_MAP: Record<SeoPageKey, { en: string; hi: string }> = {
  home: {
    en: 'Healton Orthopedics Center (Dr. Pawan Kumar, MBBS, MS Orthopaedics) at Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Orthopaedics, Spine & Disc Care, Fracture/Trauma, Physiotherapy, Obs & Gynae, Paediatrics, General Medicine, Digital X-Ray, ECG, USG & Authorised Dr. Lal PathLabs.',
    hi: 'हिल्टन ऑर्थोपेडिक्स सेंटर (डॉ० पवन कुमार, MBBS, MS ऑर्थोपेडिक्स) — मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा, बिहार 847422। हड्डी, जोड़, रीढ़ (Spine), फ्रैक्चर, फिजियोथेरेपी, स्त्री व प्रसूति रोग, बाल रोग, मेडिसिन, डिजिटल X-Ray व Dr. Lal PathLabs सुविधा।',
  },
  about: {
    en: 'Learn about Healton Orthopedics Center led by Dr. Pawan Kumar (MBBS, MS Orthopaedics) at Mithila Chowk, Manigachhi, Darbhanga, Bihar 847422.',
    hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) के नेतृत्व में हिल्टन ऑर्थोपेडिक्स सेंटर एवं मल्टी-स्पेशियलिटी हॉस्पिटल, मनीगाछी, दरभंगा के बारे में जानें।',
  },
  contact: {
    en: 'Address: Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Call +91 9325801907 / 9661772013 or email healtonhealthcare@gmail.com.',
    hi: 'पता: मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा, बिहार 847422। फोन: 9325801907 / 9661772013, ईमेल: healtonhealthcare@gmail.com।',
  },
  book: {
    en: 'Book an instant OPD or diagnostic appointment via WhatsApp at Healton Orthopedics Center, Mithila Chowk, Manigachhi, Darbhanga, Bihar 847422.',
    hi: 'हिल्टन ऑर्थोपेडिक्स सेंटर, मिथिला चौक, मनीगाछी (दरभंगा, बिहार 847422) में व्हाट्सएप द्वारा तुरंत OPD व जाँच समय बुक करें।',
  },
  specialities: {
    en: 'Explore dedicated departments for Orthopaedics, Spine & Slip Disc, Fracture & Trauma, Joint & Arthritis, Physiotherapy, Obs & Gynae, Paediatrics, General Medicine, Digital X-Ray & Dr. Lal PathLabs.',
    hi: 'हड्डी, रीढ़ (Spine), स्लिप डिस्क, फ्रैक्चर, गठिया, फिजियोथेरेपी, महिला रोग, बाल रोग, मेडिसिन, डिजिटल X-Ray व Dr. Lal PathLabs के सभी विभाग देखें।',
  },
  doctors: {
    en: 'Meet Dr. Pawan Kumar (MBBS, MS Orthopaedics) and our multi-speciality OPD team at Mithila Chowk, Manigachhi, Darbhanga.',
    hi: 'डॉ० पवन कुमार (MBBS, MS ऑर्थोपेडिक्स) एवं हमारे अन्य विशेषज्ञ OPD विभागों की जानकारी देखें।',
  },
  facilities: {
    en: 'Digital X-Ray, ECG, Ultrasound (USG), Authorised Dr. Lal PathLabs, Minor OT, Computer-Guided Plaster, Physiotherapy, Day-Care & Pharmacy in Manigachhi.',
    hi: 'मनीगाछी में डिजिटल X-Ray, ECG, USG, अधिकृत Dr. Lal PathLabs, Minor OT, कंप्यूटर प्लास्टर, फिजियोथेरेपी व फार्मेसी सुविधाएँ।',
  },
  'my-appointments': {
    en: 'View and print your saved Healton Orthopedics Center appointment token slips.',
    hi: 'हिल्टन ऑर्थोपेडिक्स सेंटर में बुक की गई अपनी OPD टोकन पर्ची देखें और प्रिंट करें।',
  },
  admin: {
    en: 'Hospital Admin Portal for Healton Orthopedics Center.',
    hi: 'हिल्टन ऑर्थोपेडिक्स सेंटर का अस्पताल एडमिन पोर्टल।',
  },
  'not-found': {
    en: 'The page you are looking for could not be found. Return to Healton Orthopedics Center home page.',
    hi: 'आप जो पेज खोज रहे हैं वह उपलब्ध नहीं है। हिल्टन ऑर्थोपेडिक्स सेंटर होम पेज पर वापस जाएँ।',
  },
};

const BREADCRUMB_NAME: Partial<Record<SeoPageKey, { en: string; hi: string }>> = {
  about: { en: 'About Us', hi: 'अस्पताल परिचय' },
  contact: { en: 'Contact & Directions', hi: 'संपर्क एवं पता' },
  book: { en: 'Book OPD Appointment', hi: 'OPD अपॉइंटमेंट' },
  specialities: { en: 'Specialities & Departments', hi: 'सभी विभाग' },
  doctors: { en: 'Our Specialists', hi: 'हमारे विशेषज्ञ डॉक्टर' },
  facilities: { en: 'Facilities & Diagnostics', hi: 'सुविधाएँ व जाँच' },
};

export function setMetaTag(name: string, content: string, isProp = false) {
  const attr = isProp ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function setLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ page = 'home' }: SeoHeadProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : DEFAULT_ORIGIN;

    const title = TITLE_MAP[page][lang];
    const description = DESC_MAP[page][lang];
    const enPath = PATH_MAP[page];
    const hiPath = page === 'home' ? '/hi' : `/hi${enPath}`;
    const canonicalUrl = `${origin}${lang === 'hi' ? hiPath : enPath}`;
    const ogImageUrl = `${origin}${DEFAULT_OG_IMAGE}`;
    const isNoIndex = page === 'admin' || page === 'my-appointments' || page === 'not-found';
    const robots =
      page === 'admin'
        ? 'noindex, nofollow'
        : page === 'my-appointments' || page === 'not-found'
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large, max-snippet:-1';

    document.title = title;
    document.documentElement.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';

    setMetaTag('description', description);
    setMetaTag('robots', robots);
    setMetaTag('og:type', 'website', true);
    setMetaTag('og:site_name', 'Healton Orthopedics Center', true);
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:url', canonicalUrl, true);
    setMetaTag('og:image', ogImageUrl, true);
    setMetaTag('og:locale', lang === 'hi' ? 'hi_IN' : 'en_IN', true);
    setMetaTag('og:locale:alternate', lang === 'hi' ? 'en_IN' : 'hi_IN', true);
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImageUrl);

    if (!isNoIndex) {
      setLinkTag('canonical', canonicalUrl);
      setLinkTag('alternate', `${origin}${enPath}`, 'en-IN');
      setLinkTag('alternate', `${origin}${hiPath}`, 'hi-IN');
      setLinkTag('alternate', `${origin}${enPath}`, 'x-default');
    }

    // Connected Schema.org @graph (MedicalClinic + Physician + BreadcrumbList)
    const schemaId = 'healton-medical-clinic-jsonld';
    let script = document.getElementById(schemaId);
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }

    const clinicId = `${origin}/#clinic`;
    const physicianId = `${origin}/#dr-pawan-kumar`;

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'MedicalClinic',
        '@id': clinicId,
        name:
          lang === 'hi'
            ? 'हिल्टन ऑर्थोपेडिक्स सेंटर'
            : 'Healton Orthopedics Center',
        alternateName: 'Healton Orthopedics Center Manigachhi',
        description,
        url: canonicalUrl,
        image: [
          `${origin}/images/clinic-exterior-wide.jpg`,
          `${origin}/images/clinic-exterior-signage.jpg`,
          `${origin}/images/dr-pawan-kumar.jpg`,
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
          streetAddress:
            lang === 'hi'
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
        availableService: [
          { '@type': 'MedicalProcedure', name: 'Orthopaedics, Bone & Joint Care' },
          { '@type': 'MedicalProcedure', name: 'Spine, Slip Disc & Sciatica Treatment' },
          { '@type': 'MedicalProcedure', name: 'Fracture, Trauma Care & Computer-Guided Plastering' },
          { '@type': 'MedicalProcedure', name: 'Physiotherapy & Rehabilitation' },
          { '@type': 'MedicalTest', name: 'Digital X-Ray, ECG & Ultrasound (USG)' },
          { '@type': 'MedicalTest', name: 'Authorised Dr. Lal PathLabs Collection Centre' },
        ],
      },
      {
        '@type': 'Physician',
        '@id': physicianId,
        name: lang === 'hi' ? 'डॉ० पवन कुमार' : 'Dr. Pawan Kumar',
        jobTitle:
          lang === 'hi'
            ? 'वरिष्ठ हड्डी, जोड़, रीढ़ (Spine) एवं ट्रॉमा सर्जन'
            : 'Senior Consultant — Orthopaedics, Spine & Trauma Surgeon',
        medicalSpecialty: 'Orthopedic',
        image: `${origin}/images/dr-pawan-kumar.jpg`,
        url: `${origin}${lang === 'hi' ? '/hi/doctors' : '/doctors'}`,
        telephone: '+91-9325801907',
        worksFor: { '@id': clinicId },
      },
    ];

    const crumb = BREADCRUMB_NAME[page];
    if (crumb) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'hi' ? 'होम' : 'Home',
            item: `${origin}${lang === 'hi' ? '/hi' : '/'}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: crumb[lang],
            item: canonicalUrl,
          },
        ],
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [lang, page]);

  return null;
}
