"use client";

import { motion } from "framer-motion";
import { FileText, Copy, Save, Share2, Check } from "lucide-react";
import { useState } from "react";

interface NarrativeResultProps {
  title: string;
  narrative: string;
  thumbnail?: string;
}

export function NarrativeResult({ title, narrative }: NarrativeResultProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(narrative);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto flex flex-col gap-8"
    >
      {/* Narrative Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-8 bg-zinc-900/30 border border-zinc-800/50 rounded-3xl backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-red-500/10 rounded-2xl">
            <FileText className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-zinc-100">{title}</h2>
            <p className="text-sm text-zinc-500 font-light uppercase tracking-wider mt-1">Structured Narrative</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={copyToClipboard}
            className="p-3 bg-zinc-800/50 text-zinc-400 rounded-xl hover:text-zinc-100 transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-zinc-100 text-zinc-900 rounded-xl font-medium text-sm hover:bg-white transition-all shadow-lg active:scale-95">
            <Save className="w-4 h-4" />
            Save to Thoughts
          </button>
        </div>
      </div>

      {/* Main Narrative Content */}
      <div className="bg-zinc-900/20 border border-zinc-800/50 rounded-[2.5rem] p-10 sm:p-14 shadow-2xl backdrop-blur-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <FileText className="w-32 h-32" />
        </div>
        
        <article className="prose prose-invert max-w-none relative z-10">
          <div className="whitespace-pre-line text-zinc-300 leading-relaxed font-light text-lg space-y-6">
            {narrative.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="mb-6 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>

      {/* Footer Actions */}
      <div className="flex justify-center gap-4 mt-4">
        <button className="flex items-center gap-2 px-6 py-3 text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
          <Share2 className="w-4 h-4" />
          Share Results
        </button>
      </div>
    </motion.div>
  );
}
