"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, DollarSign, ExternalLink, Zap } from "lucide-react";

export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  tags: string[];
  type: string; // Full-time, Remote, etc.
}

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative overflow-hidden rounded-3xl border border-zinc-800/50 bg-zinc-900/20 backdrop-blur-xl transition-all duration-500 hover:bg-zinc-900/40 hover:border-zinc-700/50 p-8 flex flex-col gap-6"
    >
      {/* AI Match Score Badge */}
      <div className="absolute top-6 right-6">
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
            <Zap className="w-3.5 h-3.5 fill-emerald-500" />
            <span className="text-xs font-bold">{job.matchScore}% Match</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-zinc-500 text-sm font-light">
          <Briefcase className="w-4 h-4" />
          <span>{job.company}</span>
        </div>
        <h3 className="text-2xl font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
          {job.role}
        </h3>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-zinc-400 font-light">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <DollarSign className="w-4 h-4" />
          <span>{job.salary}</span>
        </div>
        <div className="px-2.5 py-1 bg-zinc-800/50 rounded-lg text-xs uppercase tracking-widest">
          {job.type}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 border border-zinc-800/50 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <button 
        onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(job.role + " at " + job.company + " jobs")}`, '_blank')}
        className="mt-4 flex items-center justify-center gap-2 w-full py-4 bg-zinc-800/50 text-zinc-100 rounded-2xl hover:bg-emerald-500 hover:text-zinc-900 transition-all font-medium group/btn active-cursor-magnetic"
      >
        View Opportunity
        <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
      </button>
    </motion.div>
  );
}
