"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Auth from "@/components/resume/Auth";
import { ArrowLeft } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-zinc-800/50">
      <div className="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {!isHome && (
            <Link 
              href="/" 
              className="p-2 hover:bg-zinc-800/50 rounded-full transition-all group active-cursor-magnetic"
            >
              <ArrowLeft className="w-5 h-5 text-zinc-400 group-hover:text-zinc-100" />
            </Link>
          )}
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            Sanctuary Hub
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <Auth />
        </div>
      </div>
    </header>
  );
}
