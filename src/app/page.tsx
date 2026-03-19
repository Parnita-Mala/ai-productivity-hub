"use client";

import { motion } from "framer-motion";
import { FileText, Youtube, Briefcase, BookOpen } from "lucide-react";
import Link from "next/link";
import Auth from "@/components/resume/Auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const TOOLS = [
  {
    title: "Resume Architect",
    description: "Build an ATS-optimized, professional resume with AI precision.",
    icon: FileText,
    href: "/resume",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "group-hover:border-cyan-500/50",
  },
  {
    title: "Thought Archive",
    description: "An organized, searchable sanctuary for your thoughts and observations.",
    icon: BookOpen,
    href: "/notes",
    color: "from-purple-500/20 to-pink-500/20",
    border: "group-hover:border-pink-500/50",
  },
  {
    title: "Visual Scribe",
    description: "Convert complex visual lectures and YouTube videos into structured narratives.",
    icon: Youtube,
    href: "/youtube",
    color: "from-red-500/20 to-orange-500/20",
    border: "group-hover:border-red-500/50",
  },
  {
    title: "Career Navigator",
    description: "AI-assisted job search using Firecrawl to find your perfect match.",
    icon: Briefcase,
    href: "/jobs",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "group-hover:border-emerald-500/50",
  },
];

export default function Home() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center p-6 sm:p-12 font-sans selection:bg-zinc-800">
        <div className="max-w-5xl w-full flex flex-col items-center gap-16">
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
              Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">Vantage.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light">
              &quot;In the quiet of the sanctuary, true productivity takes flight.&quot;
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {TOOLS.map((tool, index) => (
              <Link href={tool.href} key={tool.title} className="group outline-none block">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative overflow-hidden h-full min-h-[160px] p-8 rounded-3xl border border-zinc-800/50 bg-zinc-900/20 backdrop-blur-xl transition-all duration-500 hover:bg-zinc-900/40 ${tool.border}`}
                >
                  {/* Gradient Background effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${tool.color} pointer-events-none`} />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full gap-4">
                    <div className="p-3 bg-zinc-800/50 w-fit rounded-xl ring-1 ring-zinc-700/50 group-hover:ring-zinc-600 transition-all">
                      <tool.icon className="w-6 h-6 text-zinc-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-zinc-100 mb-2">{tool.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed font-light">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
          
          {/* Footer */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex gap-6 mt-8 w-full justify-center text-sm text-zinc-500 items-center pb-12"
          >
            <span className="hover:text-zinc-300 transition-colors cursor-pointer">The Manifesto</span>
            <div className="h-4 w-[1px] bg-zinc-800" />
            <span className="text-zinc-600 font-mono tracking-tighter">SANCTUARY v1.2.0</span>
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
