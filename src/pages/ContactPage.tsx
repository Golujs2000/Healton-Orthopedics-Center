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
    <div className="bg-[#F8FAFC]">
      <SeoHead page="contact" />

      {/* Luminous Aurora Header */}
      <div className="bg-hero-aurora border-b border-slate-200/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-block rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Contact & Helpdesk'}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-5xl">
            {lang === 'hi'
              ? 'हिल्टन ऑर्थोपेडिक्स सेंटर से संपर्क करें'
              : 'Contact Healton Orthopedics Center'}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            {lang === 'hi'
              ? 'ओपीडी समय, डॉक्टर परामर्श, एक्स-रे या डॉ लाल पैथलैब्स जाँच के लिए कॉल करें या सीधे व्हाट्सएप संदेश भेजें।'
              : 'Call our helpline, visit our Manigachhi clinic, or send a direct WhatsApp inquiry for OPD timings and diagnostic tests.'}
          </p>
        </div>
      </div>

      {/* Contact Info + Map */}
      <ContactMapSection />

      {/* Quick WhatsApp Inquiry Form */}
      <section className="border-t border-slate-200/80 bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-3xl px-4">
          <form
            onSubmit={handleQuickWhatsApp}
            className="shadow-soft-xl rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {lang === 'hi'
                    ? 'सीधे व्हाट्सएप पर संदेश भेजें'
                    : 'Send a Direct WhatsApp Inquiry'}
                </h2>
                <p className="text-xs text-slate-500 sm:text-sm">
                  {lang === 'hi'
                    ? 'यह फॉर्म आपका संदेश सीधे क्लिनिक के व्हाट्सएप (9325801907) पर खोलेगा।'
                    : 'Opens your message directly on our clinic WhatsApp desk (+91 9325801907).'}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                className="rounded-xl border border-slate-300 bg-slate-50/40 px-4 py-3 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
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
                className="rounded-xl border border-slate-300 bg-slate-50/40 px-4 py-3 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'अपना प्रश्न या समस्या लिखें...'
                    : 'Write your question or inquiry...'
                }
                className="rounded-xl border border-slate-300 bg-slate-50/40 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none sm:col-span-2"
              />
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700"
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
