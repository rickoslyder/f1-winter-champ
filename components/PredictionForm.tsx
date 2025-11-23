"use client";

import { useState, useEffect } from "react";
import { Trophy } from "lucide-react";

interface PredictionFormProps {
  raceId: number;
  savedData?: { winner: string; dnf: string; dotd: string };
  onSave: (raceId: number, data: any) => void;
  showResults: boolean;
  actualResults: { winner: string; firstDNF: string; dotd: string };
}

export function PredictionForm({
  raceId,
  savedData,
  onSave,
  showResults,
  actualResults,
}: PredictionFormProps) {
  const [preds, setPreds] = useState(
    savedData || { winner: "", dnf: "", dotd: "" }
  );

  useEffect(() => {
    if (savedData) setPreds(savedData);
  }, [savedData]);

  const handleSubmit = () => {
    onSave(raceId, preds);
  };

  const getScore = () => {
    if (!showResults) return 0;
    let score = 0;
    if (
      preds.winner
        .toLowerCase()
        .includes(actualResults.winner.toLowerCase().split(" ").pop() || "")
    )
      score += 10;
    if (
      preds.dnf
        .toLowerCase()
        .includes(actualResults.firstDNF.toLowerCase().split(" ").pop() || "")
    )
      score += 10;
    if (
      preds.dotd
        .toLowerCase()
        .includes(actualResults.dotd.toLowerCase().split(" ").pop() || "")
    )
      score += 5;
    return score;
  };

  return (
    <div className="bg-[#1f1f2e] p-6 rounded-lg border border-gray-700">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="text-[#e10600]" size={20} />
            PREDICTIONS
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Lock in your bets before lights out.
          </p>
        </div>
        {showResults && (
          <div className="text-right">
            <span className="block text-xs text-gray-400 uppercase">
              Points Earned
            </span>
            <span className="text-3xl font-bold text-[#e10600]">
              {getScore()}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
            Race Winner
          </label>
          {showResults ? (
            <div className="flex justify-between items-center bg-black/20 p-3 rounded border border-gray-700">
              <span className="text-gray-400">You: {preds.winner}</span>
              <span className="text-[#e10600] font-bold">
                Result: {actualResults.winner}
              </span>
            </div>
          ) : (
            <input
              type="text"
              placeholder="e.g. Hamilton"
              className="w-full bg-black/20 border border-gray-700 rounded p-3 text-white focus:border-[#e10600] outline-none"
              value={preds.winner}
              onChange={(e) => setPreds({ ...preds, winner: e.target.value })}
            />
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
            First DNF (Name or Team)
          </label>
          {showResults ? (
            <div className="flex justify-between items-center bg-black/20 p-3 rounded border border-gray-700">
              <span className="text-gray-400">You: {preds.dnf}</span>
              <span className="text-[#e10600] font-bold">
                Result: {actualResults.firstDNF}
              </span>
            </div>
          ) : (
            <input
              type="text"
              placeholder="e.g. Latifi"
              className="w-full bg-black/20 border border-gray-700 rounded p-3 text-white focus:border-[#e10600] outline-none"
              value={preds.dnf}
              onChange={(e) => setPreds({ ...preds, dnf: e.target.value })}
            />
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
            Driver of the Day
          </label>
          {showResults ? (
            <div className="flex justify-between items-center bg-black/20 p-3 rounded border border-gray-700">
              <span className="text-gray-400">You: {preds.dotd}</span>
              <span className="text-[#e10600] font-bold">
                Result: {actualResults.dotd}
              </span>
            </div>
          ) : (
            <input
              type="text"
              placeholder="e.g. Norris"
              className="w-full bg-black/20 border border-gray-700 rounded p-3 text-white focus:border-[#e10600] outline-none"
              value={preds.dotd}
              onChange={(e) => setPreds({ ...preds, dotd: e.target.value })}
            />
          )}
        </div>
      </div>

      {!showResults && (
        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-[#e10600] hover:bg-[#c40500] text-white font-bold py-3 rounded uppercase tracking-wider transition-colors"
        >
          Lock In Predictions
        </button>
      )}
    </div>
  );
}


