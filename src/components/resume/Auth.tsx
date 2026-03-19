"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { LogIn, LogOut, User as UserIcon, Loader2, Github } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Auth() {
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

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) return <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />;

  return (
    <div className="flex items-center gap-4">
      <AnimatePresence mode="wait">
        {user ? (
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-3"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 border border-zinc-800/50 rounded-full text-xs text-zinc-400">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              {user.email}
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-500/10 rounded-full transition-colors group"
              title="Logout"
            >
              <LogOut className="w-4 h-4 text-zinc-500 group-hover:text-red-400 transition-colors" />
            </button>
          </motion.div>
        ) : (
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-100 text-black rounded-xl text-sm font-semibold hover:bg-white transition-all shadow-lg shadow-white/5 active-cursor-magnetic"
          >
            <LogIn className="w-4 h-4" />
            Sign in with Google
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
