import { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface SeoHeadProps {
  page?: 'home' | 'about' | 'contact' | 'book' | 'my-appointments' | 'admin';
}

export function SeoHead({ page = 'home' }: SeoHeadProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://healton-orthopedics-center.web.app';

    const titleMap = {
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
      'my-appointments': {
        en: 'My Appointments & Token Slips | Healton Orthopedics Center',
        hi: 'मेरी बुकिंग एवं टोकन पर्ची | हिल्टन ऑर्थोपेडिक्स सेंटर',
      },
      admin: {
        en: 'Hospital Admin Portal | Healton Orthopedics Center',
        hi: 'अस्पताल एडमिन पोर्टल | हिल्टन ऑर्थोपेडिक्स सेंटर',
      },
    };

    const descMap = {
      en: 'Healton Orthopedics Center (Dr. Pawan Kumar, MBBS, MS Orthopaedics) at Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422. Orthopaedics, Spine & Disc Care, Fracture/Trauma, Physiotherapy, Obs & Gynae, Paediatrics, General Medicine, Digital X-Ray, ECG, USG & Authorised Dr. Lal PathLabs.',
      hi: 'हिल्टन ऑर्थोपेडिक्स सेंटर (डॉ० पवन कुमार, MBBS, MS ऑर्थोपेडिक्स) — मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी, दरभंगा, बिहार 847422। हड्डी, जोड़, रीढ़ (Spine), फ्रैक्चर, फिजियोथेरेपी, स्त्री व प्रसूति रोग, बाल रोग, मेडिसिन, डिजिटल X-Ray व Dr. Lal PathLabs सुविधा।',
    };

    document.title = titleMap[page][lang];

    const setMeta = (name: string, content: string, isProp = false) => {
      const attr = isProp ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', descMap[lang]);
    setMeta('og:title', titleMap[page][lang], true);
    setMeta('og:description', descMap[lang], true);
    setMeta('og:locale', lang === 'hi' ? 'hi_IN' : 'en_IN', true);

    const setLink = (rel: string, href: string, hreflang?: string) => {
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
    };

    const enPath = page === 'home' ? '/' : `/${page}`;
    const hiPath = page === 'home' ? '/hi' : `/hi/${page}`;

    if (page !== 'admin') {
      setLink('canonical', `${origin}${lang === 'hi' ? hiPath : enPath}`);
      setLink('alternate', `${origin}${enPath}`, 'en-IN');
      setLink('alternate', `${origin}${hiPath}`, 'hi-IN');
      setLink('alternate', `${origin}${enPath}`, 'x-default');
    }

    // JSON-LD MedicalClinic structured data (with official social sameAs, no Urology)
    const schemaId = 'healton-medical-clinic-jsonld';
    let script = document.getElementById(schemaId);
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name:
        lang === 'hi'
          ? 'हिल्टन ऑर्थोपेडिक्स सेंटर'
          : 'Healton Orthopedics Center',
      description: descMap[lang],
      url: `${origin}${lang === 'hi' ? hiPath : enPath}`,
      telephone: ['+91-9325801907', '+91-9661772013'],
      email: 'healtonhealthcare@gmail.com',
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
      medicalSpecialty: [
        'Orthopedic',
        'Physiotherapy',
        'Obstetrics',
        'Gynecology',
        'Pediatric',
        'GeneralMedicine',
      ],
    };

    script.textContent = JSON.stringify(schema);
  }, [lang, page]);

  return null;
}
