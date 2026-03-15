import { PlusCircle, Globe, GraduationCap, ArrowUp } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

interface ChatInputProps {
  initialValue?: string;
  autoFocus?: boolean;
}

export function ChatInput({ initialValue = "", autoFocus = false }: ChatInputProps) {
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (value.trim()) {
      // In a real app we'd pass the message, for now just navigate to chat
      navigate("/chat/123");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full bg-[#09090b] rounded-[24px] border border-[#27272a] shadow-lg overflow-hidden flex flex-col transition-shadow focus-within:shadow-xl focus-within:border-[#3f3f46]">
      <div className="p-3 pb-0 min-h-[60px]">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus={autoFocus}
          placeholder="Click here to start the chat..."
          className="w-full bg-transparent resize-none outline-none text-[#e4e4e7] placeholder-[#a1a1aa] text-sm leading-relaxed"
          rows={1}
          style={{ minHeight: '24px' }}
        />
      </div>
      
      <div className="flex items-center justify-between p-3 pt-2">
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#27272a] rounded-md transition-colors" title="Attach">
            <PlusCircle className="w-5 h-5" />
          </button>
          <button className="p-1.5 text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#27272a] rounded-md transition-colors" title="Search web">
            <Globe className="w-5 h-5" />
          </button>
          <button className="p-1.5 text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#27272a] rounded-md transition-colors" title="Deep reasoning">
            <GraduationCap className="w-5 h-5" />
          </button>
        </div>
        
        <button 
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="p-1.5 rounded-md transition-colors flex items-center justify-center
            disabled:opacity-30 disabled:cursor-not-allowed
            text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#27272a]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
