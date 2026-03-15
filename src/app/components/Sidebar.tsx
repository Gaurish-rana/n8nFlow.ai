import { 
  Sparkles, Plus, PanelLeft, Search, Package, FolderLock, 
  ChevronDown, FileText, FileEdit, Crown, UserPlus, CalendarDays, HelpCircle
} from "lucide-react";
import { Link } from "react-router";

export function Sidebar() {
  return (
    <div className="w-[248px] border-r border-[#1f1f1f] bg-[#0f0f0f] flex flex-col h-full shrink-0">
      <div className="h-14 flex items-center justify-between px-3 shrink-0 border-b border-[#1f1f1f]">
        <Link to="/" className="flex items-center gap-2 px-1">
          <div className="w-5 h-5 rounded flex items-center justify-center bg-[#8B5CF6]/20 text-[#8B5CF6]">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-sm text-[#a78bfa]">N8NFlow.AI</span>
        </Link>
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-[#1a1a1a] rounded text-[#a1a1aa] transition-colors">
            <Plus className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-[#1a1a1a] rounded text-[#a1a1aa] transition-colors">
            <PanelLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3 shrink-0">
        <div className="relative flex items-center">
          <div className="absolute left-2 text-[#52525b]">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Type a command or search..."
            className="w-full bg-[#1a1a1a] border border-[#27272a] rounded-md py-1.5 pl-8 pr-3 text-sm text-[#e4e4e7] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6] focus:border-[#8B5CF6] placeholder-[#52525b]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4" style={{ scrollbarWidth: 'thin' }}>
        {/* Workspace Section */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-1 py-1 text-[#a1a1aa] hover:bg-[#1a1a1a] rounded cursor-pointer group">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 opacity-70" />
              <span className="font-semibold text-xs tracking-wider uppercase text-[#a1a1aa]">Workspace</span>
            </div>
            <ChevronDown className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
          </div>
          <div className="space-y-0.5 mt-1">
            {['Drafts', 'Initial Concepts', 'Preliminary Ideas'].map((item) => (
              <div key={item} className="flex items-center gap-2 px-3 py-1.5 hover:bg-[#1a1a1a] rounded cursor-pointer text-[#a1a1aa] text-xs font-medium">
                <FileText className="w-4 h-4 opacity-70" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Private Section */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-1 py-1 text-[#a1a1aa] hover:bg-[#1a1a1a] rounded cursor-pointer group">
            <div className="flex items-center gap-2">
              <FolderLock className="w-4 h-4 opacity-70" />
              <span className="font-semibold text-xs tracking-wider uppercase text-[#a1a1aa]">Private</span>
            </div>
            <ChevronDown className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
          </div>
          <div className="space-y-0.5 mt-1">
            {[
              'Salary Details', 'Employee Evaluations', 'Confidential Strategy', 
              'Client Contracts', 'Performance Review Notes', 'Resignation Letter',
              'HR Cases', 'Private Meeting Minutes', 'Negotiation Documents', 'Bonus Structure'
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 px-3 py-1.5 hover:bg-[#1a1a1a] rounded cursor-pointer text-[#a1a1aa] text-xs font-medium">
                <FileEdit className="w-4 h-4 opacity-70" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 shrink-0 space-y-3">
        <div className="bg-[#8B5CF6] rounded-lg p-3 text-white flex gap-3 cursor-pointer hover:bg-[#7c3aed] transition-colors shadow-sm">
          <div className="mt-0.5">
            <Crown className="w-5 h-5 opacity-90" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-xs">Upgrade Plan</span>
            <span className="text-xs text-purple-200 font-medium">More access to the best models</span>
          </div>
        </div>

        <button className="w-full flex items-center justify-center gap-2 py-2 px-3 border border-[#27272a] rounded-md hover:bg-[#1a1a1a] transition-colors">
          <UserPlus className="w-4 h-4 text-[#a1a1aa]" />
          <span className="font-semibold text-xs text-[#a1a1aa]">Invite Members</span>
        </button>

        <div className="flex justify-between items-center px-1 pt-1 pb-2">
          <button className="p-1.5 text-[#52525b] hover:bg-[#1a1a1a] rounded transition-colors">
            <CalendarDays className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-[#52525b] hover:bg-[#1a1a1a] rounded transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
