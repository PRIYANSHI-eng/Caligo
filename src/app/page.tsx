"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  stagger,
  useAnimate,
} from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pencil, Sparkles, X } from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isAfter,
  isBefore,
} from "date-fns";

// ─── LocalStorage hook ────────────────────────────────────────────────────────
function useLocalStorage<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    try {
      const stored = localStorage.getItem(key);
      if (stored) setVal(JSON.parse(stored));
    } catch {}
  }, [key]);

  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setVal((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [key]
  );

  return [val, set, ready] as const;
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
function getCalendarDays(date: Date) {
  return eachDayOfInterval({
    start: startOfWeek(startOfMonth(date)),
    end: endOfWeek(endOfMonth(date)),
  });
}

// ─── Ambient Orbs (decorative) ────────────────────────────────────────────────
function AmbientOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(109,40,217,0.18) 0%, transparent 70%)",
          top: "-20%",
          left: "-10%",
        }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 70%)",
          bottom: "-15%",
          right: "-10%",
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.08, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.1) 0%, transparent 70%)",
          top: "40%",
          left: "30%",
        }}
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8,
        }}
      />
    </div>
  );
}

// ─── Hero Section (Left panel) ────────────────────────────────────────────────
function HeroSection({ currentMonth }: { currentMonth: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 35, damping: 20 });
  const sy = useSpring(my, { stiffness: 35, damping: 20 });
  const tx = useTransform(sx, [-1, 1], [-18, 18]);
  const ty = useTransform(sy, [-1, 1], [-18, 18]);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <div className="relative w-full h-64 md:h-80 lg:h-full lg:min-h-screen overflow-hidden">
      {/* Parallax Image */}
      <motion.div
        style={{ x: tx, y: ty }}
        className="absolute inset-[-6%] w-[112%] h-[112%]"
      >
        <Image
          src="/hero.png"
          alt="Caligo Premium Calendar Background"
          fill
          unoptimized
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060612]/90 via-[#060612]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#060612]/70 hidden lg:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060612]/60 to-transparent lg:hidden" />

      {/* Shimmer overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)",
          backgroundSize: "200% 200%",
          animation: "shimmer 8s linear infinite",
        }}
      />

      {/* Floating branding – bottom-left */}
      <motion.div
        className="absolute bottom-8 left-8 z-10 lg:bottom-12 lg:left-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.p
          className="text-white/40 text-xs tracking-[0.35em] uppercase mb-2 font-medium"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          ✦ Wall Calendar · 2026
        </motion.p>

        <motion.h1
          className="font-black leading-none mb-3"
          style={{
            fontFamily: "var(--font-poppins)",
            fontSize: "clamp(3rem, 6vw, 5.5rem)",
            background: "linear-gradient(135deg, #ffffff 0%, #a5b4fc 60%, #67e8f9 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
          }}
        >
          Caligo
        </motion.h1>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentMonth}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/50 text-sm tracking-[0.15em] uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {currentMonth}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      {/* Top-left badge */}
      <motion.div
        className="absolute top-6 left-6 lg:top-8 lg:left-8 z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] tracking-widest uppercase font-semibold"
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(196,181,253,0.9)",
          }}
        >
          <Sparkles size={10} />
          Premium
        </div>
      </motion.div>
    </div>
  );
}

// ─── Day Cell ─────────────────────────────────────────────────────────────────
type DayCellProps = {
  day: Date;
  currentDate: Date;
  isSelected: boolean;
  isInRange: boolean;
  isToday: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  onClick: () => void;
  onHover: () => void;
  index: number;
};

function DayCell({
  day,
  currentDate,
  isSelected,
  isInRange,
  isToday,
  onClick,
  onHover,
  index,
}: DayCellProps) {
  const inMonth = isSameMonth(day, currentDate);
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    onClick();
    setClicked(true);
    setTimeout(() => setClicked(false), 400);
  };

  let innerBg = "transparent";
  let textClass = inMonth ? "text-white/75" : "text-white/18";
  let borderClass = "border-transparent";
  let extraClass = "";

  if (isSelected) {
    innerBg = "linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)";
    textClass = "text-white font-bold";
    borderClass = "border-transparent";
    extraClass = "day-glow";
  } else if (isInRange) {
    innerBg = "rgba(124,58,237,0.18)";
    textClass = "text-white/90";
    borderClass = "border-violet-500/20";
  } else if (isToday) {
    borderClass = "border-cyan-400/50";
    textClass = "text-cyan-300 font-bold";
  }

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.3,
        delay: index * 0.012,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        !isSelected
          ? {
              scale: 1.12,
              zIndex: 10,
              transition: { duration: 0.2 },
            }
          : { scale: 1.05 }
      }
      whileTap={{ scale: 0.88 }}
      onClick={handleClick}
      onMouseEnter={onHover}
      className={`relative aspect-square flex items-center justify-center rounded-xl text-sm cursor-pointer transition-colors duration-200 border ${borderClass} ${textClass} ${extraClass} overflow-hidden`}
      style={{
        background: innerBg,
        boxShadow: isSelected
          ? "0 0 25px rgba(124,58,237,0.55), 0 0 50px rgba(59,130,246,0.2)"
          : undefined,
      }}
    >
      {/* Hover highlight */}
      {!isSelected && !isInRange && (
        <motion.div
          className="absolute inset-0 rounded-xl"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Range fill bg */}
      {isInRange && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(124,58,237,0.12), rgba(59,130,246,0.12))",
          }}
        />
      )}

      {/* Pulse on click */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ background: "rgba(124,58,237,0.4)" }}
          />
        )}
      </AnimatePresence>

      {/* Date number */}
      <span className="relative z-10 leading-none">
        {format(day, "d")}
      </span>

      {/* Today dot */}
      {isToday && !isSelected && (
        <span
          className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
          style={{
            background: "#22d3ee",
            boxShadow: "0 0 6px rgba(34,211,238,0.8)",
          }}
        />
      )}
    </motion.button>
  );
}

// ─── Main Calendar Page ───────────────────────────────────────────────────────
export default function CalendarPage() {
  const [mounted, setMounted] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });
  const [hover, setHover] = useState<Date | null>(null);
  const [notes, setNotes] = useLocalStorage<Record<string, string>>(
    "caligo-notes",
    {}
  );
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => setMounted(true), []);

  const days = getCalendarDays(currentDate);

  const handleClick = (day: Date) => {
    if (!range.start || (range.start && range.end)) {
      setRange({ start: day, end: null });
    } else {
      const [a, b] = isBefore(day, range.start)
        ? [day, range.start]
        : [range.start, day];
      setRange({ start: a, end: b });
    }
  };

  const isSelected = (d: Date) =>
    !!(range.start && isSameDay(d, range.start)) ||
    !!(range.end && isSameDay(d, range.end));

  const isInRange = (d: Date) => {
    if (range.start && range.end)
      return isAfter(d, range.start) && isBefore(d, range.end);
    if (range.start && hover && !range.end) {
      const [a, b] = isBefore(hover, range.start)
        ? [hover, range.start]
        : [range.start, hover];
      return isAfter(d, a) && isBefore(d, b);
    }
    return false;
  };

  const noteKey = range.start
    ? range.end && !isSameDay(range.start, range.end)
      ? `${format(range.start, "yyyy-MM-dd")}:${format(range.end, "yyyy-MM-dd")}`
      : format(range.start, "yyyy-MM-dd")
    : null;

  const noteValue = noteKey ? notes[noteKey] ?? "" : "";
  const selTitle = range.start
    ? range.end && !isSameDay(range.start, range.end)
      ? `${format(range.start, "MMM d")} – ${format(range.end, "MMM d, yyyy")}`
      : format(range.start, "MMMM d, yyyy")
    : null;

  // Auto-focus textarea on selection
  useEffect(() => {
    if (selTitle && textareaRef.current) {
      setTimeout(() => textareaRef.current?.focus(), 300);
    }
  }, [selTitle]);

  if (!mounted) return null;

  const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <>
      {/* Ambient orbs */}
      <AmbientOrbs />

      {/* Full-screen layout */}
      <div
        className="relative z-10 w-full min-h-screen flex flex-col lg:flex-row"
        style={{ isolation: "isolate" }}
      >
        {/* ── LEFT: Hero ────────────────────────────────────────────────── */}
        <motion.div
          className="relative flex-shrink-0 lg:w-[60%]"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroSection currentMonth={format(currentDate, "MMMM yyyy")} />
        </motion.div>

        {/* ── RIGHT: Calendar + Notes ────────────────────────────────────── */}
        <motion.div
          className="relative flex-1 flex flex-col justify-center py-8 px-5 sm:px-8 lg:px-6 xl:px-8 min-h-screen lg:min-h-0 lg:overflow-y-auto"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Glass calendar card */}
          <motion.div
            className="relative rounded-3xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(40px) saturate(180%)",
              WebkitBackdropFilter: "blur(40px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow:
                "inset 0 1px 0 0 rgba(255,255,255,0.1), 0 30px 60px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.05)",
            }}
            whileHover={{
              boxShadow:
                "inset 0 1px 0 0 rgba(255,255,255,0.14), 0 35px 70px rgba(0,0,0,0.5), 0 0 40px rgba(124,58,237,0.08)",
              transition: { duration: 0.4 },
            }}
          >
            {/* Interior glow orb */}
            <div
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(109,40,217,0.15) 0%, transparent 60%)",
              }}
            />

            <div className="p-6 sm:p-8 xl:p-10">
              {/* ── Month Header ─────────────────────────────────────── */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col gap-1">
                  <AnimatePresence mode="popLayout">
                    <motion.h2
                      key={format(currentDate, "yyyy-MM")}
                      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="font-black leading-none tracking-tight"
                      style={{
                        fontFamily: "var(--font-poppins)",
                        fontSize: "clamp(2rem, 4vw, 3.25rem)",
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #c4b5fd 50%, #93c5fd 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {format(currentDate, "MMMM")}
                    </motion.h2>
                  </AnimatePresence>
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={format(currentDate, "yyyy")}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.35 }}
                      className="text-white/35 text-sm tracking-[0.2em] font-medium ml-0.5"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {format(currentDate, "yyyy")}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Nav buttons */}
                <div className="flex gap-2">
                  {[
                    {
                      fn: () => setCurrentDate(subMonths(currentDate, 1)),
                      icon: ChevronLeft,
                    },
                    {
                      fn: () => setCurrentDate(addMonths(currentDate, 1)),
                      icon: ChevronRight,
                    },
                  ].map(({ fn, icon: Icon }, i) => (
                    <motion.button
                      key={i}
                      whileHover={{
                        scale: 1.1,
                        filter: "brightness(1.3)",
                        background: "rgba(255,255,255,0.1)",
                      }}
                      whileTap={{ scale: 0.9 }}
                      onClick={fn}
                      className="p-3 rounded-2xl transition-colors duration-200"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "rgba(255,255,255,0.65)",
                      }}
                    >
                      <Icon size={18} />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* ── Weekday Labels ─────────────────────────────────────── */}
              <div className="grid grid-cols-7 mb-3">
                {weekdays.map((d) => (
                  <div
                    key={d}
                    className="text-center text-[10px] font-bold tracking-[0.2em] uppercase py-2"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* ── Calendar Grid ──────────────────────────────────────── */}
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={format(currentDate, "yyyy-MM")}
                  initial={{ opacity: 0, x: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: -30, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-7 gap-1 sm:gap-1.5"
                >
                  {days.map((day, idx) => (
                    <DayCell
                      key={day.toISOString()}
                      day={day}
                      currentDate={currentDate}
                      isSelected={isSelected(day)}
                      isInRange={isInRange(day)}
                      isToday={isSameDay(day, new Date())}
                      isRangeStart={!!(range.start && isSameDay(day, range.start))}
                      isRangeEnd={!!(range.end && isSameDay(day, range.end))}
                      onClick={() => handleClick(day)}
                      onHover={() => setHover(day)}
                      index={idx}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* ── Hint text ──────────────────────────────────────────── */}
              <AnimatePresence>
                {!range.start && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 text-center text-[11px] tracking-widest uppercase"
                    style={{ color: "rgba(255,255,255,0.18)" }}
                  >
                    Select a date · click again to set a range
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ── Notes Panel ────────────────────────────────────────────── */}
          <AnimatePresence>
            {selTitle && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 rounded-3xl overflow-hidden relative"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(40px) saturate(180%)",
                  WebkitBackdropFilter: "blur(40px) saturate(180%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow:
                    "inset 0 1px 0 0 rgba(255,255,255,0.1), 0 25px 50px rgba(0,0,0,0.35)",
                }}
              >
                {/* Glow orb */}
                <div
                  className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 60%)",
                  }}
                />

                {/* Header */}
                <div
                  className="flex items-center justify-between px-6 pt-5 pb-4"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="flex items-center gap-2.5">
                    <Pencil size={13} style={{ color: "#22d3ee" }} />
                    <span
                      className="text-[11px] font-bold tracking-[0.2em] uppercase"
                      style={{ color: "#22d3ee" }}
                    >
                      Notes
                    </span>
                    <span
                      className="text-[11px] tracking-wide"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      — {selTitle}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setRange({ start: null, end: null })}
                    className="rounded-full p-1"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    <X size={12} />
                  </motion.button>
                </div>

                {/* Textarea */}
                <textarea
                  ref={textareaRef}
                  value={noteValue}
                  onChange={(e) => {
                    if (!noteKey) return;
                    setNotes((prev) => ({
                      ...prev,
                      [noteKey]: e.target.value,
                    }));
                  }}
                  placeholder="Write something about this day…"
                  rows={3}
                  className="relative z-10 w-full bg-transparent px-6 py-5 text-sm resize-none outline-none transition-all duration-300"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    caretColor: "#22d3ee",
                  }}
                  onFocus={(e) => {
                    e.target.style.color = "rgba(255,255,255,0.95)";
                  }}
                  onBlur={(e) => {
                    e.target.style.color = "rgba(255,255,255,0.8)";
                  }}
                />

                {/* Character hint */}
                <div
                  className="px-6 pb-4 text-right text-[10px] tracking-wide"
                  style={{ color: "rgba(255,255,255,0.2)" }}
                >
                  {noteValue.length} chars
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}
