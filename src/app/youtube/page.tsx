"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Youtube, Play, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { UrlInput } from "@/components/youtube/UrlInput";
import { NarrativeResult } from "@/components/youtube/NarrativeResult";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function VisualScribe() {
  const [step, setStep] = useState<"input" | "processing" | "result">("input");
  const [videoUrl, setVideoUrl] = useState("");
  const [result, setResult] = useState<{ title: string; narrative: string } | null>(null);

  const handleProcess = async (url: string) => {
    setVideoUrl(url);
    setStep("processing");
    setResult(null);

    try {
      const response = await fetch("/api/youtube/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to process video");
      }

      setResult(data);
      setStep("result");
    } catch (error: any) {
      alert(error.message);
      setStep("input");
    }
  };

  const handleReset = () => {
    setStep("input");
    setVideoUrl("");
    setResult(null);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#030305] text-zinc-100 font-sans selection:bg-zinc-800 relative overflow-x-hidden">
        {/* Background System */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-700/20 blur-[120px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-orange-600/15 blur-[100px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '10s' }} />
          <div className="absolute bottom-[-10%] right-[20%] w-[60vw] h-[60vw] bg-red-600/15 blur-[140px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '12s' }} />
          <div className="absolute top-[40%] right-[10%] w-[30vw] h-[30vw] bg-pink-500/15 blur-[120px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '11s' }} />
        </div>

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

        <div className="relative z-10 p-6 sm:p-12 w-full max-w-7xl mx-auto flex flex-col min-h-screen">
          {/* Header */}
          <div className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-3 hover:bg-zinc-800/50 rounded-full transition-colors group">
                <ArrowLeft className="w-5 h-5 text-zinc-400 group-hover:text-zinc-100 transition-colors" />
              </Link>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">Visual Scribe</h1>
                <p className="text-sm font-light text-zinc-500 mt-1">Convert YouTube lectures into narratives</p>
              </div>
            </div>
            {step === "result" && (
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 /50 text-zinc-300 rounded-full hover:bg-zinc-800 hover:text-zinc-100 transition-all font-medium text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                New Video
              </button>
            )}
          </div>

          {/* Main Content Area */}
          <div className="flex-grow flex flex-col justify-center pb-20">
            <AnimatePresence mode="wait">
              {step === "input" && (
                <motion.div
                  key="input-step"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-12"
                >
                  <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                      Information, distilled into <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">clarity.</span>
                    </h2>
                    <p className="text-lg text-zinc-400 font-light">
                      Paste a link to any lecture, tutorial, or documentary to begin your transformation.
                    </p>
                  </div>
                  <UrlInput onProcess={handleProcess} isLoading={false} />
                </motion.div>
              )}

              {step === "processing" && (
                <motion.div
                  key="processing-step"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center gap-8 py-20"
                >
                  <div className="relative">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-32 h-32 rounded-full border-t-2 border-r-2 border-red-500/50 blur-sm"
                    />
                    <motion.div 
                      animate={{ rotate: -360 }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 w-32 h-32 rounded-full border-b-2 border-l-2 border-orange-500/30"
                    />
                    {/* Decorative Dotted Ring */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-[-12px] border border-dashed border-zinc-700/50 rounded-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-zinc-100 animate-pulse" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-medium tracking-tight">Distilling Insights...</h3>
                    <p className="text-zinc-500 font-light max-w-sm">Our AI is analyzing the visual narrative and transcribing the wisdom within.</p>
                  </div>
                </motion.div>
              )}

              {step === "result" && result && (
                <motion.div
                  key="result-step"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <NarrativeResult title={result.title} narrative={result.narrative} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Floating Tip */}
          <div className="mt-auto flex justify-center">
            <div className="px-6 py-3 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl backdrop-blur-xl flex items-center gap-3">
              <Play className="w-4 h-4 text-red-500" />
              <span className="text-xs text-zinc-500 font-light">Supports YouTube URLs from all educational categories.</span>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
