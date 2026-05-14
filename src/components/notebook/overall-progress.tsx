"use client";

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

interface OverallProgressProps {
  weeks: WeekData[];
}

export function OverallProgress({ weeks }: OverallProgressProps) {
  const totalTasks = weeks.reduce((acc, week) => acc + week.tasks.length, 0);
  const completedTasks = weeks.reduce(
    (acc, week) => acc + week.tasks.filter((t) => t.completed).length,
    0
  );
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // Render a single line row - content sits in the white space above the notebook line
  const LineRow = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
    <div 
      className={`flex items-start ${className}`}
      style={{ 
        height: "24px",
        paddingTop: "3px",
      }}
    >
      {children}
    </div>
  );

  return (
    <div 
      className="h-full flex flex-col"
      style={{ paddingLeft: "24px" }}
    >
      {/* Line 1: Title */}
      <LineRow>
        <h2 className="text-sm font-serif font-semibold text-[#5a2d42] leading-none">
          Overall Progress
        </h2>
      </LineRow>
      
      {/* Line 2: Task count */}
      <LineRow>
        <p className="text-xs text-[#6b7b8a] leading-none">
          {completedTasks} of {totalTasks} tasks completed
        </p>
      </LineRow>

      {/* Line 3: Progress bar */}
      <LineRow>
        <PencilProgressBar 
          progress={overallProgress} 
          width={160} 
          height={12} 
        />
      </LineRow>

      {/* Line 4: Percentage */}
      <LineRow>
        <p className="text-lg font-serif font-bold text-[#5a2d42] leading-none">
          {Math.round(overallProgress)}%
        </p>
      </LineRow>

      {/* Line 5: Empty spacer */}
      <LineRow />

      {/* Line 6: By Week header */}
      <LineRow>
        <p className="text-xs text-[#6b7b8a] uppercase tracking-wider leading-none">
          By Week
        </p>
      </LineRow>
      
      {/* Lines 7-16: Weekly bars (one per week) */}
      {weeks.map((week) => {
        const weekCompleted = week.tasks.filter((t) => t.completed).length;
        const weekTotal = week.tasks.length;
        const weekProgress = weekTotal > 0 ? (weekCompleted / weekTotal) * 100 : 0;
        
        return (
          <LineRow key={week.weekNumber} className="gap-2">
            <span className="text-xs text-[#5a2d42] w-8 flex-shrink-0 leading-none">
              W{week.weekNumber}
            </span>
            <PencilProgressBar 
              progress={weekProgress} 
              width={100} 
              height={8} 
            />
          </LineRow>
        );
      })}
    </div>
  );
}
