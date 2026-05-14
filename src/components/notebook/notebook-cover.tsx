"use client";

import { cn } from "@/lib/utils";

interface NotebookCoverProps {
  isOpen: boolean;
  onClick: () => void;
}

export function NotebookCover({ isOpen, onClick }: NotebookCoverProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative cursor-pointer transition-all duration-700 ease-in-out group",
        "transform-gpu",
        isOpen && "scale-90 opacity-0 pointer-events-none"
      )}
    >
      {/* Notebook container with aspect ratio matching the image */}
      <div className="relative w-[320px] md:w-[400px] aspect-[0.8]">
        {/* Spiral binding on left side */}
        <div className="absolute left-0 top-0 bottom-0 w-6 z-20 flex flex-col justify-center gap-[14px] py-8">
          {Array.from({ length: 23 }).map((_, i) => (
            <div
              key={i}
              className="relative h-2 w-6"
            >
              {/* Spiral ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-700 via-zinc-500 to-zinc-700 rounded-full shadow-sm" />
              <div className="absolute top-0.5 left-0.5 right-0.5 h-1 bg-gradient-to-b from-zinc-400 to-transparent rounded-full opacity-60" />
            </div>
          ))}
        </div>

        {/* Cover image */}
        <div 
          className="absolute inset-0 ml-3 rounded-r-sm shadow-2xl overflow-hidden"
          style={{
            backgroundImage: `url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/91s2SIPbpQL._AC_SL1500_-CqiO4CuzjxDVMCz7JjyRk3Sx0wEB58.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "center right",
          }}
        >
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white/0 group-hover:text-white/90 font-serif text-lg tracking-wider transition-all duration-300 drop-shadow-lg">
              Click to Open
            </span>
          </div>
        </div>

        {/* Book edge/pages visible on left */}
        <div className="absolute left-3 top-1 bottom-1 w-2 bg-gradient-to-r from-stone-200 to-stone-100 rounded-l-sm" />
      </div>

      {/* Shadow underneath */}
      <div className="absolute -bottom-6 left-8 right-4 h-10 bg-black/25 blur-xl rounded-full -z-10" />
    </button>
  );
}
