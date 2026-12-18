import type { Appointment } from '../types/clinic';

function escapeCsv(val: string): string {
  const s = String(val ?? '').replace(/"/g, '""');
  return `"${s}"`;
}

export function exportAppointmentsToCsv(appointments: Appointment[]): void {
  const headers = [
    'Token ID',
    'Patient Name',
    'Phone',
    'Age',
    'Gender',
    'Department',
    'Preferred Date',
    'Time Slot',
    'Visit Type',
    'Symptoms',
    'Status',
    'Source',
    'Created At',
  ];

  const rows = appointments.map((a) => [
    a.tokenNumber,
    a.patientName,
    a.phone,
    a.age,
    a.gender,
    a.departmentName,
    a.preferredDate,
    a.timeSlot,
    a.visitType,
    a.symptoms,
    a.status,
    a.source,
    a.createdAt,
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `healton-appointments-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
