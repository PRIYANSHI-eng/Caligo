import { useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { isBefore, isSameDay, format, isAfter } from 'date-fns';

export interface CalendarRange {
  start: Date | null;
  end: Date | null;
}

export function useCalendarRange() {
  const [range, setRange] = useState<CalendarRange>({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  
  // Persisted notes map
  const [notes, setNotes] = useLocalStorage<Record<string, string>>('caligo-notes', {});

  const handleDateClick = (date: Date) => {
    if (!range.start || (range.start && range.end)) {
      setRange({ start: date, end: null });
    } else {
      if (isBefore(date, range.start)) {
        setRange({ start: date, end: range.start });
      } else {
        setRange({ start: range.start, end: date });
      }
    }
  };

  const getRangeKey = () => {
    if (!range.start) return null;
    const startStr = format(range.start, 'yyyy-MM-dd');
    if (!range.end || isSameDay(range.start, range.end)) {
      return startStr;
    }
    const endStr = format(range.end, 'yyyy-MM-dd');
    return `${startStr}:${endStr}`;
  };

  const currentSelectionNote = () => {
    const key = getRangeKey();
    if (!key) return '';
    return notes[key] || '';
  };

  const updateNote = (content: string) => {
    const key = getRangeKey();
    if (!key) return;
    setNotes((prev) => ({ ...prev, [key]: content }));
  };

  const isDateSelected = (date: Date) => {
    if (range.start && isSameDay(date, range.start)) return true;
    if (range.end && isSameDay(date, range.end)) return true;
    return false;
  };

  const isDateInRange = (date: Date) => {
    if (range.start && range.end) {
      return (isAfter(date, range.start) && isBefore(date, range.end));
    }
    if (range.start && hoverDate && !range.end) {
      const min = isBefore(hoverDate, range.start) ? hoverDate : range.start;
      const max = isAfter(hoverDate, range.start) ? hoverDate : range.start;
      return (isAfter(date, min) && isBefore(date, max));
    }
    return false;
  };

  return {
    range,
    hoverDate,
    setHoverDate,
    handleDateClick,
    isDateSelected,
    isDateInRange,
    notes,
    updateNote,
    currentSelectionNote,
    getRangeKey
  };
}
