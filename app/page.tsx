"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import DashboardHeader from "@/components/DashboardHeader";
import DashboardOverview from "@/components/DashboardOverview";
import HospitalStatusTable from "@/components/HospitalStatusTable";
import AggregationControl from "@/components/AggregationControl";
import { getSystemStatus, transformStatusResponse } from "@/lib/api";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [currentRound, setCurrentRound] = useState(1);

  // React Query로 5초마다 자동 폴링
  const { data: status, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["systemStatus", currentRound],
    queryFn: async () => {
      const data = await getSystemStatus(currentRound);
      return transformStatusResponse(data, 5);
    },
    refetchInterval: 5000, // 5초마다 자동 새로고침
    retry: 2,
  });

  // 로딩 상태
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[var(--primary)] mx-auto mb-4" />
          <p className="text-[var(--secondary-foreground)]">서버 연결 확인 중...</p>
        </div>
      </div>
    );
  }

  // 에러 상태
  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--error)]/10 mx-auto mb-6">
            <AlertCircle className="h-10 w-10 text-[var(--error)]" />
          </div>
          <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">
            서버 연결 실패
          </h2>
          <p className="text-[var(--secondary-foreground)] mb-6">
            {error instanceof Error ? error.message : "백엔드 서버에 연결할 수 없습니다."}
          </p>
          <p className="text-sm text-[var(--secondary-foreground)] mb-6">
            백엔드가 <code className="bg-[var(--secondary)] px-2 py-1 rounded">http://localhost:8080</code>에서 실행 중인지 확인해주세요.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => refetch()}
            className="flex items-center gap-2 mx-auto rounded-lg bg-[var(--primary)] px-6 py-3 font-medium text-white transition-colors hover:bg-[var(--primary)]/90"
          >
            <RefreshCw className="h-5 w-5" />
            다시 시도
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // 정상 상태 - 데이터 표시
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <DashboardHeader />
      <main className="container mx-auto px-8 py-8 space-y-8">
        <DashboardOverview status={status!} />
        <HospitalStatusTable files={status!.files} />
        <AggregationControl />
      </main>
    </div>
  );
}
