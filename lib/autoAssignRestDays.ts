import { Worker } from '@/types/worker';

type Options = {
  maxRestDays: number;
  maxPerDayPerDivision: number;
  monthDays: Date[];
};

/**
 * Assigns remaining rest days to each worker randomly within constraint rules
 */
export function autoAssignRestDays(
  workers: Worker[],
  options: Options
): Worker[] {
  const { maxRestDays, maxPerDayPerDivision, monthDays } = options;

  // Map of date string → division → list of workers off
  const scheduleMap: Record<string, Record<string, string[]>> = {};

  // Initialize with already selected days
  for (const worker of workers) {
    for (const day of worker.preferredRestDays) {
      const dateKey = day.toISOString().split('T')[0];
      if (!scheduleMap[dateKey]) scheduleMap[dateKey] = {};
      if (!scheduleMap[dateKey][worker.division]) scheduleMap[dateKey][worker.division] = [];
      scheduleMap[dateKey][worker.division].push(worker.id);
    }
  }

  const updatedWorkers = workers.map((w) => {
    const needed = maxRestDays - w.preferredRestDays.length;
    if (needed <= 0) return w;

    const current = [...w.preferredRestDays];

    let tries = 0;
    while (current.length < maxRestDays && tries < 200) {
      tries++;
      const day = monthDays[Math.floor(Math.random() * monthDays.length)];
      const dateKey = day.toISOString().split('T')[0];

      const divisionMap = scheduleMap[dateKey] || {};
      const divisionList = divisionMap[w.division] || [];

      const alreadySelected = current.find((d) => d.toDateString() === day.toDateString());
      if (alreadySelected) continue;

      if (divisionList.length < maxPerDayPerDivision) {
        current.push(day);

        if (!scheduleMap[dateKey]) scheduleMap[dateKey] = {};
        if (!scheduleMap[dateKey][w.division]) scheduleMap[dateKey][w.division] = [];
        scheduleMap[dateKey][w.division].push(w.id);
      }
    }

    return {
      ...w,
      preferredRestDays: current,
    };
  });

  return updatedWorkers;
}
