import { Clock, ExternalLink, Mail, MapPin, Navigation, PhoneCall } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { useLanguage } from '../../context/LanguageContext';

const DEFAULT_FACEBOOK = 'https://www.facebook.com/profile.php?id=61597988901064';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/healtonhospital/';

export function ContactMapSection() {
  const { store } = useClinicStore();
  const { lang, t } = useLanguage();

  if (!store) return null;
  const { config } = store;

  const facebookUrl = config.socialLinks?.facebook || DEFAULT_FACEBOOK;
  const instagramUrl = config.socialLinks?.instagram || DEFAULT_INSTAGRAM;

  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.5358146427257!2d86.1468873741932!3d26.211774189863885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39edd1e84a95630b%3A0x3287fc686a8a5a40!2sHEALTON%20ORTHOPEICS%20CENTER!5e0!3m2!1sen!2sin!4v1797589194741!5m2!1sen!2sin';
  const mapDirectionsUrl =
    'https://www.google.com/maps/search/?api=1&query=26.211774189863885,86.1468873741932';

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-14 sm:py-18">
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 lg:grid-cols-12">
        {/* Left Hospital Helpdesk Card */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F6F8] p-6 sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B6E69]">
              <Navigation className="h-3.5 w-3.5" />
              {lang === 'hi' ? 'पता एवं संपर्क' : 'Hospital Location & Helpdesk'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B2545]">
              {lang === 'hi'
                ? 'अस्पताल आएँ या हेल्पलाइन पर बात करें'
                : 'Visit Healton Orthopedics Center'}
            </h2>

            <div className="mt-5 space-y-3">
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6E69]" />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {lang === 'hi' ? 'अस्पताल का पता' : 'Address'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold leading-snug text-[#0B2545]">
                    {t(config.address)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {lang === 'hi' ? 'फोन व व्हाट्सएप हेल्पलाइन' : 'Phone & WhatsApp Desk'}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-base font-extrabold text-[#0B2545] tabular-nums">
                    {config.phones.map((p) => (
                      <a key={p} href={`tel:+91${p}`} className="hover:text-[#0E5A8A] hover:underline">
                        +91 {p}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0E5A8A]" />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {lang === 'hi' ? 'OPD समय' : 'OPD & Emergency Timings'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#0B2545]">
                    {t(config.opdHours)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0E5A8A]" />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {lang === 'hi' ? 'ईमेल' : 'Official Email'}
                  </div>
                  <a
                    href={`mailto:${config.email}`}
                    className="mt-0.5 block text-sm font-bold text-[#0B2545] hover:text-[#0E5A8A] hover:underline"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Social Connections */}
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0B2545] hover:border-[#0B2545]"
              >
                Facebook <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0B2545] hover:border-[#0B2545]"
              >
                Instagram (@healtonhospital) <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <a
            href={mapDirectionsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B2545] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0E5A8A]"
          >
            <span>
              {lang === 'hi' ? 'Google Map पर रास्ता देखें' : 'Get Directions on Google Maps'}
            </span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Right Framed Google Maps Card */}
        <div className="lg:col-span-7">
          <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 shadow-hospital-sm">
            <iframe
              title="Healton Orthopedics Center Location Map"
              src={mapEmbedUrl}
              className="min-h-[380px] w-full flex-1 rounded-lg border-0 sm:min-h-[460px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs">
              <span className="font-semibold text-slate-700">
                Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Darbhanga, Bihar 847422
              </span>
              <span className="rounded bg-[#0B6E69]/10 px-2.5 py-0.5 font-bold text-[#0B6E69]">
                {lang === 'hi' ? 'मुख्य सड़क पर आसान पहुँच' : 'Easy Main-Road Access'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
