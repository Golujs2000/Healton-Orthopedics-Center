import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_FACEBOOK = 'https://www.facebook.com/profile.php?id=61597988901064';
const DEFAULT_INSTAGRAM = 'https://www.instagram.com/healtonhospital/';

export function ContactPage() {
  const { store } = useClinicStore();
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('OPD Appointment');
  const [message, setMessage] = useState('');

  if (!store) return null;
  const { config } = store;

  const facebookUrl = config.socialLinks?.facebook || DEFAULT_FACEBOOK;
  const instagramUrl = config.socialLinks?.instagram || DEFAULT_INSTAGRAM;

  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.5358146427257!2d86.1468873741932!3d26.211774189863885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39edd1e84a95630b%3A0x3287fc686a8a5a40!2sHEALTON%20ORTHOPEICS%20CENTER!5e0!3m2!1sen!2sin!4v1797589194741!5m2!1sen!2sin';
  const mapDirectionsUrl =
    'https://www.google.com/maps/search/?api=1&query=26.211774189863885,86.1468873741932';

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const target = config.whatsappNumbers[0] || '9325801907';
    const text =
      lang === 'hi'
        ? `नमस्ते हिल्टन ऑर्थोपेडिक्स सेंटर,\nविषय: ${topic}\nनाम: ${name}\nमोबाइल: ${phone}\nसंदेश: ${message}`
        : `Hello Healton Orthopedics Center,\nTopic: ${topic}\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    window.open(
      `https://wa.me/91${target}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#F6F8FB]">
      <SeoHead page="contact" />

      {/* Clean Header Band */}
      <div className="border-b border-[#E5E9F0] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B7A4B]">
            <span className="h-0.5 w-6 bg-[#0B7A4B]" />
            <span>{lang === 'hi' ? 'संपर्क एवं हेल्पडेस्क' : 'Contact & Helpdesk'}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A224E] sm:text-4xl">
            {lang === 'hi'
              ? 'हिल्टन ऑर्थोपेडिक्स सेंटर से संपर्क करें'
              : 'Get in Touch With Healton Orthopedics Center'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#4A5568] sm:text-base">
            {lang === 'hi'
              ? 'OPD समय, हड्डी व रीढ़ डॉक्टर परामर्श, X-Ray या Dr. Lal PathLabs जाँच के लिए कॉल करें या सीधे व्हाट्सएप पर पूछें।'
              : 'Reach our Manigachhi reception desk for OPD timings, Dr. Pawan Kumar consultations, Digital X-Ray, or Dr. Lal PathLabs blood tests.'}
          </p>

          {/* 4-Card Contact Info Strip */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E5E9F0] bg-[#F6F8FB] p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-700 border border-red-100">
                <Phone className="h-5 w-5" />
              </span>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {lang === 'hi' ? 'आपातकालीन व OPD फोन' : 'Emergency & OPD Phone'}
              </div>
              <div className="mt-1 space-y-0.5 text-sm font-extrabold text-[#0A224E] tabular-nums">
                {config.phones.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="block hover:text-[#0B7A4B]">
                    +91 {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E9F0] bg-[#F6F8FB] p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0A224E] border border-[#E5E9F0]">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {lang === 'hi' ? 'अस्पताल का पता' : 'Hospital Address'}
              </div>
              <div className="mt-1 text-xs font-bold leading-relaxed text-[#0A224E]">
                {t(config.address)}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E9F0] bg-[#F6F8FB] p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9F6EF] text-[#0B7A4B]">
                <Clock className="h-5 w-5" />
              </span>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {lang === 'hi' ? 'OPD व लैब समय' : 'OPD & Lab Timings'}
              </div>
              <div className="mt-1 text-xs font-bold leading-relaxed text-[#0A224E]">
                {lang === 'hi'
                  ? 'OPD: सुबह 9 – शाम 8 (रोज) • Lab: सुबह 7:30 से'
                  : 'OPD: 9 AM – 8 PM (Daily) • Lab: From 7:30 AM'}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E9F0] bg-[#F6F8FB] p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0B7A4B] border border-[#E5E9F0]">
                <Mail className="h-5 w-5" />
              </span>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {lang === 'hi' ? 'ईमेल व सोशल' : 'Official Email'}
              </div>
              <a
                href={`mailto:${config.email}`}
                className="mt-1 block truncate text-xs font-bold text-[#0A224E] hover:text-[#0B7A4B]"
              >
                {config.email}
              </a>
              <div className="mt-2 flex gap-2 text-[11px] font-semibold">
                <a href={facebookUrl} target="_blank" rel="noreferrer" className="text-[#0B7A4B] hover:underline">
                  Facebook
                </a>
                <span className="text-[#CBD5E1]">·</span>
                <a href={instagramUrl} target="_blank" rel="noreferrer" className="text-[#0B7A4B] hover:underline">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: WhatsApp Inquiry Form + Full-Height Map */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 lg:grid-cols-12">
          {/* Left: WhatsApp Message Form */}
          <form
            onSubmit={handleQuickWhatsApp}
            className="flex flex-col justify-between rounded-2xl border border-[#E5E9F0] bg-white p-6 shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9F6EF] text-[#0B7A4B]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0A224E]">
                    {lang === 'hi' ? 'सीधे व्हाट्सएप पर पूछें' : 'Send a Message on WhatsApp'}
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    {lang === 'hi'
                      ? 'रिसेप्शन डेस्क (+91 9325801907) पर तुरंत खुलता है।'
                      : 'Opens directly on our desk (+91 9325801907).'}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0A224E]">
                    {lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: रमेश कुमार' : 'e.g. Ramesh Kumar'}
                    className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] focus:border-[#0B7A4B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0A224E]">
                    {lang === 'hi' ? 'मोबाइल नंबर (10 अंक) *' : 'Mobile Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] tabular-nums focus:border-[#0B7A4B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0A224E]">
                    {lang === 'hi' ? 'विषय चुनें' : 'Topic'}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0A224E] focus:border-[#0B7A4B] focus:outline-none"
                  >
                    <option value="OPD Appointment">
                      {lang === 'hi' ? 'OPD समय / अपॉइंटमेंट' : 'OPD Timing / Appointment'}
                    </option>
                    <option value="Ortho & Spine Consultation">
                      {lang === 'hi' ? 'हड्डी व रीढ़ (Spine) सलाह' : 'Ortho & Spine Consultation'}
                    </option>
                    <option value="X-Ray / ECG / USG">
                      {lang === 'hi' ? 'Digital X-Ray, ECG / अल्ट्रासाउंड' : 'Digital X-Ray, ECG / USG'}
                    </option>
                    <option value="Dr. Lal PathLabs Blood Test">
                      {lang === 'hi' ? 'Dr. Lal PathLabs खून जाँच' : 'Dr. Lal PathLabs Blood Test'}
                    </option>
                    <option value="General Enquiry">
                      {lang === 'hi' ? 'अन्य जानकारी' : 'General Enquiry'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0A224E]">
                    {lang === 'hi' ? 'आपका संदेश *' : 'Message *'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'अपना सवाल या समस्या संक्षेप में लिखें...'
                        : 'Write your question or request...'
                    }
                    className="w-full rounded-lg border border-[#E5E9F0] bg-white px-3.5 py-2.5 text-sm text-[#0A224E] placeholder:text-[#94A3B8] focus:border-[#0B7A4B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B7A4B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#08633D]"
            >
              <Send className="h-4 w-4" />
              <span>{lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send on WhatsApp'}</span>
            </button>
          </form>

          {/* Right: Full-Height Google Map Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E9F0] bg-white shadow-[0_8px_28px_-12px_rgba(10,34,78,0.08)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E9F0] px-5 py-4">
              <div>
                <div className="text-sm font-extrabold text-[#0A224E]">
                  {lang === 'hi' ? 'Google Maps लोकेशन' : 'Find Us on Google Maps'}
                </div>
                <div className="text-xs text-[#64748B]">
                  {lang === 'hi'
                    ? 'मिथिला चौक, सरस्वती विद्या मंदिर के सामने, मनीगाछी'
                    : 'Landmark: Opposite Saraswati Vidya Mandir, Mithila Chowk'}
                </div>
              </div>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A224E] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#07193A]"
              >
                <span>{lang === 'hi' ? 'रास्ता देखें' : 'Get Directions'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <iframe
              title="Healton Orthopedics Center Location Map"
              src={mapEmbedUrl}
              className="min-h-[380px] w-full flex-1 border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
