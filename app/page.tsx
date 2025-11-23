"use client";

import { races } from "@/lib/data";
import { useApp } from "@/lib/context/AppContext";
import { RaceCard } from "@/components/RaceCard";
import { motion } from "framer-motion";

export default function HubPage() {
  const { revealState } = useApp();

  const completedCount = Object.values(revealState).filter(Boolean).length;
  const totalRaces = races.length;
  const progress = (completedCount / totalRaces) * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 text-center py-10">
          <span className="text-[#e10600] font-bold tracking-widest text-sm uppercase mb-2 block">
            Off-Season 2024/25
          </span>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase mb-4">
            Race Calendar
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Five legendary weekends to bridge the gap to 2026. Watch the docs,
            place your bets, and relive the history.
          </p>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-xs text-gray-500 uppercase font-bold mb-1">
              <span>Season Progress</span>
              <span>
                {completedCount} / {totalRaces} Rounds
              </span>
            </div>
            <div className="h-2 bg-[#1f1f2e] rounded-full overflow-hidden border border-gray-700">
              <div
                className="h-full bg-[#e10600] transition-all duration-1000"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {races.map((race, idx) => (
            <motion.div
              key={race.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <RaceCard race={race} isComplete={!!revealState[race.id]} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
