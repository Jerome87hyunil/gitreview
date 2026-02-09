"use client";

import type { VerificationResult } from "@/shared/types/verification";
import { ComplianceGauge } from "./ComplianceGauge";
import { CheckList } from "./CheckList";
import { ResultSummaryCard } from "./ResultSummaryCard";
import { MESSAGES } from "@/shared/constants/messages";

interface VerificationResultViewProps {
  result: VerificationResult;
}

export function VerificationResultView({ result }: VerificationResultViewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6 text-center">{MESSAGES.RESULT.COMPLIANCE_RATE}</h2>
        <ComplianceGauge rate={result.complianceRate} />
      </div>

      <ResultSummaryCard result={result} />

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">검증 항목</h2>
        <CheckList items={result.items} />
      </div>
    </div>
  );
}
