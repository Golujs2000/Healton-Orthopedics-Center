import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  Appointment,
  AppointmentStatus,
  ClinicConfig,
  ClinicDataStore,
  DepartmentService,
} from '../types/clinic';
import defaultSeedStore from '../data/seedStore.json';
import {
  connectNewLocalJsonFile,
  disconnectLocalJsonFile,
  downloadStoreAsJsonFile,
  type FileStoreStatus,
  loadInitialStore,
  openAndLinkLocalJsonFile,
  persistStore,
  supportsFileSystemAccess,
} from '../services/localFileStore';

interface CreateAppointmentInput {
  patientName: string;
  phone: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  departmentId: string;
  departmentName: string;
  preferredDate: string;
  timeSlot: Appointment['timeSlot'];
  visitType: Appointment['visitType'];
  symptoms: string;
  whatsappTarget: string;
  source?: Appointment['source'];
  status?: AppointmentStatus;
  tokenNumber?: string;
}

interface ClinicStoreContextValue {
  store: ClinicDataStore | null;
  loading: boolean;
  fileStatus: FileStoreStatus;
  addAppointment: (input: CreateAppointmentInput) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  updateConfig: (patch: Partial<ClinicConfig>) => Promise<void>;
  upsertService: (service: DepartmentService) => Promise<void>;
  toggleServiceActive: (id: string) => Promise<void>;
  connectNewFile: () => Promise<void>;
  openExistingFile: () => Promise<void>;
  unlinkFile: () => Promise<void>;
  exportJsonBackup: () => void;
  importJsonStore: (parsed: ClinicDataStore) => Promise<void>;
}

const ClinicStoreContext = createContext<ClinicStoreContextValue | null>(null);

function generateTokenNumber(existingCount: number): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const seq = String(101 + existingCount).padStart(3, '0');
  return `HOC-${y}${m}${d}-${seq}`;
}

export function ClinicStoreProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<ClinicDataStore | null>(
    () => defaultSeedStore as unknown as ClinicDataStore
  );
  const [loading, setLoading] = useState(false);
  const [fileStatus, setFileStatus] = useState<FileStoreStatus>({
    mode: 'browser-storage',
    linkedFileName: null,
    lastSavedAt: null,
    supportsFilePicker: supportsFileSystemAccess(),
  });

  useEffect(() => {
    let active = true;
    loadInitialStore()
      .then(({ store: loaded, status }) => {
        if (!active) return;
        setStore(loaded);
        setFileStatus(status);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Store initialization error:', err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const commitStore = async (nextStore: ClinicDataStore) => {
    setStore(nextStore);
    const status = await persistStore(nextStore);
    setFileStatus(status);
  };

  const addAppointment = async (
    input: CreateAppointmentInput
  ): Promise<Appointment> => {
    if (!store) throw new Error('Store not loaded');
    const now = new Date().toISOString();
    const apt: Appointment = {
      id: `apt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      tokenNumber:
        input.tokenNumber?.trim() ||
        generateTokenNumber(store.appointments.length),
      patientName: input.patientName.trim(),
      phone: input.phone.replace(/\D/g, '').slice(-10),
      age: input.age.trim(),
      gender: input.gender,
      departmentId: input.departmentId,
      departmentName: input.departmentName,
      preferredDate: input.preferredDate,
      timeSlot: input.timeSlot,
      visitType: input.visitType,
      symptoms: input.symptoms.trim(),
      whatsappTarget: input.whatsappTarget || store.config.whatsappNumbers[0] || '9325801907',
      status: input.status ?? 'Pending',
      source: input.source ?? 'Web-WhatsApp',
      createdAt: now,
      updatedAt: now,
    };

    const nextStore: ClinicDataStore = {
      ...store,
      appointments: [apt, ...store.appointments],
    };
    await commitStore(nextStore);
    return apt;
  };

  const updateAppointmentStatus = async (
    id: string,
    status: AppointmentStatus
  ) => {
    if (!store) return;
    const nextStore: ClinicDataStore = {
      ...store,
      appointments: store.appointments.map((a) =>
        a.id === id ? { ...a, status, updatedAt: new Date().toISOString() } : a
      ),
    };
    await commitStore(nextStore);
  };

  const deleteAppointment = async (id: string) => {
    if (!store) return;
    const nextStore: ClinicDataStore = {
      ...store,
      appointments: store.appointments.filter((a) => a.id !== id),
    };
    await commitStore(nextStore);
  };

  const updateConfig = async (patch: Partial<ClinicConfig>) => {
    if (!store) return;
    const nextStore: ClinicDataStore = {
      ...store,
      config: { ...store.config, ...patch },
    };
    await commitStore(nextStore);
  };

  const upsertService = async (service: DepartmentService) => {
    if (!store) return;
    const exists = store.services.some((s) => s.id === service.id);
    const nextServices = exists
      ? store.services.map((s) => (s.id === service.id ? service : s))
      : [...store.services, service];
    await commitStore({ ...store, services: nextServices });
  };

  const toggleServiceActive = async (id: string) => {
    if (!store) return;
    const nextServices = store.services.map((s) =>
      s.id === id ? { ...s, active: !s.active } : s
    );
    await commitStore({ ...store, services: nextServices });
  };

  const connectNewFile = async () => {
    if (!store) return;
    const status = await connectNewLocalJsonFile(store);
    setFileStatus(status);
  };

  const openExistingFile = async () => {
    const { store: loaded, status } = await openAndLinkLocalJsonFile();
    setStore(loaded);
    setFileStatus(status);
  };

  const unlinkFile = async () => {
    await disconnectLocalJsonFile();
    setFileStatus((prev) => ({
      ...prev,
      mode: 'browser-storage',
      linkedFileName: null,
    }));
  };

  const exportJsonBackup = () => {
    if (!store) return;
    downloadStoreAsJsonFile(store);
  };

  const importJsonStore = async (parsed: ClinicDataStore) => {
    await commitStore(parsed);
  };

  return (
    <ClinicStoreContext.Provider
      value={{
        store,
        loading,
        fileStatus,
        addAppointment,
        updateAppointmentStatus,
        deleteAppointment,
        updateConfig,
        upsertService,
        toggleServiceActive,
        connectNewFile,
        openExistingFile,
        unlinkFile,
        exportJsonBackup,
        importJsonStore,
      }}
    >
      {children}
    </ClinicStoreContext.Provider>
  );
}

export function useClinicStore(): ClinicStoreContextValue {
  const ctx = useContext(ClinicStoreContext);
  if (!ctx) throw new Error('useClinicStore must be used within ClinicStoreProvider');
  return ctx;
}
