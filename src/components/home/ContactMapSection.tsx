import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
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
    <section id="contact" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
            {lang === 'hi' ? 'पता एवं संपर्क' : 'Visit & Contact'}
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {lang === 'hi' ? 'क्लिनिक पर पहुँचें' : 'Reach Healton Orthopedics Center'}
          </h2>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {lang === 'hi' ? 'पता' : 'Clinic Address'}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {t(config.address)}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {lang === 'hi' ? 'फ़ोन एवं व्हाट्सएप हेल्पलाइन' : 'Phone & WhatsApp Helpline'}
                </div>
                <div className="mt-1 flex flex-wrap gap-3 text-sm font-bold text-sky-700">
                  {config.phones.map((p) => (
                    <a key={p} href={`tel:+91${p}`} className="hover:underline">
                      +91 {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {lang === 'hi' ? 'ईमेल' : 'Email'}
                </div>
                <a
                  href={`mailto:${config.email}`}
                  className="mt-0.5 block text-sm font-semibold text-slate-900 hover:text-sky-700"
                >
                  {config.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {lang === 'hi' ? 'ओपीडी समय' : 'OPD Hours'}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {t(config.opdHours)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <iframe
              title="Healton Orthopedics Center Location Map"
              src={mapEmbedUrl}
              className="h-[360px] w-full rounded-xl border-0 sm:h-[420px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1">
              <span className="text-xs font-medium text-slate-600">
                Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Bihar 847422
              </span>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
              >
                {lang === 'hi' ? 'गूगल मैप दिशा देखें' : 'Open in Google Maps'}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
