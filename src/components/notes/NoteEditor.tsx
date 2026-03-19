import { motion } from "framer-motion";
import { X, Save, Tag as TagIcon } from "lucide-react";
import { useState } from "react";
import { Note } from "./NoteCard";

interface NoteEditorProps {
  note: Note | null;
  onClose: () => void;
  onSave: (note: Omit<Note, "id" | "date">) => void;
}

export function NoteEditor({ note, onClose, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [tags, setTags] = useState<string[]>(note?.tags || []);
  const [tagInput, setTagInput] = useState("");

  const handleSave = () => {
    onSave({
      title: title.trim() || "Untitled Note",
      content,
      tags,
      color: note?.color || "from-zinc-500/5 to-transparent"
    });
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
    >
      <motion.div
        layoutId={note ? `note-${note.id}` : "new-note"}
        className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#09090b] border border-zinc-800 shadow-2xl rounded-3xl overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-800/50">
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 hover:bg-zinc-800/50 rounded-full transition-colors text-zinc-400">
              <X className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-zinc-500">{note ? "Edit Note" : "New Note"}</span>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-900 rounded-full font-medium text-sm hover:bg-white transition-colors"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 sm:p-10 flex flex-col gap-6 custom-scrollbar">
          <input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-3xl sm:text-5xl font-semibold bg-transparent border-none outline-none text-zinc-100 placeholder:text-zinc-700"
          />

          <div className="flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-zinc-300 bg-zinc-800/80 rounded-full">
                {tag}
                <button onClick={() => removeTag(tag)} className="hover:text-white"><X className="w-3 h-3" /></button>
              </span>
            ))}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 border border-zinc-800/50 rounded-full">
              <TagIcon className="w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Add tag..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                className="bg-transparent border-none outline-none text-xs text-zinc-300 placeholder:text-zinc-600 w-24"
              />
            </div>
          </div>

          <textarea
            placeholder="Start writing..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-full min-h-[300px] bg-transparent border-none outline-none text-zinc-300 placeholder:text-zinc-700 font-light leading-relaxed resize-none"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
