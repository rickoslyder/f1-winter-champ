"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";

export function Navbar() {
  const { totalScore } = useApp();

  return (
    <nav className="border-b border-gray-800 bg-[#15151e] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <Trophy className="text-[#e10600] group-hover:scale-110 transition-transform" />
          <span className="font-black italic text-xl tracking-tighter">
            WINTER WORLD CHAMPIONSHIP
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <span className="block text-xs text-gray-400 uppercase">
              Season Score
            </span>
            <span className="font-mono font-bold text-[#e10600] text-xl">
              {totalScore} PTS
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

