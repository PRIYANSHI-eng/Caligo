import { motion, AnimatePresence } from "framer-motion";

type NotesPanelProps = {
  hasSelection: boolean;
  noteContent: string;
  onUpdateNote: (val: string) => void;
  selectionTitle: string;
};

export function NotesPanel({ hasSelection, noteContent, onUpdateNote, selectionTitle }: NotesPanelProps) {
  return (
    <AnimatePresence>
      {hasSelection && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 h-[200px]"
        >
          <div className="p-6 sm:p-8 bg-[#0f0f14]/40 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] shadow-2xl rounded-[1.5rem] relative overflow-hidden group h-full">
            {/* Subtle glow orb in the corner of notes panel */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#06B6D4]/20 rounded-full blur-3xl pointer-events-none" />
            
            <h3 className="text-sm font-heading font-semibold text-[#06B6D4] mb-4 uppercase tracking-[0.2em] relative z-10 transition-colors group-hover:text-white">
              Notes • {selectionTitle}
            </h3>
            
            <textarea
              value={noteContent}
              onChange={(e) => onUpdateNote(e.target.value)}
              placeholder={`Reflect on ${selectionTitle}...`}
              className="w-full h-24 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 outline-none resize-none transition-all duration-300 ease-out focus:bg-white/10 focus:border-[#06B6D4] focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] text-sm sm:text-base font-sans relative z-10"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
