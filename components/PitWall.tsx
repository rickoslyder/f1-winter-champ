"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, Send } from "lucide-react";
import { Race } from "@/lib/data";
import { cn } from "@/lib/utils";

interface PitWallProps {
  race: Race;
}

interface Message {
  role: "user" | "model";
  text: string;
}

export function PitWall({ race }: PitWallProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: `Radio check. I am your Race Engineer for the ${race.year} ${race.gp}. Ask me about the regulations, the drivers, or the history of this race.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;

    const userMsg: Message = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const systemPrompt = `You are a knowledgeable Formula 1 Historian and Race Engineer AI.
    The user is currently watching the ${race.year} ${race.gp} at ${race.track}.

    Context about this race:
    - Theme: ${race.theme}
    - Description: ${race.description}
    - Key Lore: ${race.lore}
    - Winner: ${race.results.winner}

    Your goal is to enhance their viewing experience.
    - Keep answers concise (under 3 paragraphs).
    - Use F1 terminology (paddock, stint, tyre compound, degradation).
    - If they ask about results, give them a spoiler warning first or answer vaguely if not explicitly asked for the winner.
    - Be enthusiastic about the legendary status of this race.`;

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          systemInstruction: systemPrompt,
        }),
      });

      if (!response.ok) throw new Error("API call failed");
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "model", text: data.text || "Radio check... interference." },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Copy that, we have a technical issue. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#1f1f2e] border border-gray-700 rounded-lg h-[500px] flex flex-col">
      <div className="p-4 border-b border-gray-700 bg-black/20 flex justify-between items-center">
        <h3 className="font-bold flex items-center gap-2 text-white">
          <Sparkles className="text-[#e10600]" size={18} /> THE PIT WALL
        </h3>
        <span className="text-xs font-mono text-gray-500 uppercase">
          AI Powered
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={cn(
              "flex",
              msg.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[80%] p-3 rounded-lg text-sm",
                msg.role === "user"
                  ? "bg-[#e10600] text-white"
                  : "bg-gray-700 text-gray-200"
              )}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-700 p-3 rounded-lg flex gap-1 items-center h-10">
              <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-500 mb-2 uppercase font-bold">
            Suggested Transmission:
          </p>
          <div className="flex flex-wrap gap-2">
            {race.aiPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="text-xs bg-white/5 hover:bg-white/10 border border-gray-600 rounded px-2 py-1 text-gray-300 transition-colors text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t border-gray-700 bg-black/20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about regulations, history, or strategy..."
            className="flex-1 bg-[#15151e] border border-gray-600 rounded px-4 py-2 text-sm text-white focus:border-[#e10600] outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#e10600] hover:bg-[#c40500] text-white p-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}


