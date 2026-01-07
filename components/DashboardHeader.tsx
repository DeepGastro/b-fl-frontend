"use client";

import { Activity } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--card)] px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[var(--foreground)]">
              Federated Learning Dashboard
            </h1>
            <p className="text-sm text-[var(--secondary-foreground)]">
              Central Management System
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-2 w-2 animate-pulse rounded-full bg-[var(--success)]" />
          <span className="text-sm text-[var(--secondary-foreground)]">System Online</span>
        </div>
      </div>
    </header>
  );
}
