import { ExternalLink, MapPin, Phone } from 'lucide-react';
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
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Bar (Matching PDF Page 4) */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
              <span className="h-0.5 w-6 bg-[#0B7A4B]" />
              <span>{lang === 'hi' ? 'पता एवं रास्ता' : 'Location & Directions'}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0A224E] sm:text-3xl">
              {lang === 'hi'
                ? 'Google Maps पर हिल्टन ऑर्थोपेडिक्स सेंटर देखें'
                : 'Find Healton Orthopedics Center on Google Maps'}
            </h2>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B7A4B]" />
              <span>{t(config.address)}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:+91${config.phones[0]}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E9F0] bg-white px-4 py-2.5 text-xs font-bold text-[#0A224E] transition hover:border-[#0A224E] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#0B7A4B]" />
              +91 {config.phones[0]}
            </a>
            <a
              href={mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A224E] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#07193A]"
            >
              <span>{lang === 'hi' ? 'रास्ता देखें' : 'Get Directions'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Full-Width Clean Google Map */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#E5E9F0] bg-[#F6F8FB]">
          <iframe
            title="Healton Orthopedics Center Location Map"
            src={mapEmbedUrl}
            className="h-[360px] w-full border-0 sm:h-[420px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
