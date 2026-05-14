"use client";

import { cn } from "@/lib/utils";

interface WeekNotesProps {
  weekNumber: number;
  notes: string;
  onUpdateNotes: (notes: string) => void;
}

export function WeekNotes({ notes, onUpdateNotes }: WeekNotesProps) {
  return (
    <div 
      className="h-full flex flex-col"
      style={{ paddingLeft: "24px" }}
    >
      {/* Notes textarea - uses percentage-based line height to match image */}
      <textarea
        value={notes}
        onChange={(e) => onUpdateNotes(e.target.value)}
        placeholder="Write your notes here..."
        className={cn(
          "flex-1 w-full resize-none",
          "bg-transparent border-none outline-none",
          "text-[#2d3748] text-xs placeholder:text-[#9ca3af]/60",
          "font-sans"
        )}
        style={{
          lineHeight: "1.85em",
          paddingTop: 0,
          paddingBottom: 0,
          paddingLeft: 0,
          paddingRight: 0,
        }}
      />
    </div>
  );
}
