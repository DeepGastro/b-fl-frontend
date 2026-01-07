"use client";

import { motion } from "framer-motion";
import { FileText, CheckCircle2 } from "lucide-react";
import { formatTimestamp } from "@/lib/utils";
import type { ParsedFile } from "@/lib/api";

interface HospitalStatusTableProps {
  files: ParsedFile[];
}

export default function HospitalStatusTable({ files }: HospitalStatusTableProps) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)]">
      <div className="border-b border-[var(--border)] px-6 py-4">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">제출된 파일 목록</h2>
        <p className="text-sm text-[var(--secondary-foreground)]">
          실시간 병원 제출 현황 ({files.length}개 파일)
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--secondary)]">
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--secondary-foreground)]">
                #
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--secondary-foreground)]">
                Hospital ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--secondary-foreground)]">
                파일명
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--secondary-foreground)]">
                버전
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--secondary-foreground)]">
                수신 시간
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--secondary-foreground)]">
                상태
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {files.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-sm text-[var(--secondary-foreground)]">
                  아직 제출된 파일이 없습니다
                </td>
              </tr>
            ) : (
              files.map((file, index) => (
                <motion.tr
                  key={`${file.fileName}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="hover:bg-[var(--secondary)]/50 transition-colors"
                >
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-[var(--secondary-foreground)]">
                    {index + 1}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-[var(--foreground)]">
                    {file.hospitalId}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2 text-[var(--secondary-foreground)]">
                      <FileText className="h-4 w-4 text-[var(--accent)]" />
                      <span className="font-mono text-xs">{file.fileName}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-[var(--secondary-foreground)]">
                    <span className="rounded-full bg-[var(--secondary)] px-2 py-1 text-xs font-medium">
                      {file.version}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-[var(--secondary-foreground)]">
                    {formatTimestamp(file.receivedAt)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success)]/10 px-3 py-1 text-xs font-medium text-[var(--success)]">
                      <CheckCircle2 className="h-3 w-3" />
                      수신완료
                    </span>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
