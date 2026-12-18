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

      {/* Page Header */}
      <div className="border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-teal-50/50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <span className="inline-block rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-semibold text-sky-700">
            {lang === 'hi' ? 'संपर्क एवं पता' : 'Contact & Helpdesk'}
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {lang === 'hi'
              ? 'हिल्टन ऑर्थोपेडिक्स सेंटर से संपर्क करें'
              : 'Contact Healton Orthopedics Center'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {lang === 'hi'
              ? 'ओपीडी समय, डॉक्टर परामर्श, एक्स-रे या डॉ लाल पैथलैब्स जाँच के लिए कॉल करें या सीधे व्हाट्सएप संदेश भेजें।'
              : 'Call our helpline, visit our Manigachhi clinic, or send a direct WhatsApp inquiry for OPD timings and diagnostic tests.'}
          </p>
        </div>
      </div>

      {/* Contact Info + Map */}
      <ContactMapSection />

      {/* Quick WhatsApp Inquiry Form */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <form
            onSubmit={handleQuickWhatsApp}
            className="rounded-2xl border border-slate-200 bg-sky-50/40 p-6 shadow-2xs sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <MessageCircle className="h-6 w-6 text-green-600" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                {lang === 'hi'
                  ? 'सीधे व्हाट्सएप पर संदेश भेजें'
                  : 'Send a Direct WhatsApp Inquiry'}
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {lang === 'hi'
                ? 'यह फॉर्म आपका संदेश सीधे क्लिनिक के व्हाट्सएप (9325801907) पर खोलेगा।'
                : 'Opens your message directly on our clinic WhatsApp desk (+91 9325801907).'}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder={lang === 'hi' ? 'मोबाइल नंबर *' : '10-digit Mobile Number *'}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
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
                className="sm:col-span-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700"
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
