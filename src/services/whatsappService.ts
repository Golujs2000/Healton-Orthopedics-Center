import type { Appointment, Language, TimeSlot, VisitType } from '../types/clinic';

export function formatIndianPhoneForWa(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) return digits;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildBookingWhatsAppMessage(
  apt: Appointment,
  lang: Language = 'en'
): string {
  if (lang === 'hi') {
    return [
      `*नमस्ते हिल्टन ऑर्थोपेडिक्स सेंटर (मनीगाछी)*`,
      `मुझे डॉक्टर से परामर्श के लिए समय बुक करना है:`,
      ``,
      `*टोकन आईडी:* ${apt.tokenNumber}`,
      `*मरीज का नाम:* ${apt.patientName}`,
      `*मोबाइल नंबर:* ${apt.phone}`,
      `*उम्र / लिंग:* ${apt.age} वर्ष / ${apt.gender}`,
      `*विभाग:* ${apt.departmentName}`,
      `*पसंदीदा तिथि:* ${apt.preferredDate}`,
      `*समय स्लॉट:* ${apt.timeSlot}`,
      `*विजिट प्रकार:* ${apt.visitType}`,
      `*समस्या / लक्षण:* ${apt.symptoms || 'सामान्य परामर्श'}`,
      ``,
      `कृपया परामर्श समय कन्फर्म करें। धन्यवाद!`,
    ].join('\n');
  }

  return [
    `*Hello Healton Orthopedics Center (Manigachhi)*`,
    `I would like to book an appointment:`,
    ``,
    `*Token ID:* ${apt.tokenNumber}`,
    `*Patient Name:* ${apt.patientName}`,
    `*Mobile:* ${apt.phone}`,
    `*Age / Gender:* ${apt.age} yrs / ${apt.gender}`,
    `*Department:* ${apt.departmentName}`,
    `*Preferred Date:* ${apt.preferredDate}`,
    `*Time Slot:* ${apt.timeSlot}`,
    `*Visit Type:* ${apt.visitType}`,
    `*Symptoms / Note:* ${apt.symptoms || 'General Consultation'}`,
    ``,
    `Please confirm my appointment slot. Thank you!`,
  ].join('\n');
}

export function getWhatsAppBookingUrl(
  apt: Appointment,
  lang: Language = 'en'
): string {
  const target = formatIndianPhoneForWa(apt.whatsappTarget || '9325801907');
  const text = encodeURIComponent(buildBookingWhatsAppMessage(apt, lang));
  return `https://wa.me/${target}?text=${text}`;
}

export function getPatientConfirmationWhatsAppUrl(apt: Appointment): string {
  const target = formatIndianPhoneForWa(apt.phone);
  const msg = [
    `*Healton Orthopedics Center — Appointment Update*`,
    `Hello ${apt.patientName},`,
    `Your appointment (${apt.tokenNumber}) for *${apt.departmentName}* on *${apt.preferredDate}* (${apt.timeSlot}) is currently marked as: *${apt.status}*.`,
    ``,
    `Address: Mithila Chowk, Opp. Saraswati Vidya Mandir, Manigachhi, Bihar 847422`,
    `Helpline: 9325801907 / 9661772013`,
  ].join('\n');
  return `https://wa.me/${target}?text=${encodeURIComponent(msg)}`;
}

/**
 * Parses a pasted WhatsApp booking message (English or Hindi) into an Appointment object
 * so clinic staff on Firebase Hosting can import remote patient bookings into their local JSON file in 1 click.
 */
export function parseWhatsAppBookingText(rawText: string): Partial<Appointment> {
  const lines = rawText.split(/\r?\n/).map((l) => l.trim());

  const extractField = (labels: string[]): string => {
    for (const line of lines) {
      const cleaned = line.replace(/\*/g, '');
      for (const label of labels) {
        const idx = cleaned.toLowerCase().indexOf(label.toLowerCase());
        if (idx !== -1) {
          const after = cleaned.slice(idx + label.length).replace(/^[:\-\s]+/, '').trim();
          if (after) return after;
        }
      }
    }
    return '';
  };

  const tokenNumber = extractField(['Token ID', 'टोकन आईडी']);
  const patientName = extractField(['Patient Name', 'मरीज का नाम', 'Name']);
  const phoneRaw = extractField(['Mobile', 'मोबाइल नंबर', 'Phone']);
  const phone = phoneRaw.replace(/\D/g, '').slice(-10);
  const ageGender = extractField(['Age / Gender', 'उम्र / लिंग']);
  const departmentName = extractField(['Department', 'विभाग']);
  const preferredDate = extractField(['Preferred Date', 'पसंदीदा तिथि']);
  const timeSlotRaw = extractField(['Time Slot', 'समय स्लॉट']);
  const visitTypeRaw = extractField(['Visit Type', 'विजिट प्रकार']);
  const symptoms = extractField(['Symptoms / Note', 'समस्या / लक्षण', 'Symptoms']);

  let age = '';
  let gender: 'Male' | 'Female' | 'Other' = 'Male';
  if (ageGender) {
    const ageMatch = ageGender.match(/\d+/);
    if (ageMatch) age = ageMatch[0];
    if (/female|महिला/i.test(ageGender)) gender = 'Female';
    else if (/other|अन्य/i.test(ageGender)) gender = 'Other';
  }

  let timeSlot: TimeSlot = 'Morning (9:00 AM - 1:00 PM)';
  if (/afternoon|1:00 PM/i.test(timeSlotRaw)) {
    timeSlot = 'Afternoon (1:00 PM - 5:00 PM)';
  } else if (/evening|5:00 PM/i.test(timeSlotRaw)) {
    timeSlot = 'Evening (5:00 PM - 8:00 PM)';
  }

  let visitType: VisitType = 'New Consultation';
  if (/follow/i.test(visitTypeRaw)) visitType = 'Follow-up';
  else if (/lab|x-ray/i.test(visitTypeRaw)) visitType = 'Lab / X-Ray Test';
  else if (/physio/i.test(visitTypeRaw)) visitType = 'Physiotherapy';

  return {
    tokenNumber: tokenNumber || undefined,
    patientName: patientName || 'Walk-In / WhatsApp Patient',
    phone: phone || '',
    age: age || '30',
    gender,
    departmentName: departmentName || 'Orthopedics, Joint & Spine Care',
    preferredDate:
      /^\d{4}-\d{2}-\d{2}$/.test(preferredDate)
        ? preferredDate
        : new Date().toISOString().slice(0, 10),
    timeSlot,
    visitType,
    symptoms,
  };
}
