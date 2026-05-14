import { useState, CSSProperties } from "react";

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
// ICONS (inline SVG)
// ============================================================================

function ChevronLeft({ style }: { style?: CSSProperties }) {
  return (
    <svg style={{ width: 24, height: 24, ...style }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6"/>
    </svg>
  );
}

function ChevronRight({ style }: { style?: CSSProperties }) {
  return (
    <svg style={{ width: 24, height: 24, ...style }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}

function BookOpen({ style }: { style?: CSSProperties }) {
  return (
    <svg style={{ width: 24, height: 24, ...style }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  );
}

function Check({ style }: { style?: CSSProperties }) {
  return (
    <svg style={{ width: 24, height: 24, ...style }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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
}

function PencilProgressBar({ progress, width = 100, height = 12 }: PencilProgressBarProps) {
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
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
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
  );
}

// ============================================================================
// CHECKBOX
// ============================================================================

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
}

function Checkbox({ checked, onChange }: CheckboxProps) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 16,
        height: 16,
        borderRadius: 3,
        border: checked ? "none" : "2px solid #9ca3af",
        backgroundColor: checked ? "#5a2d42" : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
        padding: 0,
      }}
    >
      {checked && <Check style={{ width: 12, height: 12, color: "white" }} />}
    </button>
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
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative",
        cursor: "pointer",
        transition: "all 700ms ease-in-out",
        transform: isOpen ? "scale(0.9)" : "scale(1)",
        opacity: isOpen ? 0 : 1,
        pointerEvents: isOpen ? "none" : "auto",
        background: "none",
        border: "none",
        padding: 0,
      }}
    >
      <div style={{ position: "relative", width: 320, aspectRatio: "0.8" }}>
        {/* Spiral binding */}
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 24,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 14,
          paddingTop: 32,
          paddingBottom: 32,
          zIndex: 20,
        }}>
          {Array.from({ length: 23 }).map((_, i) => (
            <div key={i} style={{ position: "relative", height: 8, width: 24 }}>
              <div style={{
                position: "absolute",
                inset: 0,
                borderRadius: 9999,
                background: "linear-gradient(to right, #3f3f46, #71717a, #3f3f46)",
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
              }} />
              <div style={{
                position: "absolute",
                top: 2,
                left: 2,
                right: 2,
                height: 4,
                borderRadius: 9999,
                background: "linear-gradient(to bottom, #a1a1aa, transparent)",
                opacity: 0.6,
              }} />
            </div>
          ))}
        </div>

        {/* Cover image */}
        <div style={{
          position: "absolute",
          inset: 0,
          marginLeft: 12,
          borderRadius: "0 2px 2px 0",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
          backgroundImage: `url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/91s2SIPbpQL._AC_SL1500_-CqiO4CuzjxDVMCz7JjyRk3Sx0wEB58.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center right",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: isHovered ? "rgba(0,0,0,0.1)" : "rgba(0,0,0,0)",
            transition: "background-color 300ms",
          }}>
            <span style={{
              fontFamily: "serif",
              fontSize: 18,
              letterSpacing: "0.05em",
              color: isHovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0)",
              textShadow: "0 1px 3px rgba(0,0,0,0.3)",
              transition: "color 300ms",
            }}>
              Click to Open
            </span>
          </div>
        </div>

        {/* Page edges */}
        <div style={{
          position: "absolute",
          left: 12,
          top: 4,
          bottom: 4,
          width: 8,
          background: "linear-gradient(to right, #d6d3d1, #f5f5f4)",
          borderRadius: "2px 0 0 2px",
        }} />
      </div>

      {/* Shadow */}
      <div style={{
        position: "absolute",
        bottom: -24,
        left: 32,
        right: 16,
        height: 40,
        backgroundColor: "rgba(0,0,0,0.25)",
        filter: "blur(16px)",
        borderRadius: 9999,
        zIndex: -10,
      }} />
    </button>
  );
}

// ============================================================================
// NOTEBOOK PAGE
// ============================================================================

interface NotebookPageProps {
  children: React.ReactNode;
  onPrevious?: () => void;
  onNext?: () => void;
  onClose?: () => void;
  onContents?: () => void;
  showNavigation?: boolean;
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
    <div style={{ position: "relative", width: "100%", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{
        position: "relative",
        overflow: "hidden",
        aspectRatio: "1500 / 1061",
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
        borderRadius: 2,
      }}>
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71O9XpDdj7L._AC_SL1500_-peJS6djotLENVnFhuOzFUwQQ0bArHg.jpg"
          alt="Open notebook"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        <div style={{ position: "absolute", inset: 0, display: "flex" }}>
          {/* Left page */}
          <div style={{ position: "relative", marginLeft: "3%", width: "44%" }}>
            <div style={{
              position: "absolute",
              top: "4%",
              left: "10%",
              right: "3%",
              height: "6%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingLeft: 8,
              paddingRight: 8,
            }}>
              {leftPageTitle && (
                <span style={{
                  fontFamily: "serif",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "#4a5568",
                  flex: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {leftPageTitle}
                </span>
              )}

              {weekProgress !== undefined && (
                <div style={{ flexShrink: 0, marginLeft: 8 }}>
                  <PencilProgressBar progress={weekProgress} width={70} height={12} />
                </div>
              )}
            </div>

            <div style={{
              position: "absolute",
              top: "11%",
              bottom: "4%",
              left: "10%",
              right: "3%",
              overflowY: "auto",
              overflowX: "hidden",
            }}>
              {children}
            </div>
          </div>

          {/* Center spiral */}
          <div style={{ width: "6%" }} />

          {/* Right page */}
          <div style={{ position: "relative", width: "44%", marginRight: "3%" }}>
            {rightPageTitle && (
              <div style={{
                position: "absolute",
                top: "4%",
                left: "10%",
                right: "3%",
                height: "6%",
                display: "flex",
                alignItems: "center",
                paddingLeft: 8,
                paddingRight: 8,
                fontFamily: "serif",
                fontSize: 15,
                fontWeight: 500,
                color: "#4a5568",
              }}>
                {rightPageTitle}
              </div>
            )}

            <div style={{
              position: "absolute",
              top: "11%",
              bottom: "4%",
              left: "10%",
              right: "3%",
              overflowY: "auto",
              overflowX: "hidden",
            }}>
              {rightPageContent}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {showNavigation && (
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 16,
          paddingRight: 16,
          marginTop: 24,
        }}>
          <button
            onClick={onPrevious}
            disabled={!onPrevious}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "8px 12px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 500,
              color: "#5a2d42",
              background: "none",
              border: "none",
              cursor: onPrevious ? "pointer" : "not-allowed",
              opacity: onPrevious ? 1 : 0.4,
            }}
          >
            <ChevronLeft style={{ width: 16, height: 16 }} />
            Previous
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {onContents && (
              <button
                onClick={onContents}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  backgroundColor: "#5a2d42",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <BookOpen style={{ width: 16, height: 16 }} />
                Page 1
              </button>
            )}

            {onClose && (
              <button
                onClick={onClose}
                style={{
                  padding: "8px 16px",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#5a2d42",
                  border: "1px solid rgba(90,45,66,0.3)",
                  background: "none",
                  cursor: "pointer",
                }}
              >
                Close Notebook
              </button>
            )}
          </div>

          <button
            onClick={onNext}
            disabled={!onNext}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "8px 12px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 500,
              color: "#5a2d42",
              background: "none",
              border: "none",
              cursor: onNext ? "pointer" : "not-allowed",
              opacity: onNext ? 1 : 0.4,
            }}
          >
            Next
            <ChevronRight style={{ width: 16, height: 16 }} />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LINE ROW COMPONENT
// ============================================================================

const LINE_HEIGHT = 32;

function LineRow({ children, style }: { children?: React.ReactNode; style?: CSSProperties }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      height: LINE_HEIGHT,
      ...style,
    }}>
      {children}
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
    <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingLeft: 24 }}>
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
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 8,
                textAlign: "left",
                height: LINE_HEIGHT,
                minHeight: LINE_HEIGHT,
                paddingBottom: 1,
                background: "none",
                border: "none",
                cursor: "pointer",
                borderRadius: 2,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 500, color: "#5a2d42", width: 24, flexShrink: 0 }}>
                {week.weekNumber}.
              </span>

              <span style={{
                fontSize: 15,
                color: isComplete ? "#6b7b8a" : "#2d3748",
                flex: 1,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                textDecoration: isComplete ? "line-through" : "none",
              }}>
                {week.title}
              </span>

              <div style={{ paddingBottom: 2 }}>
                <PencilProgressBar progress={weekProgress} width={80} height={10} />
              </div>

              <ChevronRight style={{ height: 12, width: 12, color: "#9ca3af", flexShrink: 0 }} />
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

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingLeft: 24 }}>
      <LineRow>
        <h2 style={{ fontSize: 17, fontFamily: "serif", fontWeight: 600, color: "#5a2d42", lineHeight: 1, margin: 0 }}>
          Overall Progress
        </h2>
      </LineRow>

      <LineRow>
        <p style={{ fontSize: 15, color: "#6b7b8a", lineHeight: 1, margin: 0 }}>
          {completedTasks} of {totalTasks} tasks completed
        </p>
      </LineRow>

      <LineRow>
        <PencilProgressBar progress={overallProgress} width={160} height={12} />
      </LineRow>

      <LineRow>
        <p style={{ fontSize: 22, fontFamily: "serif", fontWeight: 700, color: "#5a2d42", lineHeight: 1, margin: 0 }}>
          {Math.round(overallProgress)}%
        </p>
      </LineRow>

      <LineRow />

      <LineRow>
        <p style={{ fontSize: 11, color: "#6b7b8a", textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1, margin: 0 }}>
          By Week
        </p>
      </LineRow>

      {weeks.map((week) => {
        const weekCompleted = week.tasks.filter((t) => t.completed).length;
        const weekTotal = week.tasks.length;
        const weekProgress = weekTotal > 0 ? (weekCompleted / weekTotal) * 100 : 0;

        return (
          <LineRow key={week.weekNumber} style={{ gap: 8 }}>
            <span style={{ fontSize: 15, color: "#5a2d42", width: 32, flexShrink: 0, lineHeight: 1 }}>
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
  onRenameTask: (taskId: string, newTitle: string) => void;
}

function WeekDetail({ week, onToggleTask, onRenameTask }: WeekDetailProps) {
  const completedTasks = week.tasks.filter((t) => t.completed).length;
  const totalTasks = week.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingLeft: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: LINE_HEIGHT }}>
        <span style={{ fontSize: 15, color: "#6b7b8a" }}>
          {completedTasks}/{totalTasks} complete
        </span>
        <PencilProgressBar progress={progress} width={100} height={10} />
      </div>

      <div style={{ height: LINE_HEIGHT }} />

      <div style={{ display: "flex", alignItems: "center", height: LINE_HEIGHT }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: "#6b7b8a", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Tasks
        </span>
      </div>

      <div style={{ flex: 1 }}>
        {week.tasks.map((task) => (
          <div
            key={task.id}
            style={{ display: "flex", alignItems: "center", height: LINE_HEIGHT }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
              <Checkbox checked={task.completed} onChange={() => onToggleTask(task.id)} />
              <input
                type="text"
                value={task.title}
                onChange={(e) => onRenameTask(task.id, e.target.value)}
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: task.completed ? "#6b7b8a" : "#2d3748",
                  textDecoration: task.completed ? "line-through" : "none",
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: 0,
                  fontFamily: "inherit",
                  lineHeight: 1,
                  cursor: "text",
                }}
              />
            </div>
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
  notes: string;
  onUpdateNotes: (notes: string) => void;
}

function WeekNotes({ notes, onUpdateNotes }: WeekNotesProps) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingLeft: 24 }}>
      <textarea
        value={notes}
        onChange={(e) => onUpdateNotes(e.target.value)}
        placeholder="Write your notes here..."
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
          border: "none",
          outline: "none",
          resize: "none",
          fontFamily: "inherit",
          fontSize: 15,
          lineHeight: `${LINE_HEIGHT}px`,
          color: "#2d3748",
          padding: 0,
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
    title: "Getting Started",
    tasks: [
      { id: "1-1", title: "Set up your workspace", completed: true },
      { id: "1-2", title: "Define your goals", completed: true },
      { id: "1-3", title: "Create a schedule", completed: false },
      { id: "1-4", title: "Gather resources", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 2,
    title: "Building Foundation",
    tasks: [
      { id: "2-1", title: "Learn core concepts", completed: true },
      { id: "2-2", title: "Practice basics", completed: false },
      { id: "2-3", title: "Review progress", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 3,
    title: "Deep Work",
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
    title: "Skill Development",
    tasks: [
      { id: "4-1", title: "Identify skill gaps", completed: false },
      { id: "4-2", title: "Find learning resources", completed: false },
      { id: "4-3", title: "Practice new skills", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 5,
    title: "Mid-Point Review",
    tasks: [
      { id: "5-1", title: "Assess progress", completed: false },
      { id: "5-2", title: "Adjust goals if needed", completed: false },
      { id: "5-3", title: "Celebrate wins", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 6,
    title: "Advanced Topics",
    tasks: [
      { id: "6-1", title: "Explore advanced concepts", completed: false },
      { id: "6-2", title: "Apply knowledge", completed: false },
      { id: "6-3", title: "Seek feedback", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 7,
    title: "Project Work",
    tasks: [
      { id: "7-1", title: "Start main project", completed: false },
      { id: "7-2", title: "Break into milestones", completed: false },
      { id: "7-3", title: "Track progress daily", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 8,
    title: "Refinement",
    tasks: [
      { id: "8-1", title: "Review and refine work", completed: false },
      { id: "8-2", title: "Get peer feedback", completed: false },
      { id: "8-3", title: "Make improvements", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 9,
    title: "Final Push",
    tasks: [
      { id: "9-1", title: "Complete remaining tasks", completed: false },
      { id: "9-2", title: "Polish deliverables", completed: false },
      { id: "9-3", title: "Prepare presentation", completed: false },
    ],
    notes: "",
  },
  {
    weekNumber: 10,
    title: "Completion",
    tasks: [
      { id: "10-1", title: "Final review", completed: false },
      { id: "10-2", title: "Document learnings", completed: false },
      { id: "10-3", title: "Plan next steps", completed: false },
      { id: "10-4", title: "Celebrate completion", completed: false },
    ],
    notes: "",
  },
];

// ============================================================================
// MAIN NOTEBOOK COMPONENT
// ============================================================================

type ViewState = "cover" | "contents" | "week";

export default function Notebook() {
  const [view, setView] = useState<ViewState>("cover");
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [weeks, setWeeks] = useState<WeekData[]>(initialWeeks);

  const handleOpenNotebook = () => setView("contents");
  const handleCloseNotebook = () => {
    setView("cover");
    setSelectedWeek(null);
  };
  const handleBackToContents = () => {
    setView("contents");
    setSelectedWeek(null);
  };
  const handleSelectWeek = (weekNumber: number) => {
    setSelectedWeek(weekNumber);
    setView("week");
  };
  const handlePreviousWeek = () => {
    if (selectedWeek && selectedWeek > 1) setSelectedWeek(selectedWeek - 1);
  };
  const handleNextWeek = () => {
    if (selectedWeek && selectedWeek < 10) setSelectedWeek(selectedWeek + 1);
  };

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

  const handleRenameTask = (taskId: string, newTitle: string) => {
    setWeeks((prev) =>
      prev.map((week) => ({
        ...week,
        tasks: week.tasks.map((task) =>
          task.id === taskId ? { ...task, title: newTitle } : task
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

  const currentWeek = weeks.find((w) => w.weekNumber === selectedWeek);

  const pageContent = (
    <>
      {/* Cover view */}
      {view === "cover" && (
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          padding: "24px 16px",
          boxSizing: "border-box" as const,
        }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <h1 style={{ fontSize: 28, fontFamily: "serif", fontWeight: 600, color: "#5a2d42", margin: 0 }}>
              10-Week Progress Journal
            </h1>
            <p style={{ fontSize: 14, color: "#6b7b8a", marginTop: 4, fontStyle: "italic" }}>
              Track your journey, one week at a time
            </p>
          </div>
          <NotebookCover isOpen={false} onClick={handleOpenNotebook} />
        </div>
      )}

      {/* Contents view */}
      {view === "contents" && (
        <div style={{ padding: "24px 16px", boxSizing: "border-box" as const, width: "100vw" }}>
          <NotebookPage
            onClose={handleCloseNotebook}
            onNext={() => handleSelectWeek(1)}
            showNavigation={true}
            rightPageContent={<TableOfContents weeks={weeks} onSelectWeek={handleSelectWeek} />}
            leftPageTitle="10-Week Progress Journal"
            rightPageTitle="Table of Contents"
            weekProgress={
              weeks.reduce((acc, week) => acc + week.tasks.length, 0) > 0
                ? (weeks.reduce((acc, week) => acc + week.tasks.filter((t) => t.completed).length, 0) /
                   weeks.reduce((acc, week) => acc + week.tasks.length, 0)) * 100
                : 0
            }
          >
            <OverallProgress weeks={weeks} />
          </NotebookPage>
        </div>
      )}

      {/* Week view */}
      {view === "week" && currentWeek && (
        <div style={{ padding: "24px 16px", boxSizing: "border-box" as const, width: "100vw" }}>
          <NotebookPage
            onPrevious={selectedWeek === 1 ? handleBackToContents : handlePreviousWeek}
            onNext={selectedWeek === 10 ? undefined : handleNextWeek}
            onClose={handleCloseNotebook}
            onContents={handleBackToContents}
            showNavigation={true}
            leftPageTitle={`Week ${currentWeek.weekNumber}: ${currentWeek.title}`}
            rightPageTitle={`Week ${currentWeek.weekNumber} Notes`}
            weekProgress={
              currentWeek.tasks.length > 0
                ? (currentWeek.tasks.filter((t) => t.completed).length / currentWeek.tasks.length) * 100
                : 0
            }
            rightPageContent={
              <WeekNotes
                notes={currentWeek.notes}
                onUpdateNotes={(notes) => handleUpdateNotes(currentWeek.weekNumber, notes)}
              />
            }
          >
            <WeekDetail week={currentWeek} onToggleTask={handleToggleTask} onRenameTask={handleRenameTask} />
          </NotebookPage>
        </div>
      )}
    </>
  );

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "#f5f5f0",
      overflowY: "auto",
      overflowX: "hidden",
      zIndex: 9999,
    }}>
      {pageContent}
    </div>
  );
}
