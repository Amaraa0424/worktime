"use client";

import { useWorkers } from '@/context/WorkersContext';
import RestDayPicker from '@/components/RestDayPicker';

const getInitials = (name: string) => name.split(' ').map((n) => n[0]).join('').toUpperCase();

const WorkersPage = () => {
  const { workers, setWorkers } = useWorkers();

  const updateWorkerDays = (id: string, days: Date[]) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === id ? { ...w, preferredRestDays: days } : w))
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Select Preferred Rest Days</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workers.map((worker) => (
            <div
              key={worker.id}
              className="rounded-xl border bg-white shadow-md hover:shadow-lg transition p-6 flex flex-col"
            >
              <div className="flex items-center mb-4 gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg" aria-label={`Avatar for ${worker.name}`}>{getInitials(worker.name)}</div>
                <div>
                  <div className="font-semibold text-lg text-gray-900">{worker.name}</div>
                  <span className="bg-blue-50 text-blue-700 rounded px-2 py-0.5 text-xs font-medium ml-1">{worker.division} Division</span>
                </div>
              </div>
              <RestDayPicker
                value={worker.preferredRestDays}
                onChange={(days) => updateWorkerDays(worker.id, days)}
              />
              <div className="mt-4 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-700 rounded-full px-3 py-1 text-xs font-semibold">
                  {worker.preferredRestDays.length} days selected
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkersPage;
