"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { NotebookCover } from "./notebook-cover";
import { NotebookPage } from "./notebook-page";
import { TableOfContents } from "./table-of-contents";
import { WeekDetail } from "./week-detail";
import { WeekNotes } from "./week-notes";
import { OverallProgress } from "./overall-progress";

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

// Initial data for 10 weeks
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

type View = "cover" | "contents" | "week";

export function Notebook() {
  const [view, setView] = useState<View>("cover");
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [weeks, setWeeks] = useState<WeekData[]>(initialWeeks);

  const handleOpenNotebook = () => {
    setView("contents");
  };

  const handleCloseNotebook = () => {
    setView("cover");
    setSelectedWeek(null);
  };

  const handleSelectWeek = (weekNumber: number) => {
    setSelectedWeek(weekNumber);
    setView("week");
  };

  const handleBackToContents = () => {
    setView("contents");
    setSelectedWeek(null);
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

  const handleUpdateNotes = (weekNumber: number, notes: string) => {
    setWeeks((prev) =>
      prev.map((week) =>
        week.weekNumber === weekNumber ? { ...week, notes } : week
      )
    );
  };

  const handlePreviousWeek = () => {
    if (selectedWeek && selectedWeek > 1) {
      setSelectedWeek(selectedWeek - 1);
    }
  };

  const handleNextWeek = () => {
    if (selectedWeek && selectedWeek < 10) {
      setSelectedWeek(selectedWeek + 1);
    }
  };

  const currentWeek = weeks.find((w) => w.weekNumber === selectedWeek);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      {/* Cover view */}
      <div
        className={cn(
          "transition-all duration-700 flex flex-col items-center",
          view === "cover" ? "opacity-100 scale-100" : "opacity-0 scale-95 absolute pointer-events-none"
        )}
      >
        {/* Title above notebook */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-serif font-semibold text-[#5a2d42]">
            10-Week Progress Journal
          </h1>
          <p className="text-sm text-[#6b7b8a] mt-1 italic">
            Track your journey, one week at a time
          </p>
        </div>
        <NotebookCover isOpen={view !== "cover"} onClick={handleOpenNotebook} />
      </div>

      {/* Contents view */}
      <div
        className={cn(
          "w-full transition-all duration-500 delay-200",
          view === "contents" ? "opacity-100" : "opacity-0 absolute pointer-events-none"
        )}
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
          {/* Left page - Overall Progress centered */}
          <OverallProgress weeks={weeks} />
        </NotebookPage>
      </div>

      {/* Week detail view */}
      <div
        className={cn(
          "w-full transition-all duration-500 delay-200",
          view === "week" && currentWeek ? "opacity-100" : "opacity-0 absolute pointer-events-none"
        )}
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
