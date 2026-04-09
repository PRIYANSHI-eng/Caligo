import { ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";

type HeaderProps = {
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
};

export function Header({ currentDate, onPrev, onNext }: HeaderProps) {
  return (
    <div className="flex items-center justify-between py-2 mb-8">
      <div className="relative h-10 w-64 overflow-hidden">
        <AnimatePresence mode="popLayout">
            <motion.h2
              key={currentDate.toString()}
              initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 text-3xl font-heading font-semibold tracking-tighter text-foreground"
            >
              {format(currentDate, "MMMM yyyy")}
            </motion.h2>
        </AnimatePresence>
      </div>
      <div className="flex space-x-3">
        <motion.button 
          whileHover={{ scale: 1.1, filter: "brightness(1.2)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrev} 
          className="p-3 rounded-xl border border-panel-border bg-white/5 hover:bg-white/10 transition-colors text-foreground shadow-sm flex items-center justify-center"
        >
          <ChevronLeft size={20} />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1, filter: "brightness(1.2)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext} 
          className="p-3 rounded-xl border border-panel-border bg-white/5 hover:bg-white/10 transition-colors text-foreground shadow-sm flex items-center justify-center"
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>
    </div>
  );
}
