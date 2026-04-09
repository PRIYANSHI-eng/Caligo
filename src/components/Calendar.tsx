"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getCalendarDays, format, isSameMonth, isSameDay, addMonths, subMonths } from "@/utils/dateUtils";
import { useCalendarEvents } from "@/hooks/useCalendarEvents";

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const { events, addEvent, removeEvent, isClient } = useCalendarEvents();

  const days = getCalendarDays(currentDate);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  if (!isClient) return null;

  return (
    <div className="w-full mx-auto p-4 sm:p-8 bg-panel-bg border border-panel-border rounded-[2rem] shadow-2xl overflow-hidden transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-accent via-indigo-400 to-purple-500">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <div className="flex space-x-2 bg-black/5 dark:bg-white/5 rounded-full p-1">
          <button
            onClick={prevMonth}
            className="p-3 rounded-full hover:bg-white dark:hover:bg-black/50 shadow-sm transition-all text-foreground"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextMonth}
            className="p-3 rounded-full hover:bg-white dark:hover:bg-black/50 shadow-sm transition-all text-foreground"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center text-sm font-semibold tracking-wider text-gray-400 uppercase">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 sm:gap-4">
        <AnimatePresence mode="popLayout">
          {days.map((day) => {
            const dateStr = format(day, "yyyy-MM-dd");
            const dayEvents = events.filter((e) => e.dateStr === dateStr);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, new Date());

            return (
              <motion.div
                key={day.toString()}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDate(day)}
                className={`
                  relative aspect-[4/5] sm:aspect-square p-2 sm:p-3 flex flex-col justify-between rounded-xl sm:rounded-2xl cursor-pointer border transition-all duration-200
                  ${!isCurrentMonth ? "opacity-30 grayscale" : ""}
                  ${isSelected ? "ring-2 ring-accent border-transparent bg-accent/5" : "border-panel-border"}
                  ${isToday && !isSelected ? "bg-accent/10 border-accent/30" : "bg-panel-bg hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600"}
                `}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-sm sm:text-lg font-medium ${isToday ? "text-accent font-bold" : "text-foreground"}`}>
                    {format(day, "d")}
                  </span>
                </div>
                
                {/* Event Indicators */}
                <div className="flex flex-wrap gap-1 mt-auto">
                  {dayEvents.slice(0, 3).map((evt) => (
                    <div
                      key={evt.id}
                      className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent"
                    />
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-400" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Events Panel */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 pt-8 border-t border-panel-border overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                {format(selectedDate, "EEEE, MMMM do")}
              </h3>
              <button
                onClick={() => {
                  const title = prompt("Enter Event Title:");
                  if (title && title.trim() !== "") {
                    addEvent({
                      dateStr: format(selectedDate, "yyyy-MM-dd"),
                      title: title.trim(),
                    });
                  }
                }}
                className="flex items-center space-x-2 bg-accent hover:bg-accent-hover text-accent-text px-4 py-2.5 rounded-xl transition-colors shadow-lg active:scale-95"
              >
                <Plus size={18} />
                <span className="font-medium hidden sm:inline">Add Event</span>
              </button>
            </div>
            
            <div className="space-y-3">
              {events.filter((e) => e.dateStr === format(selectedDate, "yyyy-MM-dd")).length === 0 ? (
                <div className="text-center py-8 text-gray-500 italic">
                  No events for this day.
                </div>
              ) : (
                events
                  .filter((e) => e.dateStr === format(selectedDate, "yyyy-MM-dd"))
                  .map((evt) => (
                    <motion.div
                      key={evt.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="group p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-panel-border flex justify-between items-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    >
                      <span className="font-medium text-foreground">{evt.title}</span>
                      <button 
                        onClick={() => removeEvent(evt.id)}
                        className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-500/10 rounded-lg"
                      >
                        <Trash2 size={18} />
                      </button>
                    </motion.div>
                  ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
