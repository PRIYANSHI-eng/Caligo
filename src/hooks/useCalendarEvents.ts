import { useLocalStorage } from './useLocalStorage';

export interface CalendarEvent {
  id: string;
  dateStr: string; // yyyy-MM-dd
  title: string;
  description?: string;
  color?: string;
}

export function useCalendarEvents() {
  const [events, setEvents, isClient] = useLocalStorage<CalendarEvent[]>('caligo-events', []);

  const addEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent = { ...event, id: crypto.randomUUID() };
    setEvents((prev) => [...prev, newEvent]);
  };

  const removeEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const updateEvent = (id: string, updated: Partial<CalendarEvent>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updated } : e)));
  };

  const getEventsForDate = (dateStr: string) => {
    return events.filter((e) => e.dateStr === dateStr);
  };

  return { events, addEvent, removeEvent, updateEvent, getEventsForDate, isClient };
}
