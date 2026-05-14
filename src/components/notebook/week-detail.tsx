"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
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

interface WeekDetailProps {
  week: WeekData;
  onToggleTask: (taskId: string) => void;
  onUpdateNotes: (notes: string) => void;
}

export function WeekDetail({ week, onToggleTask }: WeekDetailProps) {
  const completedTasks = week.tasks.filter((t) => t.completed).length;
  const totalTasks = week.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div 
      className="h-full flex flex-col"
      style={{ 
        paddingLeft: "24px",
      }}
    >
      {/* Each row is 3.7% of container height to match ~27 lines in image */}
      
      {/* Progress indicator row */}
      <div 
        className="flex items-end gap-3"
        style={{ height: "3.7%", minHeight: "20px" }}
      >
        <span className="text-xs text-[#6b7b8a] pb-[1px]">
          {completedTasks}/{totalTasks} complete
        </span>
        <div className="pb-[3px]">
          <PencilProgressBar progress={progress} width={100} height={10} />
        </div>
      </div>

      {/* Empty line spacer */}
      <div style={{ height: "3.7%", minHeight: "20px" }} />

      {/* Tasks label row */}
      <div 
        className="flex items-end"
        style={{ height: "3.7%", minHeight: "20px" }}
      >
        <span className="text-xs font-medium text-[#6b7b8a] uppercase tracking-wider pb-[1px]">
          Tasks
        </span>
      </div>

      {/* Task items */}
      <div className="flex-1">
        {week.tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-end"
            style={{ height: "3.7%", minHeight: "20px" }}
          >
            <button
              onClick={() => onToggleTask(task.id)}
              className={cn(
                "flex items-end gap-3 text-left w-full pb-[1px]",
                "transition-colors hover:bg-[#5a2d42]/5 rounded-sm",
                task.completed && "opacity-70"
              )}
            >
              {/* Checkbox */}
              <div
                className={cn(
                  "flex-shrink-0 w-3 h-3 rounded-sm border flex items-center justify-center transition-colors mb-[1px]",
                  task.completed
                    ? "bg-[#5a2d42] border-[#5a2d42]"
                    : "border-[#9ca3af] hover:border-[#5a2d42]"
                )}
              >
                {task.completed && <Check className="h-2 w-2 text-white" strokeWidth={3} />}
              </div>
              
              {/* Task text */}
              <span
                className={cn(
                  "text-[#2d3748] text-xs",
                  task.completed && "line-through text-[#9ca3af]"
                )}
              >
                {task.title}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
