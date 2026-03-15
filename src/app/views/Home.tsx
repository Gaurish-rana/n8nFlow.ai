import { Sparkles, MessageCircle } from "lucide-react";
import { ChatInput } from "../components/ChatInput";
import { RecentlyVisited } from "../components/RecentlyVisited";
import { useEffect, useState } from "react";

function Typewriter({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    setDisplayedText("");
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}</span>;
}

export function Home() {
  return (
    <div className="h-full flex flex-col items-center justify-center pt-10 pb-20 px-4 bg-black">
      <div className="flex flex-col items-center w-full max-w-[736px] space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Greeting / Logo */}
        <div className="flex items-center gap-3 mb-4 text-[#e4e4e7]">
          <div className="relative text-[#a855f7]">
            <MessageCircle className="w-8 h-8" strokeWidth={1.5} />
            <Sparkles className="w-3.5 h-3.5 absolute -top-1 -right-1" />
          </div>
          <h1 className="text-3xl font-medium tracking-tight">
            <Typewriter text="Good morning" />
          </h1>
        </div>

        {/* Input */}
        <div className="w-full">
          <ChatInput autoFocus />
        </div>

        {/* Recently Visited */}
        <div className="w-full pt-8">
          <RecentlyVisited />
        </div>
      </div>
    </div>
  );
}
