"use client";

import { motion } from "framer-motion";
import { Youtube, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";

interface UrlInputProps {
  onProcess: (url: string) => void;
  isLoading: boolean;
}

export function UrlInput({ onProcess, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    if (!youtubeRegex.test(url)) {
      setError("Please enter a valid YouTube URL");
      return;
    }

    setError("");
    onProcess(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-2xl mx-auto"
    >
      <form onSubmit={validateAndSubmit} className="relative group">
        <div className="absolute left-6 top-1/2 -translate-y-1/2">
          <Youtube className={`w-6 h-6 transition-colors ${url ? 'text-red-500' : 'text-zinc-500'}`} />
        </div>
        
        <input
          type="text"
          placeholder="Paste YouTube lecture or video link..."
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (error) setError("");
          }}
          className={`w-full bg-zinc-900/40 border-2 ${error ? 'border-red-500/50' : 'border-zinc-800/50'} focus:border-zinc-100/20 rounded-3xl py-6 pl-16 pr-20 text-lg text-zinc-100 placeholder:text-zinc-600 outline-none backdrop-blur-xl transition-all font-light shadow-2xl`}
        />

        <button
          type="submit"
          disabled={!url || isLoading}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-zinc-100 text-zinc-900 rounded-2xl hover:bg-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 disabled:hover:bg-zinc-100"
        >
          {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6" />}
        </button>
      </form>
      
      {error && (
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-sm mt-3 ml-6 font-light"
        >
          {error}
        </motion.p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-zinc-500 font-light uppercase tracking-widest">
        <span>Transcribe lectures</span>
        <span className="w-1 h-1 bg-zinc-700 rounded-full" />
        <span>Summarize tutorials</span>
        <span className="w-1 h-1 bg-zinc-700 rounded-full" />
        <span>Study faster</span>
      </div>
    </motion.div>
  );
}
