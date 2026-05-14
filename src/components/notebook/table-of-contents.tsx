"use client";

import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { PencilProgressBar } from "./pencil-progress-bar";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface WeekData {
  weekNumber: number;
  title: string;
  tasks: Task[];
  notes: string;
}

interface TableOfContentsProps {
  weeks: WeekData[];
  onSelectWeek: (weekNumber: number) => void;
}

export function TableOfContents({ weeks, onSelectWeek }: TableOfContentsProps) {
  return (
    <div 
      className="h-full flex flex-col"
      style={{ paddingLeft: "24px" }}
    >
      {/* Week list - each entry uses percentage-based height to match lines */}
      <div className="flex-1">
        {weeks.map((week) => {
          const weekCompleted = week.tasks.filter((t) => t.completed).length;
          const weekTotal = week.tasks.length;
          const weekProgress = weekTotal > 0 ? (weekCompleted / weekTotal) * 100 : 0;
          const isComplete = weekCompleted === weekTotal && weekTotal > 0;

          return (
            <button
              key={week.weekNumber}
              onClick={() => onSelectWeek(week.weekNumber)}
              className={cn(
                "w-full flex items-end gap-2 text-left",
                "transition-colors hover:bg-[#5a2d42]/5 rounded-sm",
                "group pb-[1px]"
              )}
              style={{ height: "3.7%", minHeight: "20px" }}
            >
              {/* Week number */}
              <span className="text-xs font-medium text-[#5a2d42] w-5 flex-shrink-0">
                {week.weekNumber}.
              </span>
              
              {/* Title */}
              <span 
                className={cn(
                  "text-xs text-[#2d3748] truncate flex-1",
                  isComplete && "text-[#6b7b8a] line-through"
                )}
              >
                {week.title}
              </span>
              
              {/* Progress bar */}
              <div className="pb-[2px]">
                <PencilProgressBar 
                  progress={weekProgress} 
                  width={80} 
                  height={10} 
                  className="flex-shrink-0"
                />
              </div>

              {/* Arrow */}
              <ChevronRight 
                className="h-3 w-3 text-[#9ca3af] group-hover:text-[#5a2d42] transition-colors flex-shrink-0" 
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
