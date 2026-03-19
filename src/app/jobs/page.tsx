"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Filter, Briefcase, GraduationCap, Map as MapIcon, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { JobCard, Job } from "@/components/jobs/JobCard";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const MOCK_JOBS: Job[] = [
  {
    id: "1",
    role: "Senior AI Product Designer",
    company: "Vantage Labs",
    location: "Remote / San Francisco",
    salary: "$180k - $240k",
    matchScore: 98,
    tags: ["React", "AI/ML", "Framer"],
    type: "Full-time",
  },
  {
    id: "2",
    role: "Full-stack Engineer",
    company: "Sanctuary AI",
    location: "Global Remote",
    salary: "$140k - $190k",
    matchScore: 92,
    tags: ["Next.js", "Supabase", "TypeScript"],
    type: "Full-time",
  },
  {
    id: "3",
    role: "Visual Communications Specialist",
    company: "Creative Flow",
    location: "New York, NY",
    salary: "$90k - $130k",
    matchScore: 85,
    tags: ["Motion", "Branding", "UI/UX"],
    type: "Contract",
  },
  {
    id: "4",
    role: "AI Data Architect",
    company: "Neural Nexus",
    location: "Remote",
    salary: "$200k+",
    matchScore: 78,
    tags: ["Python", "Scale", "LLMs"],
    type: "Full-time",
  }
];

export default function CareerNavigator() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Job[]>(MOCK_JOBS);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const response = await fetch('/api/jobs/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery }),
      });
      const data = await response.json();
      
      if (data.jobs && Array.isArray(data.jobs) && data.jobs.length > 0) {
        setResults(data.jobs);
      } else {
        // Fallback to local filtering if AI fails
        const filtered = MOCK_JOBS.filter(job => 
          job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        );
        setResults(filtered);
      }
    } catch (err) {
      console.error('Scouting error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#030305] text-zinc-100 font-sans selection:bg-zinc-800 relative overflow-x-hidden">
        {/* Background System */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-700/20 blur-[120px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-orange-600/15 blur-[100px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '10s' }} />
          <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-red-600/15 blur-[140px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '12s' }} />
          <div className="absolute top-[40%] left-[10%] w-[30vw] h-[30vw] bg-pink-500/15 blur-[120px] rounded-full mix-blend-lighten animate-pulse" style={{ animationDuration: '11s' }} />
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
          {/* Main Content */}
          <div className="pt-4">
            {/* Search Command Center */}
          <div className="max-w-4xl mx-auto w-full mb-20 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
                Find your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">next destination.</span>
              </h2>
              <p className="text-lg text-zinc-400 font-light max-w-xl mx-auto">
                Our agents scour the digital landscape to find roles that align perfectly with your unique signature.
              </p>
            </div>

            <form onSubmit={handleSearch} className="relative group max-w-2xl mx-auto">
              <div className="absolute left-6 top-1/2 -translate-y-1/2">
                <Search className="w-6 h-6 text-zinc-500" />
              </div>
              <input
                type="text"
                placeholder="Design, Engineering, AI..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/40 border-2 border-zinc-800/50 focus:border-emerald-500/30 rounded-full py-6 pl-16 pr-20 text-lg text-zinc-100 placeholder:text-zinc-600 outline-none backdrop-blur-xl transition-all shadow-2xl"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-emerald-500 text-zinc-900 rounded-full hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
              >
                <Sparkles className={`w-6 h-6 ${isSearching ? 'animate-spin' : ''}`} />
              </button>
            </form>

            {/* Categories */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {[
                { label: "Engineering", icon: Briefcase },
                { label: "Design", icon: Filter },
                { label: "AI & ML", icon: Sparkles },
                { label: "Marketing", icon: GraduationCap },
                { label: "Remote", icon: MapIcon },
              ].map((cat) => (
                <button key={cat.label} className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900/40 border border-zinc-800/50 rounded-full text-sm font-light text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-all">
                  <cat.icon className="w-4 h-4" />
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="space-y-8">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-medium">Curated Opportunities <span className="text-zinc-500 font-light ml-2">({results.length})</span></h3>
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <span>Sort by: <span className="text-zinc-100 cursor-pointer">Match Score</span></span>
              </div>
            </div>
            
            <AnimatePresence mode="popLayout">
              {isSearching ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 py-20"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-[280px] rounded-3xl bg-zinc-900/20 animate-pulse border border-zinc-800/50" />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  {results.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}
