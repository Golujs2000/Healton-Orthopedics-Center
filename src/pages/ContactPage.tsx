import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { ContactMapSection } from '../components/home/ContactMapSection';
import { useClinicStore } from '../context/ClinicStoreContext';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { store } = useClinicStore();
  const { lang } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  if (!store) return null;

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const target = store.config.whatsappNumbers[0] || '9325801907';
    const text =
      lang === 'hi'
        ? `नमस्ते हिल्टन ऑर्थोपेडिक्स सेंटर,\nनाम: ${name}\nमोबाइल: ${phone}\nसंदेश: ${message}`
        : `Hello Healton Orthopedics Center,\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    window.open(
      `https://wa.me/91${target}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#F4F6F8]">
      <SeoHead page="contact" />

      {/* Institutional Header */}
      <div className="border-b border-slate-200 bg-[#0B2545] py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Contact & Helpdesk'}
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            {lang === 'hi'
              ? 'हिल्टन ऑर्थोपेडिक्स सेंटर से संपर्क करें'
              : 'Contact Healton Orthopedics Center'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
            {lang === 'hi'
              ? 'OPD समय, हड्डी व रीढ़ डॉक्टर परामर्श, X-Ray या Dr. Lal PathLabs जाँच के लिए कॉल करें या व्हाट्सएप संदेश भेजें।'
              : 'Call our helpline, visit our Manigachhi hospital, or send a direct WhatsApp inquiry for OPD timings and diagnostic tests.'}
          </p>
        </div>
      </div>

      <ContactMapSection />

      {/* Direct WhatsApp Inquiry Form */}
      <section className="border-t border-slate-200 bg-[#F4F6F8] py-14">
        <div className="mx-auto max-w-3xl px-4">
          <form
            onSubmit={handleQuickWhatsApp}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-hospital-sm sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-[#15803D]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#0B2545] sm:text-xl">
                  {lang === 'hi'
                    ? 'सीधे व्हाट्सएप पर संदेश भेजें'
                    : 'Send a Direct WhatsApp Inquiry'}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === 'hi'
                    ? 'आपका संदेश सीधे अस्पताल के व्हाट्सएप (9325801907) पर खुलेगा।'
                    : 'Opens directly on our reception WhatsApp desk (+91 9325801907).'}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
              />
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                }
                placeholder={lang === 'hi' ? 'मोबाइल नंबर *' : '10-digit Mobile Number *'}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#0E5A8A] focus:outline-none"
              />
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'अपना सवाल या समस्या लिखें...'
                    : 'Write your question or inquiry...'
                }
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#0E5A8A] focus:outline-none sm:col-span-2"
              />
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#166534]"
              >
                <Send className="h-4 w-4" />
                {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send on WhatsApp'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
