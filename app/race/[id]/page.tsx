"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Flag,
  MapPin,
  AlertTriangle,
  Tv,
  Clock,
  MessageSquare,
  Info,
  Sparkles,
  CheckCircle,
  Share2,
} from "lucide-react";
import { races } from "@/lib/data";
import { useApp } from "@/lib/context/AppContext";
import { TabButton } from "@/components/TabButton";
import { PredictionForm } from "@/components/PredictionForm";
import { BingoCard } from "@/components/BingoCard";
import { PitWall } from "@/components/PitWall";
import { cn } from "@/lib/utils";

export default function RaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const raceId = parseInt(id);
  const race = races.find((r) => r.id === raceId);
  const { predictions, savePrediction, revealState, revealRace } = useApp();

  const [activeTab, setActiveTab] = useState<
    "friday" | "saturday" | "sunday" | "pitwall"
  >("friday");
  const [hypeIntro, setHypeIntro] = useState("");
  const [loadingHype, setLoadingHype] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!race) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl">Race not found</h1>
        <Link href="/" className="text-[#e10600] underline mt-4 block">
          Return to Hub
        </Link>
      </div>
    );
  }

  const isRevealed = !!revealState[race.id];

  const generateHype = async () => {
    setLoadingHype(true);
    const prompt = `Write a short, high-energy, cinematic TV introduction script for the ${race.year} ${race.gp}. Focus on the theme: "${race.theme}". Keep it under 100 words. Make it sound like a dramatic sports announcer.`;
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          systemInstruction: "You are a dramatic Formula 1 TV announcer.",
        }),
      });
      const data = await response.json();
      setHypeIntro(data.text);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingHype(false);
    }
  };

  const handleShare = () => {
    const pred = predictions[raceId];
    if (!pred) return;

    const score = (() => {
      let s = 0;
      if (
        pred.winner
          .toLowerCase()
          .includes(race.results.winner.toLowerCase().split(" ").pop() || "")
      )
        s += 10;
      if (
        pred.dnf
          .toLowerCase()
          .includes(race.results.firstDNF.toLowerCase().split(" ").pop() || "")
      )
        s += 10;
      if (
        pred.dotd
          .toLowerCase()
          .includes(race.results.dotd.toLowerCase().split(" ").pop() || "")
      )
        s += 5;
      return s;
    })();

    const text = `I scored ${score} points at the ${race.year} ${race.gp}! #F1WinterChamp`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => router.push("/")}
          className="mb-4 flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <X size={16} className="mr-1" /> Back to Hub
        </button>

        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#1f1f2e] to-[#252535] border border-gray-700 mb-8 p-8">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Flag size={200} />
          </div>
          <div className="relative z-10">
            <span className="text-[#e10600] font-bold tracking-widest text-sm">
              {race.round} // {race.year}
            </span>
            <h1 className="text-4xl md:text-5xl font-black italic mt-2 mb-4 uppercase">
              {race.gp}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-1">
                <MapPin size={16} className="text-[#e10600]" /> {race.track}
              </span>
              <span className="flex items-center gap-1">
                <AlertTriangle size={16} className="text-[#e10600]" />{" "}
                {race.theme}
              </span>
            </div>
          </div>
        </div>

        <div className="flex overflow-x-auto border-b border-gray-700 mb-6">
          <TabButton
            active={activeTab === "friday"}
            onClick={() => setActiveTab("friday")}
            icon={Tv}
            label="Friday: Briefing"
          />
          <TabButton
            active={activeTab === "saturday"}
            onClick={() => setActiveTab("saturday")}
            icon={Clock}
            label="Saturday: Quali"
          />
          <TabButton
            active={activeTab === "sunday"}
            onClick={() => setActiveTab("sunday")}
            icon={Flag}
            label="Sunday: Race"
          />
          <TabButton
            active={activeTab === "pitwall"}
            onClick={() => setActiveTab("pitwall")}
            icon={MessageSquare}
            label="Pit Wall"
            extraClass="text-[#e10600]"
          />
        </div>

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === "friday" && (
              <motion.div
                key="friday"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-6"
              >
                <div className="space-y-6">
                  <div className="bg-[#1f1f2e] p-6 rounded-lg border border-gray-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Info size={20} className="text-[#e10600]" />
                      LORE BRIEFING
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-4">
                      {race.description}
                    </p>
                    <div className="bg-black/20 p-4 rounded border-l-4 border-[#e10600]">
                      <p className="text-sm italic text-gray-400">
                        "{race.lore}"
                      </p>
                    </div>

                    {/* Gemini Feature 1: Hype Intro */}
                    <div className="mt-6 pt-6 border-t border-gray-700">
                      {!hypeIntro ? (
                        <button
                          onClick={generateHype}
                          disabled={loadingHype}
                          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-purple-900 to-indigo-900 hover:from-purple-800 hover:to-indigo-800 text-white font-bold py-3 rounded transition-all"
                        >
                          {loadingHype ? (
                            <span className="typing-dot bg-white w-2 h-2 rounded-full"></span>
                          ) : (
                            <>
                              <Sparkles size={18} /> ✨ Generate Hype Intro
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="animate-in fade-in zoom-in duration-300">
                          <p className="font-serif italic text-lg leading-relaxed text-gray-200">
                            "{hypeIntro}"
                          </p>
                          <button
                            onClick={() => setHypeIntro("")}
                            className="text-xs text-gray-500 mt-2 hover:text-white underline"
                          >
                            Clear
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="bg-[#1f1f2e] p-6 rounded-lg border border-gray-700">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Tv size={20} className="text-[#e10600]" />
                      WATCH LIST
                    </h3>
                    <div className="space-y-4">
                      <div className="block p-4 bg-white/5 rounded hover:bg-white/10 transition-colors cursor-pointer group">
                        <span className="text-xs text-[#e10600] font-bold uppercase mb-1 block">
                          Primary Watch
                        </span>
                        <h4 className="font-bold text-lg group-hover:text-[#e10600] transition-colors">
                          {race.doc.title}
                        </h4>
                        <p className="text-sm text-gray-400 mt-1">
                          Available on F1TV Pro
                        </p>
                      </div>
                      <div className="block p-4 bg-white/5 rounded hover:bg-white/10 transition-colors cursor-pointer group">
                        <span className="text-xs text-gray-500 font-bold uppercase mb-1 block">
                          Alternative
                        </span>
                        <h4 className="font-bold text-gray-300 group-hover:text-[#e10600] transition-colors">
                          {race.doc.alt}
                        </h4>
                        <p className="text-sm text-gray-400 mt-1">
                          {race.doc.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "saturday" && (
              <motion.div
                key="saturday"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl mx-auto"
              >
                <PredictionForm
                  raceId={race.id}
                  savedData={predictions[race.id]}
                  onSave={savePrediction}
                  showResults={isRevealed}
                  actualResults={race.results}
                />
              </motion.div>
            )}

            {activeTab === "sunday" && (
              <motion.div
                key="sunday"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-8"
              >
                <div>
                  <h3 className="text-2xl font-bold italic uppercase mb-2">
                    Race Control
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Open this view while watching the race replay.
                  </p>

                  <div className="bg-[#1f1f2e] p-6 rounded-lg border border-gray-700 text-center">
                    <h4 className="font-bold text-gray-300 mb-4">
                      POST-RACE ACTIONS
                    </h4>
                    {isRevealed ? (
                      <div className="text-center">
                        <CheckCircle
                          className="mx-auto text-green-500 mb-2"
                          size={32}
                        />
                        <p className="font-bold text-white">
                          Results Confirmed
                        </p>
                        <p className="text-sm text-gray-400">
                          Check Saturday tab for your score
                        </p>
                        <button
                          onClick={handleShare}
                          className="mt-4 flex items-center justify-center gap-2 mx-auto text-sm bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded transition-colors"
                        >
                          <Share2 size={16} />
                          {copied ? "Copied!" : "Share Result"}
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => revealRace(race.id)}
                        className="w-full bg-white text-black hover:bg-gray-200 font-bold py-3 rounded uppercase tracking-wider transition-colors"
                      >
                        Reveal Official Results
                      </button>
                    )}
                    <p className="text-xs text-gray-500 mt-4">
                      Warning: Spoilers immediately upon clicking.
                    </p>
                  </div>
                </div>
                <div>
                  <BingoCard raceId={race.id} items={race.bingo} />
                </div>
              </motion.div>
            )}

            {activeTab === "pitwall" && (
              <motion.div
                key="pitwall"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl mx-auto"
              >
                <p className="text-gray-400 mb-4">
                  Connect with the AI Race Historian to learn more about the
                  context, regulations, and stories of {race.year}.
                </p>
                <PitWall race={race} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}


