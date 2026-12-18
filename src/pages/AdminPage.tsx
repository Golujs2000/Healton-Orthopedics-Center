import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  HardDrive,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquarePlus,
  Plus,
  Printer,
  Search,
  Settings,
  Trash2,
} from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { useClinicStore } from '../context/ClinicStoreContext';
import { getPatientConfirmationWhatsAppUrl } from '../services/whatsappService';
import { WhatsAppImporterModal } from '../components/admin/WhatsAppImporterModal';
import { FileStorePanel } from '../components/admin/FileStorePanel';
import { ContentEditorPanel } from '../components/admin/ContentEditorPanel';
import type { Appointment, AppointmentStatus, TimeSlot } from '../types/clinic';

export function AdminPage() {
  const {
    store,
    fileStatus,
    addAppointment,
    updateAppointmentStatus,
    deleteAppointment,
  } = useClinicStore();

  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('healton_admin_auth') === '1'
  );
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [tab, setTab] = useState<'appointments' | 'content' | 'storage'>('appointments');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');
  const [dateFilter, setDateFilter] = useState('');

  const [showImporter, setShowImporter] = useState(false);
  const [showWalkIn, setShowWalkIn] = useState(false);

  // Quick Walk-in State
  const [walkName, setWalkName] = useState('');
  const [walkPhone, setWalkPhone] = useState('');
  const [walkAge, setWalkAge] = useState('');
  const [walkGender, setWalkGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [walkDeptId, setWalkDeptId] = useState('orthopedics-spine');
  const [walkDate, setWalkDate] = useState(new Date().toISOString().slice(0, 10));
  const [walkSlot, setWalkSlot] = useState<TimeSlot>('Morning (9:00 AM - 1:00 PM)');

  if (!store) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === store.config.adminPin) {
      sessionStorage.setItem('healton_admin_auth', '1');
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Default clinic PIN is 9325.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('healton_admin_auth');
    setUnlocked(false);
    setPinInput('');
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <SeoHead page="admin" />
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-md"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 border border-sky-200">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-center font-display text-xl font-extrabold text-slate-900">
            Clinic Admin Portal
          </h1>
          <p className="mt-1 text-center text-xs text-slate-600">
            Healton Orthopedics Center • Local File &amp; Appointment Manager
          </p>

          <div className="mt-6">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700">
              Enter Admin PIN
            </label>
            <input
              type="password"
              required
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN (default: 9325)"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
            />
          </div>

          {pinError && (
            <p className="mt-2 text-xs font-semibold text-red-600">{pinError}</p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-sky-600 py-3 text-sm font-bold text-white hover:bg-sky-700"
          >
            Unlock Admin Dashboard
          </button>
        </form>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const totalCount = store.appointments.length;
  const todayCount = store.appointments.filter((a) => a.preferredDate === today).length;
  const pendingCount = store.appointments.filter((a) => a.status === 'Pending').length;
  const completedCount = store.appointments.filter((a) => a.status === 'Completed').length;

  const filteredAppointments = store.appointments.filter((a) => {
    if (statusFilter !== 'All' && a.status !== statusFilter) return false;
    if (dateFilter && a.preferredDate !== dateFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      a.patientName.toLowerCase().includes(q) ||
      a.phone.includes(q) ||
      a.tokenNumber.toLowerCase().includes(q) ||
      a.departmentName.toLowerCase().includes(q)
    );
  });

  const handleWalkInSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkName.trim()) return;
    const dept =
      store.services.find((s) => s.id === walkDeptId) || store.services[0];
    await addAppointment({
      patientName: walkName,
      phone: walkPhone || '0000000000',
      age: walkAge || '30',
      gender: walkGender,
      departmentId: dept.id,
      departmentName: dept.name.en,
      preferredDate: walkDate,
      timeSlot: walkSlot,
      visitType: 'New Consultation',
      symptoms: 'Walk-In OPD Registration',
      whatsappTarget: store.config.whatsappNumbers[0],
      source: 'Walk-In',
      status: 'Confirmed',
    });
    setWalkName('');
    setWalkPhone('');
    setWalkAge('');
    setShowWalkIn(false);
  };

  return (
    <div className="min-h-[85vh] bg-[#F8FAFC] py-8">
      <SeoHead page="admin" />
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Admin Header */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">
              Healton Clinic Admin Dashboard
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-semibold text-sky-700">
                <HardDrive className="h-3.5 w-3.5" />
                {fileStatus.mode === 'disk-api'
                  ? 'Local Disk Auto-Sync (./data/*.json)'
                  : fileStatus.mode === 'local-file-handle'
                  ? `Linked File: ${fileStatus.linkedFileName}`
                  : 'Browser Storage (Click Local File Store to link .json)'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImporter(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-green-700"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Import WhatsApp Booking
            </button>
            <button
              type="button"
              onClick={() => setShowWalkIn((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700"
            >
              <Plus className="h-4 w-4" />
              Add Walk-In
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              Lock
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="no-print mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="text-xs font-bold uppercase text-slate-500">
              Total Appointments
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-slate-900">
              {totalCount}
            </div>
          </div>
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 shadow-2xs">
            <div className="text-xs font-bold uppercase text-sky-700">
              Today&apos;s OPD ({today})
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-sky-900">
              {todayCount}
            </div>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-2xs">
            <div className="text-xs font-bold uppercase text-amber-800">
              Pending Confirmation
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-amber-900">
              {pendingCount}
            </div>
          </div>
          <div className="rounded-2xl border border-green-200 bg-green-50/70 p-4 shadow-2xs">
            <div className="text-xs font-bold uppercase text-green-800">
              Completed Visits
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-green-900">
              {completedCount}
            </div>
          </div>
        </div>

        {/* Walk-In Quick Form */}
        {showWalkIn && (
          <form
            onSubmit={handleWalkInSave}
            className="no-print mt-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-display text-base font-bold text-slate-900">
              Quick Walk-In / Phone Registration
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <input
                type="text"
                required
                value={walkName}
                onChange={(e) => setWalkName(e.target.value)}
                placeholder="Patient Name *"
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
              />
              <input
                type="tel"
                value={walkPhone}
                onChange={(e) => setWalkPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Mobile (10 digits)"
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={walkAge}
                  onChange={(e) => setWalkAge(e.target.value)}
                  placeholder="Age"
                  className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs text-slate-900"
                />
                <select
                  value={walkGender}
                  onChange={(e) => setWalkGender(e.target.value as 'Male' | 'Female' | 'Other')}
                  className="rounded-xl border border-slate-300 px-2 py-2 text-xs text-slate-900"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <select
                value={walkDeptId}
                onChange={(e) => setWalkDeptId(e.target.value)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
              >
                {store.services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name.en}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={walkDate}
                onChange={(e) => setWalkDate(e.target.value)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900"
              />
              <button
                type="submit"
                className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                Save Walk-In
              </button>
            </div>
          </form>
        )}

        {/* Navigation Tabs */}
        <div className="no-print mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setTab('appointments')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'appointments'
                ? 'bg-sky-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Appointments ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => setTab('content')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'content'
                ? 'bg-sky-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Settings className="h-4 w-4" />
            Clinic Info &amp; Departments
          </button>
          <button
            type="button"
            onClick={() => setTab('storage')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'storage'
                ? 'bg-sky-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <HardDrive className="h-4 w-4" />
            Local File Store &amp; Backups
          </button>
        </div>

        {/* Tab 1: Appointments */}
        {tab === 'appointments' && (
          <div className="mt-6">
            <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search patient, mobile, token, or department..."
                  className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'All' | AppointmentStatus)
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <div className="flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-500" />
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="text-xs text-slate-700 focus:outline-none"
                  />
                  {dateFilter && (
                    <button
                      type="button"
                      onClick={() => setDateFilter('')}
                      className="text-[11px] font-bold text-sky-600 hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Register
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Token &amp; Source</th>
                    <th className="px-4 py-3">Patient</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Date &amp; Slot</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="no-print px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                        No appointments match your filter.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((apt: Appointment) => (
                      <tr key={apt.id} className="hover:bg-sky-50/30">
                        <td className="px-4 py-3 align-top">
                          <div className="font-mono font-bold text-sky-700">
                            {apt.tokenNumber}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-500">
                            {apt.source}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <div className="font-bold text-slate-900">
                            {apt.patientName}
                          </div>
                          <div className="text-slate-600">
                            {apt.phone} • {apt.age}y / {apt.gender}
                          </div>
                          {apt.symptoms && (
                            <div className="mt-1 max-w-xs text-[11px] text-slate-500">
                              Note: {apt.symptoms}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 align-top">
                          <div className="font-semibold text-slate-800">
                            {apt.departmentName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {apt.visitType}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <div className="font-semibold text-slate-900">
                            {apt.preferredDate}
                          </div>
                          <div className="text-[11px] text-slate-600">
                            {apt.timeSlot}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <select
                            value={apt.status}
                            onChange={(e) =>
                              updateAppointmentStatus(
                                apt.id,
                                e.target.value as AppointmentStatus
                              )
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-800"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="no-print px-4 py-3 align-top text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {apt.phone && apt.phone !== '0000000000' && (
                              <a
                                href={getPatientConfirmationWhatsAppUrl(apt)}
                                target="_blank"
                                rel="noreferrer"
                                title="Send WhatsApp Status Update to Patient"
                                className="inline-flex items-center gap-1 rounded-lg bg-green-50 px-2.5 py-1.5 text-[11px] font-bold text-green-700 border border-green-200 hover:bg-green-100"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                Reply
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                              title="Mark Completed"
                              className="rounded-lg border border-slate-200 p-1.5 text-teal-600 hover:bg-teal-50"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAppointment(apt.id)}
                              title="Delete Appointment"
                              className="rounded-lg border border-slate-200 p-1.5 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Clinic Content & Departments */}
        {tab === 'content' && (
          <div className="mt-6">
            <ContentEditorPanel />
          </div>
        )}

        {/* Tab 3: Local File Store & Backups */}
        {tab === 'storage' && (
          <div className="mt-6">
            <FileStorePanel />
          </div>
        )}
      </div>

      {showImporter && (
        <WhatsAppImporterModal onClose={() => setShowImporter(false)} />
      )}
    </div>
  );
}
