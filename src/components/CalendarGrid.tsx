import { DayCell } from "./DayCell";
import { getCalendarDays, isSameMonth, isSameDay } from "@/utils/dateUtils";
import { motion, AnimatePresence } from "framer-motion";

type CalendarGridProps = {
  currentDate: Date;
  rangeHooks: any; 
};

export function CalendarGrid({ currentDate, rangeHooks }: CalendarGridProps) {
  const days = getCalendarDays(currentDate);

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 gap-2 mb-4">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
          <div key={i} className="text-center text-xs font-heading font-bold tracking-[0.2em] text-white/40 uppercase">
            {day}
          </div>
        ))}
      </div>
      <div className="relative">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={currentDate.toString()}
            initial={{ opacity: 0, x: -30, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: 30, filter: "blur(8px)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-7 gap-1 sm:gap-[6px]"
          >
            {days.map((day) => (
              <DayCell
                key={day.toString()}
                day={day}
                isCurrentMonth={isSameMonth(day, currentDate)}
                isSelected={rangeHooks.isDateSelected(day)}
                isInRange={rangeHooks.isDateInRange(day)}
                isToday={isSameDay(day, new Date())}
                onClick={() => rangeHooks.handleDateClick(day)}
                onHover={() => rangeHooks.setHoverDate(day)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
