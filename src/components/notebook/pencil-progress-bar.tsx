"use client";

interface PencilProgressBarProps {
  progress: number; // 0-100
  width?: number;
  height?: number;
  className?: string;
}

export function PencilProgressBar({ 
  progress, 
  width = 100, 
  height = 12,
  className 
}: PencilProgressBarProps) {
  // Generate a random but consistent scribble path for the fill
  const fillWidth = (progress / 100) * width;
  
  // Create multiple scribble lines to simulate pencil strokes
  const generateScribbleLines = () => {
    const lines: string[] = [];
    const numLines = Math.floor(height / 2.5);
    
    for (let i = 0; i < numLines; i++) {
      const y = 2 + (i * (height - 4) / (numLines - 1 || 1));
      let path = `M 2 ${y}`;
      
      // Create wavy line with slight variations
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
        className="block"
      >
        {/* Background bar outline */}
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
        
        {/* Pencil scribble fill */}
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
        
        {/* Add some cross-hatching for texture */}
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
