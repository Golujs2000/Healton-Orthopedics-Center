import type { ClinicDataStore } from '../types/clinic';

const LS_KEY = 'healton_clinic_store_v1';
const IDB_NAME = 'healton_file_handles_db';
const IDB_STORE = 'handles';
const IDB_HANDLE_KEY = 'primary_json_file';

const DEFAULT_SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/profile.php?id=61597988901064',
  instagram: 'https://www.instagram.com/healtonhospital/',
};

function sanitizeStore(
  rawStore: ClinicDataStore,
  seed?: ClinicDataStore
): ClinicDataStore {
  const baseServices = Array.isArray(rawStore.services)
    ? rawStore.services
    : seed?.services ?? [];
  const filteredServices = baseServices.filter(
    (s) => s.id.toLowerCase() !== 'urology' && !/urology|यूरोलॉजी/i.test(s.name?.en || '')
  );

  // If upgrading from v1 cached browser store, also ensure updated v2 copy defaults when missing
  const config = {
    ...(seed?.config ?? {}),
    ...rawStore.config,
    socialLinks: {
      facebook:
        rawStore.config?.socialLinks?.facebook || DEFAULT_SOCIAL_LINKS.facebook,
      instagram:
        rawStore.config?.socialLinks?.instagram || DEFAULT_SOCIAL_LINKS.instagram,
    },
  };

  return {
    ...(seed ?? {}),
    ...rawStore,
    version: Math.max(rawStore.version ?? 1, seed?.version ?? 2),
    config,
    services: filteredServices.length > 0 ? filteredServices : (seed?.services ?? []),
    appointments: Array.isArray(rawStore.appointments) ? rawStore.appointments : [],
  };
}

export type StorageMode = 'disk-api' | 'local-file-handle' | 'browser-storage';

export interface FileStoreStatus {
  mode: StorageMode;
  linkedFileName: string | null;
  lastSavedAt: string | null;
  supportsFilePicker: boolean;
}

// ---------- IndexedDB helper for FileSystemFileHandle persistence ----------
function openHandleDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(IDB_STORE)) {
        req.result.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveFileHandleToIdb(handle: FileSystemFileHandle | null): Promise<void> {
  try {
    const db = await openHandleDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      if (handle) {
        store.put(handle, IDB_HANDLE_KEY);
      } else {
        store.delete(IDB_HANDLE_KEY);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore IDB errors in restricted/private mode
  }
}

async function getSavedFileHandle(): Promise<FileSystemFileHandle | null> {
  try {
    const db = await openHandleDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_HANDLE_KEY);
      req.onsuccess = () => resolve((req.result as FileSystemFileHandle) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

let cachedFileHandle: FileSystemFileHandle | null = null;
let viteDiskApiAvailable: boolean | null = null;

export function supportsFileSystemAccess(): boolean {
  return (
    typeof window !== 'undefined' &&
    ('showSaveFilePicker' in window || 'showOpenFilePicker' in window)
  );
}

async function fetchSeedStore(): Promise<ClinicDataStore> {
  const res = await fetch('/data/seed-store.json');
  if (!res.ok) {
    throw new Error('Failed to load seed-store.json');
  }
  return (await res.json()) as ClinicDataStore;
}

async function tryReadFromViteDiskApi(): Promise<ClinicDataStore | null> {
  try {
    const res = await fetch('/api/local-db');
    if (!res.ok) {
      viteDiskApiAvailable = false;
      return null;
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      viteDiskApiAvailable = false;
      return null;
    }
    const json = await res.json();
    viteDiskApiAvailable = Boolean(json.available);
    if (json.exists && json.data && json.data.config) {
      return json.data as ClinicDataStore;
    }
    return null;
  } catch {
    viteDiskApiAvailable = false;
    return null;
  }
}

async function tryWriteToViteDiskApi(store: ClinicDataStore): Promise<boolean> {
  if (viteDiskApiAvailable === false) return false;
  try {
    const res = await fetch('/api/local-db', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(store),
    });
    if (res.ok) {
      viteDiskApiAvailable = true;
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function writeToFileHandle(
  handle: FileSystemFileHandle,
  store: ClinicDataStore
): Promise<boolean> {
  try {
    // @ts-expect-error FileSystemFileHandle.queryPermission exists in Chromium
    const perm = await handle.queryPermission?.({ mode: 'readwrite' });
    if (perm && perm !== 'granted') {
      // @ts-expect-error FileSystemFileHandle.requestPermission exists in Chromium
      const req = await handle.requestPermission?.({ mode: 'readwrite' });
      if (req !== 'granted') return false;
    }
    const writable = await handle.createWritable();
    await writable.write(JSON.stringify(store, null, 2));
    await writable.close();
    return true;
  } catch {
    return false;
  }
}

export async function loadInitialStore(): Promise<{
  store: ClinicDataStore;
  status: FileStoreStatus;
}> {
  const seed = await fetchSeedStore();

  // 1. Try Vite local disk API (active during local clinic PC `npm run dev`)
  const diskData = await tryReadFromViteDiskApi();
  if (diskData) {
    const clean = sanitizeStore(diskData, seed);
    localStorage.setItem(LS_KEY, JSON.stringify(clean));
    return {
      store: clean,
      status: {
        mode: 'disk-api',
        linkedFileName: 'data/clinic-store.json + data/appointments.json',
        lastSavedAt: clean.updatedAt ?? null,
        supportsFilePicker: supportsFileSystemAccess(),
      },
    };
  }

  // 2. Check if user previously linked a local .json file via File System Access API
  cachedFileHandle = await getSavedFileHandle();
  if (cachedFileHandle) {
    try {
      // @ts-expect-error queryPermission in Chromium
      const perm = await cachedFileHandle.queryPermission?.({ mode: 'readwrite' });
      if (perm === 'granted') {
        const file = await cachedFileHandle.getFile();
        const text = await file.text();
        const parsed = JSON.parse(text) as ClinicDataStore;
        if (parsed && parsed.config) {
          const clean = sanitizeStore(parsed, seed);
          localStorage.setItem(LS_KEY, JSON.stringify(clean));
          return {
            store: clean,
            status: {
              mode: 'local-file-handle',
              linkedFileName: cachedFileHandle.name,
              lastSavedAt: clean.updatedAt ?? null,
              supportsFilePicker: supportsFileSystemAccess(),
            },
          };
        }
      }
    } catch {
      // Fall back to localStorage below
    }
  }

  // 3. Browser localStorage fallback (always available on Firebase Hosting)
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as ClinicDataStore;
      if (parsed && parsed.config) {
        const merged = sanitizeStore(parsed, seed);
        if (parsed.version !== seed.version) {
          merged.services = seed.services;
          merged.config = {
            ...seed.config,
            phones: parsed.config.phones || seed.config.phones,
            whatsappNumbers:
              parsed.config.whatsappNumbers || seed.config.whatsappNumbers,
            email: parsed.config.email || seed.config.email,
            adminPin: parsed.config.adminPin || seed.config.adminPin,
            socialLinks: merged.config.socialLinks,
          };
          localStorage.setItem(LS_KEY, JSON.stringify(merged));
        }
        if (viteDiskApiAvailable) {
          void tryWriteToViteDiskApi(merged);
        }
        return {
          store: merged,
          status: {
            mode: viteDiskApiAvailable ? 'disk-api' : 'browser-storage',
            linkedFileName: viteDiskApiAvailable
              ? 'data/clinic-store.json + data/appointments.json'
              : cachedFileHandle?.name ?? null,
            lastSavedAt: merged.updatedAt ?? null,
            supportsFilePicker: supportsFileSystemAccess(),
          },
        };
      }
    } catch {
      // ignore corrupted localStorage
    }
  }

  // Initialize first-time storage with seed
  localStorage.setItem(LS_KEY, JSON.stringify(seed));
  if (viteDiskApiAvailable) {
    await tryWriteToViteDiskApi(seed);
  }
  return {
    store: seed,
    status: {
      mode: viteDiskApiAvailable ? 'disk-api' : 'browser-storage',
      linkedFileName: viteDiskApiAvailable
        ? 'data/clinic-store.json + data/appointments.json'
        : null,
      lastSavedAt: seed.updatedAt,
      supportsFilePicker: supportsFileSystemAccess(),
    },
  };
}

export async function persistStore(store: ClinicDataStore): Promise<FileStoreStatus> {
  const updated: ClinicDataStore = {
    ...store,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(LS_KEY, JSON.stringify(updated));

  // Sync to local Vite disk API if running locally
  const diskOk = await tryWriteToViteDiskApi(updated);
  if (diskOk) {
    return {
      mode: 'disk-api',
      linkedFileName: 'data/clinic-store.json + data/appointments.json',
      lastSavedAt: updated.updatedAt,
      supportsFilePicker: supportsFileSystemAccess(),
    };
  }

  // Sync to linked local .json file on disk (works on Firebase Hosting in Chrome/Edge)
  if (cachedFileHandle) {
    const fileOk = await writeToFileHandle(cachedFileHandle, updated);
    if (fileOk) {
      return {
        mode: 'local-file-handle',
        linkedFileName: cachedFileHandle.name,
        lastSavedAt: updated.updatedAt,
        supportsFilePicker: supportsFileSystemAccess(),
      };
    }
  }

  return {
    mode: 'browser-storage',
    linkedFileName: cachedFileHandle?.name ?? null,
    lastSavedAt: updated.updatedAt,
    supportsFilePicker: supportsFileSystemAccess(),
  };
}

/**
 * Prompts the user to create or link a local `.json` file (e.g. `healton-data.json`)
 * and immediately writes the current database into it.
 */
export async function connectNewLocalJsonFile(
  currentStore: ClinicDataStore
): Promise<FileStoreStatus> {
  // @ts-expect-error File System Access API
  const handle: FileSystemFileHandle = await window.showSaveFilePicker({
    suggestedName: 'healton-clinic-data.json',
    types: [
      {
        description: 'Healton Clinic JSON Database',
        accept: { 'application/json': ['.json'] },
      },
    ],
  });
  cachedFileHandle = handle;
  await saveFileHandleToIdb(handle);
  await writeToFileHandle(handle, currentStore);
  return {
    mode: 'local-file-handle',
    linkedFileName: handle.name,
    lastSavedAt: new Date().toISOString(),
    supportsFilePicker: true,
  };
}

/**
 * Prompts the user to open an existing `.json` database file from disk,
 * loads its data, and keeps it linked for auto-saves.
 */
export async function openAndLinkLocalJsonFile(): Promise<{
  store: ClinicDataStore;
  status: FileStoreStatus;
}> {
  // @ts-expect-error File System Access API
  const [handle]: FileSystemFileHandle[] = await window.showOpenFilePicker({
    types: [
      {
        description: 'Healton Clinic JSON Database',
        accept: { 'application/json': ['.json'] },
      },
    ],
    multiple: false,
  });
  const file = await handle.getFile();
  const parsed = JSON.parse(await file.text()) as ClinicDataStore;
  if (!parsed || !parsed.config || !Array.isArray(parsed.appointments)) {
    throw new Error('Invalid Healton Clinic JSON file format.');
  }
  const clean = sanitizeStore(parsed);
  cachedFileHandle = handle;
  await saveFileHandleToIdb(handle);
  localStorage.setItem(LS_KEY, JSON.stringify(clean));
  return {
    store: clean,
    status: {
      mode: 'local-file-handle',
      linkedFileName: handle.name,
      lastSavedAt: clean.updatedAt ?? new Date().toISOString(),
      supportsFilePicker: true,
    },
  };
}

export async function disconnectLocalJsonFile(): Promise<void> {
  cachedFileHandle = null;
  await saveFileHandleToIdb(null);
}

export function downloadStoreAsJsonFile(store: ClinicDataStore): void {
  const dateStr = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(store, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `healton-clinic-backup-${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
