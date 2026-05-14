import { useState } from "react";

// ============================================================================
// TYPES
// ============================================================================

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

// ============================================================================
// UTILITY FUNCTION
// ============================================================================

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ============================================================================
// ICONS (inline SVG to avoid lucide-react dependency)
// ============================================================================

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6"/>
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}

function BookOpen({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  );
}

function Check({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  );
}

// ============================================================================
// PENCIL PROGRESS BAR
// ============================================================================

interface PencilProgressBarProps {
  progress: number;
  width?: number;
  height?: number;
  className?: string;
}

function PencilProgressBar({ 
  progress, 
  width = 100, 
  height = 12,
  className 
}: PencilProgressBarProps) {
  const fillWidth = (progress / 100) * width;
  
  const generateScribbleLines = () => {
    const lines: string[] = [];
    const numLines = Math.floor(height / 2.5);
    
    for (let i = 0; i < numLines; i++) {
      const y = 2 + (i * (height - 4) / (numLines - 1 || 1));
      let path = `M 2 ${y}`;
      
      let x = 2;
      while (x < fillWidth - 2) {
        const nextX = Math.min(x + 3 + Math.random() * 4, fillWidth - 2);
        const yOffset = (Math.random() - 0.5) * 1.5;
        path += ` L ${nextX} ${y + yOffset}`;
        x = nextX;
      }
      
      lines.push(path);
    }
    
    return lines;
  };

  const scribbleLines = generateScribbleLines();

  return (
    <div className={className}>
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        style={{ display: "block" }}
      >
        <rect
          x="1"
          y="1"
          width={width - 2}
          height={height - 2}
          fill="none"
          stroke="#9ca3af"
          strokeWidth="1"
          rx="2"
          strokeDasharray="2 1"
        />
        
        {progress > 0 && scribbleLines.map((path, i) => (
          <path
            key={i}
            d={path}
            fill="none"
            stroke="#5a2d42"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.6 + Math.random() * 0.3}
          />
        ))}
        
        {progress > 15 && (
          <>
            {Array.from({ length: Math.floor(fillWidth / 8) }).map((_, i) => {
              const x = 4 + i * 8 + (Math.random() - 0.5) * 2;
              if (x > fillWidth - 2) return null;
              return (
                <line
                  key={`cross-${i}`}
                  x1={x}
                  y1={3}
                  x2={x + 2}
                  y2={height - 3}
                  stroke="#5a2d42"
                  strokeWidth="0.5"
                  opacity={0.3}
                />
              );
            })}
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// NOTEBOOK COVER
// ============================================================================

interface NotebookCoverProps {
  isOpen: boolean;
  onClick: () => void;
}

function NotebookCover({ isOpen, onClick }: NotebookCoverProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative cursor-pointer transition-all duration-700 ease-in-out group",
        isOpen && "scale-90 opacity-0 pointer-events-none"
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative" style={{ width: "320px", aspectRatio: "0.8" }}>
        <div 
          className="absolute left-0 top-0 bottom-0 flex flex-col justify-center gap-[14px] py-8"
          style={{ width: "24px", zIndex: 20 }}
        >
          {Array.from({ length: 23 }).map((_, i) => (
            <div key={i} className="relative" style={{ height: "8px", width: "24px" }}>
              <div 
                className="absolute rounded-full"
                style={{
                  inset: 0,
                  background: "linear-gradient(to right, #3f3f46, #71717a, #3f3f46)",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
                }}
              />
              <div 
                className="absolute rounded-full"
                style={{
                  top: "2px",
                  left: "2px",
                  right: "2px",
                  height: "4px",
                  background: "linear-gradient(to bottom, #a1a1aa, transparent)",
                  opacity: 0.6
                }}
              />
            </div>
          ))}
        </div>

        <div 
          className="absolute overflow-hidden"
          style={{
            inset: 0,
            marginLeft: "12px",
            borderRadius: "0 2px 2px 0",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
            backgroundImage: `url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/91s2SIPbpQL._AC_SL1500_-CqiO4CuzjxDVMCz7JjyRk3Sx0wEB58.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "center right",
          }}
        >
          <div 
            className="absolute flex items-center justify-center transition-colors duration-300"
            style={{ inset: 0, backgroundColor: "rgba(0,0,0,0)" }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.1)"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0)"}
          >
            <span 
              className="transition-all duration-300"
              style={{ 
                fontFamily: "serif", 
                fontSize: "18px", 
                letterSpacing: "0.05em",
                color: "rgba(255,255,255,0)",
                textShadow: "0 1px 3px rgba(0,0,0,0.3)"
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.9)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0)"}
            >
              Click to Open
            </span>
          </div>
        </div>

        <div 
          className="absolute"
          style={{
            left: "12px",
            top: "4px",
            bottom: "4px",
            width: "8px",
            background: "linear-gradient(to right, #d6d3d1, #f5f5f4)",
            borderRadius: "2px 0 0 2px"
          }}
        />
      </div>

      <div 
        className="absolute"
        style={{
          bottom: "-24px",
          left: "32px",
          right: "16px",
          height: "40px",
          backgroundColor: "rgba(0,0,0,0.25)",
          filter: "blur(16px)",
          borderRadius: "9999px",
          zIndex: -10
        }}
      />
    </button>
  );
}

// ============================================================================
// NOTEBOOK PAGE
// ============================================================================

interface NotebookPageProps {
  children: React.ReactNode;
  pageNumber?: number;
  totalPages?: number;
  onPrevious?: () => void;
  onNext?: () => void;
  onClose?: () => void;
  onContents?: () => void;
  showNavigation?: boolean;
  className?: string;
  rightPageContent?: React.ReactNode;
  leftPageTitle?: string;
  rightPageTitle?: string;
  weekProgress?: number;
}

function NotebookPage({
  children,
  onPrevious,
  onNext,
  onClose,
  onContents,
  showNavigation = true,
  rightPageContent,
  leftPageTitle,
  rightPageTitle,
  weekProgress,
}: NotebookPageProps) {
  return (
    <div className="relative w-full" style={{ maxWidth: "64rem", margin: "0 auto" }}>
      <div 
        className="relative overflow-hidden"
        style={{
          aspectRatio: "1500 / 1061",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
          borderRadius: "2px"
        }}
      >
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71O9XpDdj7L._AC_SL1500_-peJS6djotLENVnFhuOzFUwQQ0bArHg.jpg"
          alt="Open notebook"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "fill"
          }}
        />

        <div className="absolute flex" style={{ inset: 0 }}>
          {/* Left page */}
          <div className="relative" style={{ marginLeft: "3%", width: "44%" }}>
            <div 
              className="absolute flex items-center justify-between px-2"
              style={{ top: "3%", left: "10%", right: "3%", height: "5%" }}
            >
              {leftPageTitle && (
                <span style={{ fontFamily: "serif", fontSize: "12px", fontWeight: 500, color: "#4a5568", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {leftPageTitle}
                </span>
              )}
              
              {weekProgress !== undefined && (
                <div style={{ flexShrink: 0, marginLeft: "8px" }}>
                  <PencilProgressBar progress={weekProgress} width={70} height={12} />
                </div>
              )}
            </div>
            
            <div 
              className="absolute overflow-y-auto overflow-x-hidden"
              style={{ top: "10%", bottom: "6%", left: "10%", right: "3%" }}
            >
              {children}
            </div>
          </div>

          {/* Center spiral */}
          <div style={{ width: "6%" }} />

          {/* Right page */}
          <div className="relative" style={{ width: "44%", marginRight: "3%" }}>
            {rightPageTitle && (
              <div 
                className="absolute flex items-center px-2"
                style={{ top: "3%", left: "10%", right: "3%", height: "5%", fontFamily: "serif", fontSize: "12px", fontWeight: 500, color: "#4a5568" }}
              >
                {rightPageTitle}
              </div>
            )}
            
            <div 
              className="absolute overflow-y-auto overflow-x-hidden"
              style={{ top: "10%", bottom: "6%", left: "10%", right: "3%" }}
            >
              {rightPageContent}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {showNavigation && (
        <div className="flex justify-between items-center px-4" style={{ marginTop: "24px" }}>
          <button
            onClick={onPrevious}
            disabled={!onPrevious}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-md transition-colors",
              !onPrevious && "opacity-40 cursor-not-allowed"
            )}
            style={{ fontSize: "14px", fontWeight: 500, color: "#5a2d42" }}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {onContents && (
              <button
                onClick={onContents}
                className="flex items-center gap-2 px-4 py-2 rounded-md transition-colors"
                style={{ fontSize: "14px", fontWeight: 500, backgroundColor: "#5a2d42", color: "white" }}
              >
                <BookOpen className="h-4 w-4" />
                Page 1
              </button>
            )}
            
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-md transition-colors"
                style={{ fontSize: "14px", fontWeight: 500, color: "#5a2d42", border: "1px solid rgba(90,45,66,0.3)" }}
              >
                Close Notebook
              </button>
            )}
          </div>

          <button
            onClick={onNext}
            disabled={!onNext}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-md transition-colors",
              !onNext && "opacity-40 cursor-not-allowed"
            )}
            style={{ fontSize: "14px", fontWeight: 500, color: "#5a2d42" }}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TABLE OF CONTENTS
// ============================================================================

interface TableOfContentsProps {
  weeks: WeekData[];
  onSelectWeek: (weekNumber: number) => void;
}

function TableOfContents({ weeks, onSelectWeek }: TableOfContentsProps) {
  return (
    <div className="h-full flex flex-col" style={{ paddingLeft: "24px" }}>
      <div style={{ flex: 1 }}>
        {weeks.map((week) => {
          const weekCompleted = week.tasks.filter((t) => t.completed).length;
          const weekTotal = week.tasks.length;
          const weekProgress = weekTotal > 0 ? (weekCompleted / weekTotal) * 100 : 0;
          const isComplete = weekCompleted === weekTotal && weekTotal > 0;

          return (
            <button
              key={week.weekNumber}
              onClick={() => onSelectWeek(week.weekNumber)}
              className="w-full flex items-end gap-2 text-left transition-colors rounded-sm"
              style={{ height: "3.7%", minHeight: "20px", paddingBottom: "1px" }}
            >
              <span style={{ fontSize: "12px", fontWeight: 500, color: "#5a2d42", width: "20px", flexShrink: 0 }}>
                {week.weekNumber}.
              </span>
              
              <span 
                style={{ 
                  fontSize: "12px", 
                  color: isComplete ? "#6b7b8a" : "#2d3748", 
                  flex: 1, 
                  overflow: "hidden", 
                  textOverflow: "ellipsis", 
                  whiteSpace: "nowrap",
                  textDecoration: isComplete ? "line-through" : "none"
                }}
              >
                {week.title}
              </span>
              
              <div style={{ paddingBottom: "2px" }}>
                <PencilProgressBar progress={weekProgress} width={80} height={10} />
              </div>

              <ChevronRight style={{ height: "12px", width: "12px", color: "#9ca3af", flexShrink: 0 }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// OVERALL PROGRESS
// ============================================================================

interface OverallProgressProps {
  weeks: WeekData[];
}

function OverallProgress({ weeks }: OverallProgressProps) {
  const totalTasks = weeks.reduce((acc, week) => acc + week.tasks.length, 0);
  const completedTasks = weeks.reduce(
    (acc, week) => acc + week.tasks.filter((t) => t.completed).length,
    0
  );
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const LineRow = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
    <div 
      className={`flex items-start ${className}`}
      style={{ height: "24px", paddingTop: "3px" }}
    >
      {children}
    </div>
  );

  return (
    <div className="h-full flex flex-col" style={{ paddingLeft: "24px" }}>
      <LineRow>
        <h2 style={{ fontSize: "14px", fontFamily: "serif", fontWeight: 600, color: "#5a2d42", lineHeight: 1 }}>
          Overall Progress
        </h2>
      </LineRow>
      
      <LineRow>
        <p style={{ fontSize: "12px", color: "#6b7b8a", lineHeight: 1 }}>
          {completedTasks} of {totalTasks} tasks completed
        </p>
      </LineRow>

      <LineRow>
        <PencilProgressBar progress={overallProgress} width={160} height={12} />
      </LineRow>

      <LineRow>
        <p style={{ fontSize: "18px", fontFamily: "serif", fontWeight: 700, color: "#5a2d42", lineHeight: 1 }}>
          {Math.round(overallProgress)}%
        </p>
      </LineRow>

      <LineRow />

      <LineRow>
        <p style={{ fontSize: "12px", color: "#6b7b8a", textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1 }}>
          By Week
        </p>
      </LineRow>
      
      {weeks.map((week) => {
        const weekCompleted = week.tasks.filter((t) => t.completed).length;
        const weekTotal = week.tasks.length;
        const weekProgress = weekTotal > 0 ? (weekCompleted / weekTotal) * 100 : 0;
        
        return (
          <LineRow key={week.weekNumber} className="gap-2">
            <span style={{ fontSize: "12px", color: "#5a2d42", width: "32px", flexShrink: 0, lineHeight: 1 }}>
              W{week.weekNumber}
            </span>
            <PencilProgressBar progress={weekProgress} width={100} height={8} />
          </LineRow>
        );
      })}
    </div>
  );
}

// ============================================================================
// WEEK DETAIL
// ============================================================================

interface WeekDetailProps {
  week: WeekData;
  onToggleTask: (taskId: string) => void;
  onUpdateNotes: (notes: string) => void;
}

function WeekDetail({ week, onToggleTask }: WeekDetailProps) {
  const completedTasks = week.tasks.filter((t) => t.completed).length;
  const totalTasks = week.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="h-full flex flex-col" style={{ paddingLeft: "24px" }}>
      <div className="flex items-end gap-3" style={{ height: "3.7%", minHeight: "20px" }}>
        <span style={{ fontSize: "12px", color: "#6b7b8a", paddingBottom: "1px" }}>
          {completedTasks}/{totalTasks} complete
        </span>
        <div style={{ paddingBottom: "3px" }}>
          <PencilProgressBar progress={progress} width={100} height={10} />
        </div>
      </div>

      <div style={{ height: "3.7%", minHeight: "20px" }} />

      <div className="flex items-end" style={{ height: "3.7%", minHeight: "20px" }}>
        <span style={{ fontSize: "12px", fontWeight: 500, color: "#6b7b8a", textTransform: "uppercase", letterSpacing: "0.05em", paddingBottom: "1px" }}>
          Tasks
        </span>
      </div>

      <div style={{ flex: 1 }}>
        {week.tasks.map((task) => (
          <div key={task.id} className="flex items-end" style={{ height: "3.7%", minHeight: "20px" }}>
            <button
              onClick={() => onToggleTask(task.id)}
              className="flex items-end gap-3 text-left w-full transition-colors rounded-sm"
              style={{ paddingBottom: "1px", opacity: task.completed ? 0.7 : 1 }}
            >
              <div
                className="flex items-center justify-center transition-colors"
                style={{
                  flexShrink: 0,
                  width: "12px",
                  height: "12px",
                  borderRadius: "2px",
                  border: task.completed ? "none" : "1px solid #9ca3af",
                  backgroundColor: task.completed ? "#5a2d42" : "transparent",
                  marginBottom: "1px"
                }}
              >
                {task.completed && <Check style={{ height: "8px", width: "8px", color: "white" }} strokeWidth={3} />}
              </div>
              
              <span
                style={{
                  color: task.completed ? "#9ca3af" : "#2d3748",
                  fontSize: "12px",
                  textDecoration: task.completed ? "line-through" : "none"
                }}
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

// ============================================================================
// WEEK NOTES
// ============================================================================

interface WeekNotesProps {
  weekNumber: number;
  notes: string;
  onUpdateNotes: (notes: string) => void;
}

function WeekNotes({ notes, onUpdateNotes }: WeekNotesProps) {
  return (
    <div className="h-full flex flex-col" style={{ paddingLeft: "24px" }}>
      <textarea
        value={notes}
        onChange={(e) => onUpdateNotes(e.target.value)}
        placeholder="Write your notes here..."
        style={{
          flex: 1,
          width: "100%",
          resize: "none",
          backgroundColor: "transparent",
          border: "none",
          outline: "none",
          color: "#2d3748",
          fontSize: "12px",
          fontFamily: "sans-serif",
          lineHeight: "1.85em",
          padding: 0
        }}
      />
    </div>
  );
}

// ============================================================================
// INITIAL DATA
// ============================================================================

const initialWeeks: WeekData[] = [
  {
    weekNumber: 1,
    title: "Foundation & Setup",
    tasks: [
      { id: "1-1", title: "Define your goals and objectives", completed: true },
      { id: "1-2", title: "Set up your workspace", completed: true },
      { id: "1-3", title: "Create a daily routine", completed: false },
      { id: "1-4", title: "Gather necessary resources", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 2,
    title: "Building Momentum",
    tasks: [
      { id: "2-1", title: "Complete first milestone", completed: false },
      { id: "2-2", title: "Review and adjust schedule", completed: false },
      { id: "2-3", title: "Document your progress", completed: false },
      { id: "2-4", title: "Reach out for feedback", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 3,
    title: "Deep Work Phase",
    tasks: [
      { id: "3-1", title: "Focus on core deliverables", completed: false },
      { id: "3-2", title: "Eliminate distractions", completed: false },
      { id: "3-3", title: "Practice deep work sessions", completed: false },
      { id: "3-4", title: "Track time spent on tasks", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 4,
    title: "Mid-Point Review",
    tasks: [
      { id: "4-1", title: "Assess progress against goals", completed: false },
      { id: "4-2", title: "Identify blockers", completed: false },
      { id: "4-3", title: "Adjust strategy if needed", completed: false },
      { id: "4-4", title: "Celebrate small wins", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 5,
    title: "Skill Development",
    tasks: [
      { id: "5-1", title: "Learn a new technique", completed: false },
      { id: "5-2", title: "Apply learning to project", completed: false },
      { id: "5-3", title: "Share knowledge with others", completed: false },
      { id: "5-4", title: "Document lessons learned", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 6,
    title: "Collaboration Week",
    tasks: [
      { id: "6-1", title: "Connect with peers", completed: false },
      { id: "6-2", title: "Gather diverse perspectives", completed: false },
      { id: "6-3", title: "Incorporate feedback", completed: false },
      { id: "6-4", title: "Build relationships", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 7,
    title: "Refinement",
    tasks: [
      { id: "7-1", title: "Polish existing work", completed: false },
      { id: "7-2", title: "Fix outstanding issues", completed: false },
      { id: "7-3", title: "Optimize processes", completed: false },
      { id: "7-4", title: "Quality check deliverables", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 8,
    title: "Integration",
    tasks: [
      { id: "8-1", title: "Combine all components", completed: false },
      { id: "8-2", title: "Test end-to-end", completed: false },
      { id: "8-3", title: "Address edge cases", completed: false },
      { id: "8-4", title: "Prepare documentation", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 9,
    title: "Final Push",
    tasks: [
      { id: "9-1", title: "Complete remaining tasks", completed: false },
      { id: "9-2", title: "Final review", completed: false },
      { id: "9-3", title: "Get stakeholder approval", completed: false },
      { id: "9-4", title: "Prepare for launch", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 10,
    title: "Completion & Reflection",
    tasks: [
      { id: "10-1", title: "Finalize deliverables", completed: false },
      { id: "10-2", title: "Create summary report", completed: false },
      { id: "10-3", title: "Reflect on journey", completed: false },
      { id: "10-4", title: "Plan next steps", completed: false },
    ],
    notes: "",
  },
];

// ============================================================================
// MAIN NOTEBOOK COMPONENT
// ============================================================================

type View = "cover" | "contents" | "week";

export default function Notebook() {
  const [view, setView] = useState<View>("cover");
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [weeks, setWeeks] = useState<WeekData[]>(initialWeeks);

  const handleOpenNotebook = () => setView("contents");
  const handleCloseNotebook = () => { setView("cover"); setSelectedWeek(null); };
  const handleSelectWeek = (weekNumber: number) => { setSelectedWeek(weekNumber); setView("week"); };
  const handleBackToContents = () => { setView("contents"); setSelectedWeek(null); };

  const handleToggleTask = (taskId: string) => {
    setWeeks((prev) =>
      prev.map((week) => ({
        ...week,
        tasks: week.tasks.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        ),
      }))
    );
  };

  const handleUpdateNotes = (weekNumber: number, notes: string) => {
    setWeeks((prev) =>
      prev.map((week) =>
        week.weekNumber === weekNumber ? { ...week, notes } : week
      )
    );
  };

  const handlePreviousWeek = () => {
    if (selectedWeek && selectedWeek > 1) setSelectedWeek(selectedWeek - 1);
  };

  const handleNextWeek = () => {
    if (selectedWeek && selectedWeek < 10) setSelectedWeek(selectedWeek + 1);
  };

  const currentWeek = weeks.find((w) => w.weekNumber === selectedWeek);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", backgroundColor: "#f5f5f0" }}>
      {/* Cover view */}
      <div
        className={cn(
          "transition-all duration-700 flex flex-col items-center",
          view !== "cover" && "opacity-0 scale-95 absolute pointer-events-none"
        )}
      >
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontFamily: "serif", fontWeight: 600, color: "#5a2d42" }}>
            10-Week Progress Journal
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7b8a", marginTop: "4px", fontStyle: "italic" }}>
            Track your journey, one week at a time
          </p>
        </div>
        <NotebookCover isOpen={view !== "cover"} onClick={handleOpenNotebook} />
      </div>

      {/* Contents view */}
      <div
        className={cn(
          "w-full transition-all duration-500",
          view !== "contents" && "opacity-0 absolute pointer-events-none"
        )}
        style={{ transitionDelay: "200ms" }}
      >
        <NotebookPage
          pageNumber={1}
          totalPages={11}
          onClose={handleCloseNotebook}
          onNext={() => handleSelectWeek(1)}
          showNavigation={true}
          rightPageContent={<TableOfContents weeks={weeks} onSelectWeek={handleSelectWeek} />}
          leftPageTitle="10-Week Progress Journal"
          rightPageTitle="Table of Contents"
          weekProgress={weeks.reduce((acc, week) => acc + week.tasks.length, 0) > 0 
            ? (weeks.reduce((acc, week) => acc + week.tasks.filter(t => t.completed).length, 0) / 
               weeks.reduce((acc, week) => acc + week.tasks.length, 0)) * 100 
            : 0
          }
        >
          <OverallProgress weeks={weeks} />
        </NotebookPage>
      </div>

      {/* Week detail view */}
      <div
        className={cn(
          "w-full transition-all duration-500",
          (view !== "week" || !currentWeek) && "opacity-0 absolute pointer-events-none"
        )}
        style={{ transitionDelay: "200ms" }}
      >
        {currentWeek && (
          <NotebookPage
            pageNumber={currentWeek.weekNumber + 1}
            totalPages={11}
            onPrevious={selectedWeek === 1 ? handleBackToContents : handlePreviousWeek}
            onNext={selectedWeek === 10 ? undefined : handleNextWeek}
            onClose={handleCloseNotebook}
            onContents={handleBackToContents}
            showNavigation={true}
            leftPageTitle={`Week ${currentWeek.weekNumber}: ${currentWeek.title}`}
            rightPageTitle={`Week ${currentWeek.weekNumber} Notes`}
            weekProgress={currentWeek.tasks.length > 0 
              ? (currentWeek.tasks.filter(t => t.completed).length / currentWeek.tasks.length) * 100 
              : 0
            }
            rightPageContent={
              <WeekNotes
                weekNumber={currentWeek.weekNumber}
                notes={currentWeek.notes}
                onUpdateNotes={(notes) => handleUpdateNotes(currentWeek.weekNumber, notes)}
              />
            }
          >
            <WeekDetail
              week={currentWeek}
              onToggleTask={handleToggleTask}
              onUpdateNotes={(notes) => handleUpdateNotes(currentWeek.weekNumber, notes)}
            />
          </NotebookPage>
        )}
      </div>
    </div>
  );
}
