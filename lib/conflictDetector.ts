import { Worker } from '@/types/worker';

export type ConflictMap = Record<
  string, // date string (YYYY-MM-DD)
  {
    division: string;
    workers: string[]; // worker names
  }[]
>;

/**
 * Detects rest day conflicts within the same division.
 * If 2 or more workers in the same division take the same day off, it's marked as conflict.
 */
export function detectConflicts(workers: Worker[]): ConflictMap {
  const map: Record<string, Record<string, string[]>> = {}; // date -> division -> [workers]

  for (const worker of workers) {
    for (const day of worker.preferredRestDays) {
      const dateKey = day.toISOString().split('T')[0]; // YYYY-MM-DD

      if (!map[dateKey]) map[dateKey] = {};
      if (!map[dateKey][worker.division]) map[dateKey][worker.division] = [];

      map[dateKey][worker.division].push(worker.name);
    }
  }

  // Filter for conflicts (2+ workers in same division on same day)
  const conflictMap: ConflictMap = {};
  for (const date in map) {
    const divisions = map[date];
    const conflicts = Object.entries(divisions)
      .filter(([_, names]) => names.length > 1)
      .map(([division, names]) => ({ division, workers: names }));

    if (conflicts.length > 0) {
      conflictMap[date] = conflicts;
    }
  }

  return conflictMap;
}
