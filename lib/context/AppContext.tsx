"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage } from "@/lib/hooks/useLocalStorage";
import { races } from "@/lib/data";

interface Predictions {
  [raceId: number]: {
    winner: string;
    dnf: string;
    dotd: string;
  };
}

interface RevealState {
  [raceId: number]: boolean;
}

interface AppContextType {
  predictions: Predictions;
  revealState: RevealState;
  totalScore: number;
  savePrediction: (raceId: number, data: any) => void;
  revealRace: (raceId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [predictions, setPredictions] = useLocalStorage<Predictions>(
    "f1_winter_predictions",
    {}
  );
  const [revealState, setRevealState] = useLocalStorage<RevealState>(
    "f1_winter_reveal",
    {}
  );
  const [totalScore, setTotalScore] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Calculate score
    const score = Object.keys(revealState).reduce((acc, raceIdStr) => {
      const raceId = parseInt(raceIdStr);
      if (!revealState[raceId] || !predictions[raceId]) return acc;

      const pred = predictions[raceId];
      const race = races.find((r) => r.id === raceId);
      if (!race) return acc;
      const actual = race.results;

      let s = 0;
      if (
        pred.winner
          .toLowerCase()
          .includes(actual.winner.toLowerCase().split(" ").pop() || "")
      )
        s += 10;
      if (
        pred.dnf
          .toLowerCase()
          .includes(actual.firstDNF.toLowerCase().split(" ").pop() || "")
      )
        s += 10;
      if (
        pred.dotd
          .toLowerCase()
          .includes(actual.dotd.toLowerCase().split(" ").pop() || "")
      )
        s += 5;
      return acc + s;
    }, 0);

    setTotalScore(score);
  }, [predictions, revealState]);

  const savePrediction = (raceId: number, data: any) => {
    setPredictions((prev) => ({ ...prev, [raceId]: data }));
  };

  const revealRace = (raceId: number) => {
    setRevealState((prev) => ({ ...prev, [raceId]: true }));
  };

  if (!mounted) {
    return null; // or a loading spinner, prevents hydration mismatch
  }

  return (
    <AppContext.Provider
      value={{
        predictions,
        revealState,
        totalScore,
        savePrediction,
        revealRace,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}


