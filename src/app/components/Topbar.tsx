import { History } from "lucide-react";

export function Topbar() {
  return (
    <div className="h-14 flex items-center justify-between px-4 border-b border-[#1f1f1f] bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-10 shrink-0">
      <div className="flex-1" />
      <div className="flex items-center">
        <button className="p-2 hover:bg-[#1a1a1a] rounded-md text-[#a1a1aa] transition-colors">
          <History className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}