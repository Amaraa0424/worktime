'use client';

import { useWorkers } from '@/context/WorkersContext';
import { detectConflicts } from '@/lib/conflictDetector';

const ReviewPage = () => {
  const { workers, setWorkers } = useWorkers();

  const handleRemoveRestDay = (workerName: string, dateStr: string) => {
    const updated = workers.map((w) =>
      w.name === workerName
        ? {
            ...w,
            preferredRestDays: w.preferredRestDays.filter(
              (d) => d.toISOString().split('T')[0] !== dateStr
            ),
          }
        : w
    );
    setWorkers(updated);
  };

  const conflicts = detectConflicts(workers);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Manager Conflict Review</h1>

      {Object.keys(conflicts).length === 0 ? (
        <p className="text-green-600">✅ No conflicts found. You’re good to go.</p>
      ) : (
        <div className="space-y-4">
          {Object.entries(conflicts).map(([date, items]) => (
            <div key={date} className="border p-4 rounded bg-red-50 shadow">
              <h2 className="font-semibold text-red-700">
                ⚠️ Conflict on {date}
              </h2>
              {items.map((conflict, i) => (
                <div key={i} className="ml-4 text-sm space-y-1">
                  <p className="font-medium">Division {conflict.division}:</p>
                  <ul className="ml-4 list-disc">
                    {conflict.workers.map((workerName) => (
                      <li key={workerName}>
                        <button
                          onClick={() => handleRemoveRestDay(workerName, date)}
                          className="text-blue-600 hover:underline"
                        >
                          {workerName}
                        </button>{' '}
                        <span className="text-xs text-gray-500">(click to remove)</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewPage;
