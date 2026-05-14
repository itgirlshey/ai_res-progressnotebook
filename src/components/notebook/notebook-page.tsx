"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { PencilProgressBar } from "./pencil-progress-bar";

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

// Line height matching notebook lines
const LINE_HEIGHT = 24;

export function NotebookPage({
  children,
  pageNumber,
  onPrevious,
  onNext,
  onClose,
  onContents,
  showNavigation = true,
  className,
  rightPageContent,
  leftPageTitle,
  rightPageTitle,
  weekProgress,
}: NotebookPageProps) {
  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* Container with notebook aspect ratio */}
      <div 
        className="relative shadow-2xl rounded-sm overflow-hidden"
        style={{
          aspectRatio: "1500 / 1061",
        }}
      >
        {/* Background image fills container exactly */}
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71O9XpDdj7L._AC_SL1500_-peJS6djotLENVnFhuOzFUwQQ0bArHg.jpg"
          alt="Open notebook"
          className="absolute inset-0 w-full h-full object-fill"
        />

        {/* Content overlay - positioned precisely over the notebook pages */}
        <div className="absolute inset-0 flex">
          {/* Left page area - burgundy spine takes ~3%, page is ~44% */}
          <div 
            className="relative"
            style={{
              marginLeft: "3%",
              width: "44%",
            }}
          >
            {/* Left page top margin area */}
            <div 
              className="absolute flex items-center justify-between px-2"
              style={{
                top: "3%",
                left: "10%",
                right: "3%",
                height: "5%",
              }}
            >
              {leftPageTitle && (
                <span className="text-xs md:text-sm font-serif font-medium text-[#4a5568] truncate flex-1">
                  {leftPageTitle}
                </span>
              )}
              
              {weekProgress !== undefined && (
                <div className="flex-shrink-0 ml-2">
                  <PencilProgressBar 
                    progress={weekProgress} 
                    width={70} 
                    height={12} 
                  />
                </div>
              )}
            </div>
            
            {/* Left page content area - starts to the right of vertical margin lines */}
            <div 
              className={cn(
                "absolute overflow-y-auto overflow-x-hidden",
                className
              )}
              style={{
                top: "10%",
                bottom: "6%",
                left: "10%",
                right: "3%",
              }}
            >
              {children}
            </div>
          </div>

          {/* Center spiral area */}
          <div style={{ width: "6%" }} />

          {/* Right page area */}
          <div 
            className="relative"
            style={{
              width: "44%",
              marginRight: "3%",
            }}
          >
            {/* Right page title in top margin */}
            {rightPageTitle && (
              <div 
                className="absolute text-xs md:text-sm font-serif font-medium text-[#4a5568] px-2"
                style={{
                  top: "3%",
                  left: "10%",
                  right: "3%",
                  height: "5%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {rightPageTitle}
              </div>
            )}
            
            {/* Right page content - starts to the right of vertical margin lines */}
            <div 
              className="absolute overflow-y-auto overflow-x-hidden"
              style={{
                top: "10%",
                bottom: "6%",
                left: "10%",
                right: "3%",
              }}
            >
              {rightPageContent}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {showNavigation && (
        <div className="flex justify-between items-center mt-6 px-4">
          <button
            onClick={onPrevious}
            disabled={!onPrevious}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              "text-[#5a2d42] hover:bg-[#5a2d42]/10",
              !onPrevious && "opacity-40 cursor-not-allowed hover:bg-transparent"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {onContents && (
              <button
                onClick={onContents}
                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium bg-[#5a2d42] text-white hover:bg-[#4a2535] transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                Page 1
              </button>
            )}
            
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-md text-sm font-medium text-[#5a2d42] border border-[#5a2d42]/30 hover:bg-[#5a2d42]/10 transition-colors"
              >
                Close Notebook
              </button>
            )}
          </div>

          <button
            onClick={onNext}
            disabled={!onNext}
            className={cn(
              "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              "text-[#5a2d42] hover:bg-[#5a2d42]/10",
              !onNext && "opacity-40 cursor-not-allowed hover:bg-transparent"
            )}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export { LINE_HEIGHT };
