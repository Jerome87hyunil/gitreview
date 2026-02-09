"use client";

import type { VerificationResult } from "@/shared/types/verification";
import { MESSAGES } from "@/shared/constants/messages";

interface ResultSummaryCardProps {
  result: VerificationResult;
}

export function ResultSummaryCard({ result }: ResultSummaryCardProps) {
  const timestamp = new Date(result.timestamp).toLocaleString("ko-KR");

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">{result.repoFullName}</h3>
        <span className="text-xs text-gray-400">{timestamp}</span>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <p className="text-2xl font-bold text-green-600">{result.passedItems}</p>
          <p className="text-xs text-green-700">{MESSAGES.RESULT.PASSED}</p>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <p className="text-2xl font-bold text-red-600">{result.failedItems}</p>
          <p className="text-xs text-red-700">{MESSAGES.RESULT.FAILED}</p>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <p className="text-2xl font-bold text-yellow-600">{result.warnedItems}</p>
          <p className="text-xs text-yellow-700">{MESSAGES.RESULT.WARNED}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <span>{MESSAGES.RESULT.TOTAL_ITEMS}: {result.totalItems}</span>
        <span>{MESSAGES.RESULT.COMPLIANCE_RATE}: {result.complianceRate}%</span>
      </div>
    </div>
  );
}
