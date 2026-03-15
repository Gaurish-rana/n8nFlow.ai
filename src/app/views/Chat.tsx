import { ChatInput } from "../components/ChatInput";
import { useEffect, useRef } from "react";
import { Copy, Edit2, Sparkles } from "lucide-react";

export function Chat() {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="h-full flex flex-col relative bg-[#0a0a0a]">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto pt-8 pb-32 px-4" style={{ scrollbarWidth: 'thin' }}>
        <div className="max-w-[736px] mx-auto space-y-8 flex flex-col">
          
          {/* User Message */}
          <div className="flex flex-col items-end gap-2 group animate-in fade-in slide-in-from-bottom-2">
            <div className="bg-[#1a1a1a] text-[#e4e4e7] px-5 py-3 rounded-2xl rounded-tr-sm max-w-[85%] sm:max-w-[75%] leading-relaxed border border-[#27272a]">
              I'm working on specs for an "Automated Savings Goals" feature in our app. Can you help me define the core problem it solves in one clear sentence?
            </div>
            <div className="flex items-center gap-1 text-[#52525b] opacity-0 group-hover:opacity-100 transition-opacity pr-2">
              <button className="p-1.5 hover:text-[#a1a1aa] hover:bg-[#1a1a1a] rounded-md transition-colors" title="Copy">
                <Copy className="w-4 h-4" />
              </button>
              <button className="p-1.5 hover:text-[#a1a1aa] hover:bg-[#1a1a1a] rounded-md transition-colors" title="Edit">
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* AI Responding Indicator */}
          <div className="flex items-start gap-4 animate-in fade-in slide-in-from-bottom-2 delay-300 fill-mode-both">
            <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center bg-[#8B5CF6]/20 text-[#8B5CF6] shadow-sm mt-1">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1.5 h-10 px-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '450ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '600ms' }} />
            </div>
          </div>

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent pt-10 pb-6 px-4">
        <div className="max-w-[736px] mx-auto flex flex-col items-center gap-3">
          <ChatInput />
          <p className="text-xs text-[#52525b] font-medium text-center">
            I'm an AI providing information only. My responses may be incorrect and shouldn't be the sole source.
          </p>
        </div>
      </div>
    </div>
  );
}