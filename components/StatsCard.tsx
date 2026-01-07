"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: "up" | "down" | "neutral";
  delay?: number;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  description,
  trend = "neutral",
  delay = 0,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[var(--secondary-foreground)]">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-[var(--foreground)]">{value}</h3>
          {description && (
            <p className="mt-1 text-xs text-[var(--secondary-foreground)]">{description}</p>
          )}
        </div>
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg",
            trend === "up" && "bg-[var(--success)]/10",
            trend === "down" && "bg-[var(--error)]/10",
            trend === "neutral" && "bg-[var(--primary)]/10"
          )}
        >
          <Icon
            className={cn(
              "h-6 w-6",
              trend === "up" && "text-[var(--success)]",
              trend === "down" && "text-[var(--error)]",
              trend === "neutral" && "text-[var(--primary)]"
            )}
          />
        </div>
      </div>
    </motion.div>
  );
}
