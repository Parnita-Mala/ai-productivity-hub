"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Plus, Sparkles } from "lucide-react";
import { NoteCard, Note } from "@/components/notes/NoteCard";
import { NoteEditor } from "@/components/notes/NoteEditor";
import { AnimatePresence } from "framer-motion";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Mock data
const INITIAL_NOTES: Note[] = [
  {
    id: "1",
    title: "Project Ideas for 2026",
    content: "1. AI Productivity Hub\n2. Real-time translation glasses app\n3. An open-source notion alternative built entirely on local-first architecture.",
    tags: ["ideas", "ai", "tech"],
    date: "Mar 19, 2026",
    color: "from-blue-500/10 to-transparent",
  },
  {
    id: "2",
    title: "Meeting Notes: UX Redesign",
    content: "Focus on micro-interactions. The glassmorphism is nice but needs better contrast on the borders. We should bump the border opacity from 10% to 20% on hover for better tactile feedback.",
    tags: ["work", "design"],
    date: "Mar 18, 2026",
    color: "from-purple-500/10 to-transparent",
  },
  {
    id: "3",
    title: "Grocery List",
    content: "- Almond milk\n- Avocados\n- Sourdough bread\n- Coffee beans (Ethiopian light roast)",
    tags: ["personal"],
    date: "Mar 17, 2026",
  },
  {
    id: "4",
    title: "Book Quotes: The Creative Act",
    content: "The objective is not to make the artwork, but to be in that wonderful state which makes art inevitable. - Rick Rubin",
    tags: ["books", "inspiration", "quotes"],
    date: "Mar 15, 2026",
    color: "from-amber-500/10 to-transparent",
  }
];

export default function ThoughtArchive() {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSaveNote = (noteData: Omit<Note, "id" | "date">) => {
    if (selectedNote) {
      setNotes(notes.map(n => n.id === selectedNote.id ? { ...n, ...noteData } : n));
    } else {
      const newNote: Note = {
        ...noteData,
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      setNotes([newNote, ...notes]);
    }
    setIsEditorOpen(false);
    setSelectedNote(null);
  };

  const openNewNote = () => {
    setSelectedNote(null);
    setIsEditorOpen(true);
  };

  const openNote = (note: Note) => {
    setSelectedNote(note);
    setIsEditorOpen(true);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#030305] text-zinc-100 font-sans selection:bg-zinc-800 relative overflow-x-hidden">
        {/* Beautiful Ambient Glow Background (Deep Blue, Orange, Red, Pink) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-blue-700/30 blur-[120px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-[15%] -right-[10%] w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] bg-orange-500/20 blur-[100px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '10s' }} />
          <div className="absolute -bottom-[10%] left-[30%] w-[55vw] h-[55vw] max-w-[900px] max-h-[900px] bg-red-600/20 blur-[140px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '12s' }} />
          <div className="absolute top-[40%] left-[10%] w-[30vw] h-[30vw] max-w-[500px] max-h-[500px] bg-pink-500/20 blur-[120px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '11s' }} />
        </div>

        {/* Golden and White Dotted Pattern Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none select-none z-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `
              radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px),
              radial-gradient(circle, rgba(251,191,36,0.5) 1.5px, transparent 1.5px)
            `,
            backgroundSize: '32px 32px, 48px 48px',
            backgroundPosition: '0 0, 16px 16px'
          }}
        />

        <div className="relative z-10 p-6 sm:p-12 w-full max-w-7xl mx-auto flex flex-col gap-12">
          {/* Header Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-3 hover:bg-zinc-800/50 rounded-full transition-colors group">
                <ArrowLeft className="w-5 h-5 text-zinc-400 group-hover:text-zinc-100 transition-colors" />
              </Link>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">Thought Archive</h1>
                <p className="text-sm font-light text-zinc-500 mt-1">Your organized sanctuary for observations</p>
              </div>
            </div>
            <button 
              onClick={openNewNote}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-zinc-100 text-zinc-900 rounded-full font-medium hover:bg-white transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              New Note
            </button>
          </div>

          {/* Search & Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" />
              <input 
                type="text" 
                placeholder="Search by keyword, tag, or content..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800/50 rounded-2xl py-4 pl-12 pr-4 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-zinc-700/50 focus:bg-zinc-900/80 transition-all font-light"
              />
            </div>
            <button 
              onClick={openNewNote}
              className="flex sm:hidden items-center justify-center gap-2 px-5 py-4 bg-zinc-100 text-zinc-900 rounded-2xl font-medium"
            >
              <Plus className="w-4 h-4" />
              New Note
            </button>
          </div>

          {/* Notes Grid */}
          {filteredNotes.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
              {filteredNotes.map(note => (
                <div key={note.id} className="break-inside-avoid">
                  <NoteCard note={note} onClick={openNote} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center text-zinc-500 gap-4">
              <Sparkles className="w-12 h-12 text-zinc-800" />
              <div>
                <h3 className="text-lg font-medium text-zinc-400">No notes found</h3>
                <p className="text-sm font-light mt-1">Try adjusting your search or create a new note.</p>
              </div>
            </div>
          )}
        </div>

        <AnimatePresence>
          {isEditorOpen && (
            <NoteEditor 
              note={selectedNote} 
              onClose={() => setIsEditorOpen(false)} 
              onSave={handleSaveNote} 
            />
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  );
}
