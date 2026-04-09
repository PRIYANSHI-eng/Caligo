import { motion } from "framer-motion";
import { format } from "date-fns";

type DayCellProps = {
  day: Date;
  isCurrentMonth: boolean;
  isSelected: boolean;
  isInRange: boolean;
  isToday: boolean;
  onClick: () => void;
  onHover: () => void;
};

export function DayCell({ day, isCurrentMonth, isSelected, isInRange, isToday, onClick, onHover }: DayCellProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1, zIndex: 20 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      onMouseEnter={onHover}
      className={`
        relative aspect-square flex flex-col items-center justify-center rounded-2xl cursor-pointer transition-all duration-300 ease-out
        ${!isCurrentMonth ? "opacity-20 text-gray-400" : "text-foreground font-medium"}
        ${isSelected ? "bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_0_25px_-5px_rgba(139,92,246,0.5)] border-transparent z-10" : ""}
        ${isInRange && !isSelected ? "bg-[#8B5CF6]/20 border-transparent backdrop-blur-sm" : ""}
        ${!isSelected && !isInRange ? "hover:bg-white/10 border border-transparent hover:border-white/20 shadow-none hover:shadow-lg hover:shadow-accent/10" : ""}
      `}
    >
      <span className={`${isToday && !isSelected ? "text-[#06B6D4] font-bold text-lg" : "text-sm sm:text-base"} ${isSelected ? "font-bold text-lg drop-shadow-md" : ""}`}>
        {format(day, "d")}
      </span>
      {isToday && !isSelected && (
        <div className="absolute top-2 w-1.5 h-1.5 rounded-full bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
      )}
    </motion.div>
  );
}
