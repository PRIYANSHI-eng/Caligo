"use client";

import { useState, useEffect } from "react";
import { HeroImage } from "./HeroImage";
import { Header } from "./Header";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";
import { useCalendarRange } from "@/hooks/useCalendarRange";
import { addMonths, subMonths, format, isSameDay } from "date-fns";
import { motion } from "framer-motion";

export function CalendarLayout() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [mounted, setMounted] = useState(false);
  const rangeHooks = useCalendarRange();

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  let selectionTitle = "Selection";
  if (rangeHooks.range.start) {
    if (!rangeHooks.range.end || isSameDay(rangeHooks.range.start, rangeHooks.range.end)) {
      selectionTitle = format(rangeHooks.range.start, "MMM do, yyyy");
    } else {
      selectionTitle = `${format(rangeHooks.range.start, "MMM do")} - ${format(rangeHooks.range.end, "MMM do")}`;
    }
  }

  return (
    <div className="relative w-full min-h-screen flex flex-col lg:flex-row items-center justify-end p-4 sm:p-12 lg:p-24 overflow-hidden">
      {/* Absolute fullscreen Hero Parallax */}
      <div className="absolute inset-0 z-0">
        <HeroImage />
        {/* Split gradient mask: transparent on left, fading to dark blur on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/40 to-background/90 backdrop-blur-[4px] sm:backdrop-blur-[8px] pointer-events-none" />
      </div>

      {/* Main Content Cards layer */}
      <motion.div 
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="z-10 w-full max-w-lg lg:max-w-xl xl:max-w-2xl flex flex-col gap-6"
      >
        {/* Calendar Glass Card */}
        <div className="bg-[#0f0f14]/40 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] shadow-2xl rounded-[2rem] p-6 sm:p-10">
          <Header currentDate={currentDate} onNext={nextMonth} onPrev={prevMonth} />
          <CalendarGrid currentDate={currentDate} rangeHooks={rangeHooks} />
        </div>
        
        {/* Notes Glass Card */}
        <NotesPanel
          hasSelection={!!rangeHooks.range.start}
          noteContent={rangeHooks.currentSelectionNote()}
          onUpdateNote={rangeHooks.updateNote}
          selectionTitle={selectionTitle}
        />
      </motion.div>
    </div>
  );
}
