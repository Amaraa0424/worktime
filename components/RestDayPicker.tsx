'use client';

import { useState } from 'react';
import Calendar from 'react-calendar';

type Props = {
  value: Date[];
  onChange: (days: Date[]) => void;
};

const RestDayPicker = ({ value, onChange }: Props) => {
  const [selected, setSelected] = useState<Date[]>(value || []);

  const handleSelect = (date: Date) => {
    const exists = selected.find((d) => d.toDateString() === date.toDateString());
    let updated;

    if (exists) {
      updated = selected.filter((d) => d.toDateString() !== date.toDateString());
    } else {
      updated = [...selected, date];
    }

    setSelected(updated);
    onChange(updated);
  };

  return (
    <div className="border rounded-lg shadow-sm p-2 bg-white">
      <Calendar
        onClickDay={handleSelect}
        tileClassName={({ date }) =>
          selected.some((d) => d.toDateString() === date.toDateString())
            ? 'bg-blue-500 text-white rounded-full font-bold relative after:content-["✔"] after:absolute after:top-1 after:right-1 after:text-xs after:text-white'
            : undefined
        }
        aria-label="Rest day picker calendar"
      />
    </div>
  );
};

export default RestDayPicker;
