"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Auth from "./resume/Auth";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-zinc-800 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-black flex items-center justify-center p-6 relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[120px] rounded-full" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center space-y-8 relative z-10"
        >
          <div className="mx-auto w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-500/10">
            <ShieldCheck className="w-10 h-10 text-orange-500" />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-100">Access Restricted</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              This sanctuary is reserved for verified architects. Please authenticate with your Google account to reveal your workspace.
            </p>
          </div>

          <div className="flex justify-center pt-4">
            <Auth />
          </div>

          <div className="flex items-center justify-center gap-2 text-[10px] uppercase font-bold tracking-[0.3em] text-orange-500/40">
            <Sparkles className="w-3 h-3" />
            Vantage Shield Active
          </div>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
