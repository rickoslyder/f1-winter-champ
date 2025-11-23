"use client";

import { useState, useEffect } from "react";
import { useLocalStorage } from "@/lib/hooks/useLocalStorage";
import { cn } from "@/lib/utils";

interface BingoCardProps {
  raceId: number;
  items: string[];
}

export function BingoCard({ raceId, items }: BingoCardProps) {
  const [state, setState] = useLocalStorage<boolean[]>(
    `bingo_${raceId}`,
    Array(9).fill(false)
  );

  const toggle = (index: number) => {
    const newState = [...state];
    newState[index] = !newState[index];
    setState(newState);
  };

  const checkWin = () => {
    const wins = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // cols
      [0, 4, 8],
      [2, 4, 6], // diags
    ];
    return wins.some((line) => line.every((i) => state[i]));
  };

  const isWinner = checkWin();

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold italic">SUNDAY BINGO</h3>
        {isWinner && (
          <span className="bg-[#e10600] px-3 py-1 rounded text-sm font-bold animate-pulse">
            BINGO!
          </span>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => toggle(idx)}
            className={cn(
              "bingo-cell h-24 p-2 text-xs md:text-sm font-semibold rounded border-2 flex items-center justify-center text-center transition-all",
              state[idx]
                ? "active border-[#e10600] bg-[#e10600] text-white animate-pop"
                : "border-gray-700 bg-[#1f1f2e] text-gray-300 hover:border-gray-500"
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="text-gray-500 text-xs mt-2 text-center">
        Tap tiles as they happen on screen.
      </p>
    </div>
  );
}


