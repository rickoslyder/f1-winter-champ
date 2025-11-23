import Link from "next/link";
import { MapPin, CheckCircle } from "lucide-react";
import { Race } from "@/lib/data";
import { cn } from "@/lib/utils";

interface RaceCardProps {
  race: Race;
  isComplete: boolean;
}

export function RaceCard({ race, isComplete }: RaceCardProps) {
  return (
    <Link
      href={`/race/${race.id}`}
      className="card-hover bg-[#1f1f2e] rounded-lg border border-gray-700 overflow-hidden cursor-pointer group block transition-transform hover:-translate-y-1"
    >
      <div className="h-2 bg-[#e10600] w-0 group-hover:w-full transition-all duration-300"></div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span className="text-xs font-bold text-gray-500 border border-gray-600 px-2 py-1 rounded">
            {race.round}
          </span>
          <span className="text-gray-400 font-mono text-sm">{race.year}</span>
        </div>
        <h2 className="text-2xl font-bold italic uppercase mb-2 group-hover:text-[#e10600] transition-colors">
          {race.gp}
        </h2>
        <p className="text-sm text-gray-400 flex items-center gap-2 mb-4">
          <MapPin size={14} /> {race.track}
        </p>
        <p className="text-sm text-gray-300 line-clamp-2">{race.theme}</p>
      </div>
      <div className="px-6 py-4 bg-black/20 border-t border-gray-700 flex justify-between items-center">
        <span className="text-xs font-bold text-gray-400 uppercase">
          Status
        </span>
        {isComplete ? (
          <span className="flex items-center gap-1 text-green-500 text-xs font-bold uppercase">
            <CheckCircle size={12} /> Complete
          </span>
        ) : (
          <span className="flex items-center gap-1 text-gray-500 text-xs font-bold uppercase">
            Upcoming
          </span>
        )}
      </div>
    </Link>
  );
}


