'use client';

import { useState } from 'react';
import { useWorkers } from '@/context/WorkersContext';
import { autoAssignRestDays } from '@/lib/autoAssignRestDays';
import { exportScheduleToExcel } from '@/lib/exportSchedule';

const generateMonthDays = (year: number, month: number) => {
  const days: Date[] = [];
  const date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
};

const FinalizePage = () => {
  const { workers, setWorkers } = useWorkers();
  const [finalized, setFinalized] = useState(false);

  const handleFinalize = () => {
    const completed = autoAssignRestDays(workers, {
      maxRestDays: 9,
      maxPerDayPerDivision: 1,
      monthDays: generateMonthDays(2025, 7),
    });

    setWorkers(completed);
    setFinalized(true);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Finalize Schedule</h1>
      <button
        onClick={handleFinalize}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Auto-Assign Remaining Days
      </button>

      {finalized && (
        <>
          <div className="mt-6 space-y-4">
            <h2 className="text-xl font-semibold">Finalized Schedule</h2>
            {workers.map((w) => (
              <div key={w.id} className="border p-4 rounded bg-white shadow">
                <p className="font-medium">
                  {w.name} ({w.division})
                </p>
                <p className="text-sm text-gray-700">
                  {w.preferredRestDays
                    .sort((a, b) => a.getTime() - b.getTime())
                    .map((d) => d.toISOString().split('T')[0])
                    .join(', ')}
                </p>
              </div>
            ))}
          </div>
          <button
            onClick={() => exportScheduleToExcel(workers)}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Export to Excel
          </button>
        </>
      )}
    </div>
  );
};

export default FinalizePage;
