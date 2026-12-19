export type Language = 'en' | 'hi';

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
export type VisitType = 'New Consultation' | 'Follow-up' | 'Lab / X-Ray Test' | 'Physiotherapy';
export type TimeSlot = 'Morning (9:00 AM - 1:00 PM)' | 'Afternoon (1:00 PM - 5:00 PM)' | 'Evening (5:00 PM - 8:00 PM)';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface DepartmentService {
  id: string;
  name: LocalizedText;
  shortTag: LocalizedText;
  description: LocalizedText;
  highlights: {
    en: string[];
    hi: string[];
  };
  icon: string;
  accentColor: 'sky' | 'teal' | 'rose' | 'amber' | 'indigo' | 'emerald' | 'violet';
  doctorName?: LocalizedText;
  opdSchedule?: LocalizedText;
  active: boolean;
}

export interface DoctorProfile {
  id: string;
  name: LocalizedText;
  qualifications: LocalizedText;
  role: LocalizedText;
  specializations: LocalizedText;
  bio: LocalizedText;
  photo: string;
  opdHours: LocalizedText;
  isLead: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  category: 'clinic' | 'interior' | 'camp';
  caption: LocalizedText;
}

export interface Appointment {
  id: string;
  tokenNumber: string;
  patientName: string;
  phone: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  departmentId: string;
  departmentName: string;
  preferredDate: string; // YYYY-MM-DD
  timeSlot: TimeSlot;
  visitType: VisitType;
  symptoms: string;
  whatsappTarget: string;
  status: AppointmentStatus;
  source: 'Web-WhatsApp' | 'Walk-In' | 'WhatsApp-Import';
  createdAt: string;
  updatedAt: string;
}

export interface ClinicConfig {
  clinicName: LocalizedText;
  subTitle: LocalizedText;
  address: LocalizedText;
  phones: string[];
  whatsappNumbers: string[];
  email: string;
  opdHours: LocalizedText;
  socialLinks?: {
    facebook: string;
    instagram: string;
  };
  announcementEnabled: boolean;
  announcementText: LocalizedText;
  adminPin: string;
}

export interface ClinicDataStore {
  version: number;
  updatedAt: string;
  config: ClinicConfig;
  doctors: DoctorProfile[];
  services: DepartmentService[];
  gallery: GalleryItem[];
  appointments: Appointment[];
}
