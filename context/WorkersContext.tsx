'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Worker } from '@/types/worker';
import { mockWorkers } from '@/lib/workers';

interface WorkersContextType {
  workers: Worker[];
  setWorkers: React.Dispatch<React.SetStateAction<Worker[]>>;
}

const WorkersContext = createContext<WorkersContextType | undefined>(undefined);

export const WorkersProvider = ({ children }: { children: ReactNode }) => {
  const [workers, setWorkers] = useState<Worker[]>(mockWorkers);
  return (
    <WorkersContext.Provider value={{ workers, setWorkers }}>
      {children}
    </WorkersContext.Provider>
  );
};

export const useWorkers = () => {
  const ctx = useContext(WorkersContext);
  if (!ctx) throw new Error('useWorkers must be used within WorkersProvider');
  return ctx;
};
