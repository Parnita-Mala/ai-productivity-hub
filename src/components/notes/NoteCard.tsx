import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  date: string;
  color?: string; // e.g., 'from-blue-500/10 to-transparent'
}

interface NoteCardProps {
  note: Note;
  onClick: (note: Note) => void;
}

export function NoteCard({ note, onClick }: NoteCardProps) {
  return (
    <motion.div
      layoutId={`note-${note.id}`}
      whileHover={{ y: -4 }}
      onClick={() => onClick(note)}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-zinc-800/50 bg-zinc-900/20 backdrop-blur-xl transition-all duration-300 hover:bg-zinc-900/40 hover:border-zinc-700/50 flex flex-col p-6 gap-4"
    >
      {note.color && (
        <div className={`absolute inset-0 bg-gradient-to-br opacity-50 pointer-events-none ${note.color}`} />
      )}
      <div className="relative z-10 flex flex-col gap-3 h-full">
        <h3 className="text-xl font-medium text-zinc-100 line-clamp-2">{note.title}</h3>
        <p className="text-sm text-zinc-400 font-light line-clamp-4 leading-relaxed flex-grow">
          {note.content}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-auto pt-4 border-t border-zinc-800/30">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{note.date}</span>
          </div>
          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {note.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400 bg-zinc-800/50 rounded-full">
                  {tag}
                </span>
              ))}
              {note.tags.length > 2 && (
                <span className="px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 bg-zinc-800/30 rounded-full">
                  +{note.tags.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
