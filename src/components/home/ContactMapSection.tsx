import { Clock, ExternalLink, Mail, MapPin, Navigation, PhoneCall } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

export function ContactMapSection() {
  const { store } = useClinicStore();
  const { lang, t } = useLanguage();

  if (!store) return null;
  const { config } = store;

  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.5358146427257!2d86.1468873741932!3d26.211774189863885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39edd1e84a95630b%3A0x3287fc686a8a5a40!2sHEALTON%20ORTHOPEICS%20CENTER!5e0!3m2!1sen!2sin!4v1797589194741!5m2!1sen!2sin';
  const mapDirectionsUrl =
    'https://www.google.com/maps/search/?api=1&query=26.211774189863885,86.1468873741932';

  return (
    <section id="contact" className="border-t border-slate-200/80 bg-white py-16 sm:py-22">
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 lg:grid-cols-12">
        {/* Left Concierge Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-gradient-to-b from-sky-50/70 via-white to-slate-50/60 p-6 shadow-2xs sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Navigation className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'पता एवं मार्गदर्शिका' : 'Location & Helpdesk'}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {lang === 'hi'
                ? 'क्लिनिक पर पधारें या हेल्पलाइन पर बात करें'
                : 'Visit Healton Orthopedics Center'}
            </h2>

            <div className="mt-6 space-y-3.5">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {lang === 'hi' ? 'क्लिनिक का पता' : 'Clinic Address'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold leading-snug text-slate-900">
                    {t(config.address)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {lang === 'hi' ? 'फ़ोन एवं व्हाट्सएप नंबर' : 'Phone & WhatsApp Desk'}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-3 text-base font-extrabold text-sky-700">
                    {config.phones.map((p) => (
                      <a key={p} href={`tel:+91${p}`} className="hover:underline">
                        +91 {p}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {lang === 'hi' ? 'ओपीडी समय' : 'OPD & Emergency Timings'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900">
                    {t(config.opdHours)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {lang === 'hi' ? 'ईमेल' : 'Official Email'}
                  </div>
                  <a
                    href={`mailto:${config.email}`}
                    className="mt-0.5 block text-sm font-bold text-slate-900 hover:text-sky-700"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href={mapDirectionsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-sky-700"
          >
            <span>
              {lang === 'hi' ? 'गूगल मैप पर रास्ता देखें' : 'Get Directions on Google Maps'}
            </span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Right Framed Google Maps Card */}
        <div className="lg:col-span-7">
          <div className="shadow-soft-xl flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3">
            <iframe
              title="Healton Orthopedics Center Location Map"
              src={mapEmbedUrl}
              className="min-h-[380px] w-full flex-1 rounded-2xl border-0 sm:min-h-[460px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs">
              <span className="font-semibold text-slate-700">
                Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Bihar 847422
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700 border border-emerald-200">
                {lang === 'hi' ? 'पार्किंग एवं मुख्य सड़क पहुँच' : 'Easy Main-Road Access'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
