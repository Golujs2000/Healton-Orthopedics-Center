import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Clock,
  FlaskConical,
  HeartHandshake,
  Layers,
  ScanLine,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { DEPARTMENT_PAGES } from '../data/departmentPages';
import { useLanguage } from '../context/LanguageContext';
import { SeoHead } from '../components/seo/SeoHead';

const iconMap = {
  Bone,
  ShieldPlus,
  Layers,
  Activity,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  FlaskConical,
};

export function SpecialitiesPage() {
  const { lang, localizedPath } = useLanguage();

  const groups: {
    key: 'ortho' | 'family' | 'diagnostics';
    kicker: string;
    heading: string;
  }[] = [
    {
      key: 'ortho',
      kicker: lang === 'hi' ? 'प्रमुख उत्कृष्टता केंद्र' : 'Flagship Units',
      heading:
        lang === 'hi'
          ? 'हड्डी, रीढ़ (Spine), ट्रॉमा एवं फिजियोथेरेपी'
          : 'Orthopaedics, Spine, Trauma & Rehabilitation',
    },
    {
      key: 'family',
      kicker: lang === 'hi' ? 'परिवार OPD' : 'Multi-Speciality OPD',
      heading:
        lang === 'hi'
          ? 'महिला रोग, बाल रोग एवं जेनरल मेडिसिन'
          : 'Women’s Health, Child Care & General Medicine',
    },
    {
      key: 'diagnostics',
      kicker: lang === 'hi' ? 'जाँच एवं लैब' : 'Diagnostics Wing',
      heading:
        lang === 'hi'
          ? 'डिजिटल X-Ray, ECG, अल्ट्रासाउंड एवं Dr Lal PathLabs'
          : 'In-House Imaging & Authorised Pathology',
    },
  ];

  return (
    <div className="bg-white">
      <SeoHead page="specialities" />
      {/* Header Band */}
      <section className="border-b border-[#E5E9F0] bg-[#F6F8FB] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
            <span>{lang === 'hi' ? 'सभी विभाग एवं उपचार' : 'Specialities & Treatments'}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A224E] sm:text-4xl">
            {lang === 'hi'
              ? 'हमारे सभी विभाग और इलाज देखें'
              : 'All Clinical Departments & Treatments'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4A5568] sm:text-base">
            {lang === 'hi'
              ? 'हर विभाग के लिए अलग जानकारी पेज — इलाज, लक्षण और तुरंत OPD बुकिंग के साथ।'
              : 'Explore dedicated pages for every department and treatment — conditions treated, procedures, timings, and direct OPD booking.'}
          </p>
        </div>
      </section>

      {/* Categorized Department Cards */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:py-16">
        {groups.map((grp) => {
          const items = DEPARTMENT_PAGES.filter((d) => d.category === grp.key);
          return (
            <section key={grp.key}>
              <div className="border-b border-[#E5E9F0] pb-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
                  {grp.kicker}
                </div>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0A224E]">
                  {grp.heading}
                </h2>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((dept) => {
                  const Icon = iconMap[dept.icon] || Bone;
                  return (
                    <Link
                      key={dept.slug}
                      to={localizedPath(`/departments/${dept.slug}`)}
                      className="pdf-card group flex flex-col justify-between rounded-xl p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0A224E] transition group-hover:bg-[#E9F6EF] group-hover:text-[#0B7A4B]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="rounded bg-[#F6F8FB] px-2.5 py-1 text-[10px] font-bold text-[#64748B]">
                            {dept.kicker[lang]}
                          </span>
                        </div>
                        <h3 className="mt-4 text-lg font-extrabold text-[#0A224E] group-hover:text-[#0B7A4B]">
                          {dept.title[lang]}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#4A5568] sm:text-sm">
                          {dept.summary[lang]}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#E5E9F0] pt-4 text-xs">
                        <span className="inline-flex items-center gap-1 text-[#64748B]">
                          <Clock className="h-3.5 w-3.5" />
                          {dept.schedule[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#0A224E] group-hover:text-[#0B7A4B]">
                          {lang === 'hi' ? 'देखें' : 'View Page'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
