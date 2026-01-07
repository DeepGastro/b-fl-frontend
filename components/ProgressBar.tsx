"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export default function ProgressBar({ current, total, className }: ProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-[var(--secondary-foreground)]">Progress</span>
        <span className="font-medium text-[var(--foreground)]">
          {current} / {total}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--secondary)]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
        />
      </div>
      <p className="text-xs text-[var(--secondary-foreground)]">
        {percentage.toFixed(1)}% Complete
      </p>
    </div>
  );
}
