import { Worker } from '@/types/worker';
import * as XLSX from 'xlsx';

export function exportScheduleToExcel(workers: Worker[]) {
  // Prepare worksheet data: header + rows
  const wsData = [
    ['Worker Name', 'Division', 'Rest Days (YYYY-MM-DD)'],
    ...workers.map((w) => [
      w.name,
      w.division,
      w.preferredRestDays
        .map((d) => d.toISOString().split('T')[0])
        .sort()
        .join(', '),
    ]),
  ];

  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Schedule');

  // Write to binary string
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

  // Create a blob and trigger download
  const blob = new Blob([wbout], { type: 'application/octet-stream' });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'rest_schedule.xlsx';
  a.click();
  window.URL.revokeObjectURL(url);
}
