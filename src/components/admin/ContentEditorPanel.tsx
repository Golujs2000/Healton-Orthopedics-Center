import { useState } from 'react';
import { Check, Save } from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';

export function ContentEditorPanel() {
  const { store, updateConfig, toggleServiceActive } = useClinicStore();
  const [savedNotice, setSavedNotice] = useState(false);

  const [phone1, setPhone1] = useState(store?.config.phones[0] || '');
  const [phone2, setPhone2] = useState(store?.config.phones[1] || '');
  const [email, setEmail] = useState(store?.config.email || '');
  const [addressEn, setAddressEn] = useState(store?.config.address.en || '');
  const [addressHi, setAddressHi] = useState(store?.config.address.hi || '');
  const [opdEn, setOpdEn] = useState(store?.config.opdHours.en || '');
  const [opdHi, setOpdHi] = useState(store?.config.opdHours.hi || '');
  const [bannerEnabled, setBannerEnabled] = useState(
    store?.config.announcementEnabled ?? true
  );
  const [bannerEn, setBannerEn] = useState(store?.config.announcementText.en || '');
  const [bannerHi, setBannerHi] = useState(store?.config.announcementText.hi || '');
  const [facebookUrl, setFacebookUrl] = useState(
    store?.config.socialLinks?.facebook ||
      'https://www.facebook.com/profile.php?id=61597988901064'
  );
  const [instagramUrl, setInstagramUrl] = useState(
    store?.config.socialLinks?.instagram ||
      'https://www.instagram.com/healtonhospital/'
  );

  if (!store) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const phones = [phone1.trim(), phone2.trim()].filter(Boolean);
    await updateConfig({
      phones,
      whatsappNumbers: phones,
      email: email.trim(),
      address: { en: addressEn.trim(), hi: addressHi.trim() },
      opdHours: { en: opdEn.trim(), hi: opdHi.trim() },
      socialLinks: {
        facebook: facebookUrl.trim(),
        instagram: instagramUrl.trim(),
      },
      announcementEnabled: bannerEnabled,
      announcementText: { en: bannerEn.trim(), hi: bannerHi.trim() },
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Clinic Contact, OPD Hours &amp; Bilingual Announcement
          </h3>
          {savedNotice && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 border border-green-200">
              <Check className="h-3.5 w-3.5" />
              Saved to Local File
            </span>
          )}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Primary Phone / WhatsApp
            </label>
            <input
              type="text"
              value={phone1}
              onChange={(e) => setPhone1(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Secondary Phone / WhatsApp
            </label>
            <input
              type="text"
              value={phone2}
              onChange={(e) => setPhone2(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Clinic Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Address (English)
            </label>
            <input
              type="text"
              value={addressEn}
              onChange={(e) => setAddressEn(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Address (हिंदी)
            </label>
            <input
              type="text"
              value={addressHi}
              onChange={(e) => setAddressHi(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              OPD Hours (English)
            </label>
            <input
              type="text"
              value={opdEn}
              onChange={(e) => setOpdEn(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              OPD Hours (हिंदी)
            </label>
            <input
              type="text"
              value={opdHi}
              onChange={(e) => setOpdHi(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Official Facebook URL
            </label>
            <input
              type="url"
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Official Instagram URL
            </label>
            <input
              type="url"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-800">
            <input
              type="checkbox"
              checked={bannerEnabled}
              onChange={(e) => setBannerEnabled(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600"
            />
            Show Top Announcement Banner
          </label>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={bannerEn}
              onChange={(e) => setBannerEn(e.target.value)}
              placeholder="English announcement"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
            />
            <input
              type="text"
              value={bannerHi}
              onChange={(e) => setBannerHi(e.target.value)}
              placeholder="हिंदी सूचना"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-sky-700"
          >
            <Save className="h-4 w-4" />
            Save Clinic Settings
          </button>
        </div>
      </form>

      {/* Department Visibility Toggles */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Active Departments &amp; Specialties ({store.services.length})
        </h3>
        <div className="mt-4 divide-y divide-slate-100">
          {store.services.map((s) => (
            <div
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <div className="text-sm font-bold text-slate-900">{s.name.en}</div>
                <div className="text-xs text-slate-500">{s.name.hi}</div>
              </div>
              <button
                type="button"
                onClick={() => toggleServiceActive(s.id)}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition ${
                  s.active
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                }`}
              >
                {s.active ? 'Visible on Site' : 'Hidden'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
