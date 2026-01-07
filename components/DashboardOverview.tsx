"use client";

import { Server, Activity, Database } from "lucide-react";
import StatsCard from "./StatsCard";
import ProgressBar from "./ProgressBar";
import type { SystemStatus } from "@/lib/api";

interface DashboardOverviewProps {
  status: SystemStatus;
}

export default function DashboardOverview({ status }: DashboardOverviewProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatsCard
          title="현재 라운드"
          value={`Round ${status.currentRound}`}
          icon={Activity}
          description="진행 중인 학습 라운드"
          trend="neutral"
          delay={0}
        />
        <StatsCard
          title="참여 병원 수"
          value={status.totalHospitals}
          icon={Server}
          description="전체 참여 노드"
          trend="neutral"
          delay={0.1}
        />
        <StatsCard
          title="제출 완료"
          value={status.completedSubmissions}
          icon={Database}
          description={`총 ${status.totalHospitals}개 중`}
          trend="up"
          delay={0.2}
        />
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--foreground)]">
          현재 제출 현황: {status.completedSubmissions}/{status.totalHospitals}
        </h2>
        <ProgressBar
          current={status.completedSubmissions}
          total={status.totalHospitals}
        />
      </div>
    </div>
  );
}
