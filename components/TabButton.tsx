import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: LucideIcon;
  label: string;
  extraClass?: string;
}

export function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
  extraClass,
}: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-6 py-3 font-bold uppercase tracking-wider transition-all duration-300 border-b-2 min-w-max",
        active
          ? "border-[#e10600] text-white bg-white/5"
          : "border-transparent text-gray-400 hover:text-white hover:bg-white/5",
        extraClass
      )}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}


