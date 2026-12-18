import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FolderOpen,
  HardDrive,
  KeyRound,
  Save,
  Unlink,
  Upload,
} from 'lucide-react';
import { useClinicStore } from '../../context/ClinicStoreContext';
import { exportAppointmentsToCsv } from '../../services/csvExport';
import type { ClinicDataStore } from '../../types/clinic';

export function FileStorePanel() {
  const {
    store,
    fileStatus,
    connectNewFile,
    openExistingFile,
    unlinkFile,
    exportJsonBackup,
    importJsonStore,
    updateConfig,
  } = useClinicStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const [newPin, setNewPin] = useState('');

  if (!store) return null;

  const handleConnectNew = async () => {
    try {
      await connectNewFile();
      setMessage('Connected! All appointments and edits now auto-save directly to your local JSON file.');
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setMessage('Could not connect file: ' + (err as Error).message);
      }
    }
  };

  const handleOpenExisting = async () => {
    try {
      await openExistingFile();
      setMessage('Loaded and linked existing local JSON file for automatic saving.');
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setMessage('Failed to open file: ' + (err as Error).message);
      }
    }
  };

  const handleLegacyImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as ClinicDataStore;
        if (!parsed.config || !Array.isArray(parsed.appointments)) {
          setMessage('Invalid Healton JSON backup file.');
          return;
        }
        await importJsonStore(parsed);
        setMessage(`Imported ${parsed.appointments.length} appointments from ${file.name}.`);
      } catch {
        setMessage('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePinSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.trim().length < 4) {
      setMessage('Admin PIN must be at least 4 characters.');
      return;
    }
    await updateConfig({ adminPin: newPin.trim() });
    setNewPin('');
    setMessage('Admin PIN updated and saved to local store.');
  };

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-200">
              <HardDrive className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Local File Data Store Status
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Mode:{' '}
                <span className="font-bold text-sky-700">
                  {fileStatus.mode === 'disk-api'
                    ? 'Clinic PC Local Disk (./data/*.json)'
                    : fileStatus.mode === 'local-file-handle'
                    ? 'Direct Local Disk File (Auto-Sync Active)'
                    : 'Browser LocalStorage (Offline Ready)'}
                </span>
              </p>
              {fileStatus.linkedFileName && (
                <p className="mt-0.5 text-xs font-medium text-teal-700">
                  Active File: {fileStatus.linkedFileName}
                </p>
              )}
              {fileStatus.lastSavedAt && (
                <p className="mt-0.5 text-xs text-slate-500">
                  Last saved: {new Date(fileStatus.lastSavedAt).toLocaleString()}
                </p>
              )}
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
            <CheckCircle2 className="h-4 w-4" />
            {store.appointments.length} Records Stored
          </span>
        </div>

        {message && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-800">
            {message}
          </div>
        )}

        {/* Direct Local File Connection (Works on Firebase Hosting in Chrome/Edge) */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <h4 className="text-sm font-bold text-slate-900">
            1. Direct Local File Auto-Sync (Recommended on Clinic Desktop Chrome/Edge)
          </h4>
          <p className="mt-1 text-xs text-slate-600">
            Link a real <code>healton-clinic-data.json</code> file on your computer. Every
            appointment and clinic edit will automatically write straight to that file on disk — even
            when opened from Firebase Hosting.
          </p>

          <div className="mt-3 flex flex-wrap gap-2.5">
            {fileStatus.supportsFilePicker ? (
              <>
                <button
                  type="button"
                  onClick={handleConnectNew}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-700"
                >
                  <Save className="h-4 w-4" />
                  Create &amp; Link New .json File
                </button>
                <button
                  type="button"
                  onClick={handleOpenExisting}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <FolderOpen className="h-4 w-4 text-sky-600" />
                  Open &amp; Link Existing .json File
                </button>
                {fileStatus.mode === 'local-file-handle' && (
                  <button
                    type="button"
                    onClick={unlinkFile}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    <Unlink className="h-4 w-4" />
                    Unlink File
                  </button>
                )}
              </>
            ) : (
              <p className="text-xs font-medium text-amber-700">
                Your current browser does not support direct File System Access. Use Download / Import
                JSON below.
              </p>
            )}
          </div>
        </div>

        {/* Manual Export / Import */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <h4 className="text-sm font-bold text-slate-900">
            2. Export &amp; Import Backups (Excel CSV &amp; JSON)
          </h4>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => exportAppointmentsToCsv(store.appointments)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
            >
              <FileSpreadsheet className="h-4 w-4" />
              Export Appointments (.csv / Excel)
            </button>
            <button
              type="button"
              onClick={exportJsonBackup}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4 text-sky-600" />
              Download Full Backup (.json)
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Upload className="h-4 w-4 text-sky-600" />
              Import / Restore (.json)
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleLegacyImport}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Admin PIN Change */}
      <form
        onSubmit={handlePinSave}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
      >
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-sky-600" />
          <h3 className="font-display text-base font-bold text-slate-900">
            Change Admin PIN
          </h3>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input
            type="password"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value)}
            placeholder="Enter new PIN (min 4 chars)"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700"
          >
            Update PIN
          </button>
        </div>
      </form>
    </div>
  );
}
