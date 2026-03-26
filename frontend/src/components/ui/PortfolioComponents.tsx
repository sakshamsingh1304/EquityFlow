import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'info' | 'error';
  className?: string;
}

export const Badge = ({ children, variant = 'success', className }: BadgeProps) => {
  const variants = {
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    info: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    error: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

interface ProgressBarProps {
  segments: {
    value: number;
    color: string;
    label: string;
  }[];
  total: number;
  className?: string;
}

export const ProgressBar = ({ segments, total, className }: ProgressBarProps) => {
  return (
    <div className={cn("w-full space-y-4", className)}>
      <div className="h-5 w-full bg-muted rounded-full overflow-hidden flex shadow-inner">
        {segments.map((segment, idx) => (
          <div 
            key={idx}
            style={{ width: `${(segment.value / total) * 100}%` }}
            className={cn("h-full transition-all duration-500", segment.color)}
            title={`${segment.label}: ${segment.value}`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-8">
          {segments.map((segment, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className={cn(
                "w-3 h-3 rounded-full", 
                segment.label === "Vesting" ? "bg-amber-400" : segment.color
              )} />
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                <span className="font-bold text-foreground">{segment.value.toLocaleString()}</span> {segment.label}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 border-l border-border pl-6 ml-auto">
          <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
          <span className="text-xs text-muted-foreground whitespace-nowrap uppercase font-bold tracking-wider">
            Total Equity: <span className="text-foreground">{total.toLocaleString()}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
