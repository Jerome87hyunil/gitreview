"use client";

import { useState, useCallback } from "react";
import type { VerificationResult, SDDSpec } from "@/shared/types/verification";
import { ROUTES } from "@/shared/constants/routes";
import { MESSAGES } from "@/shared/constants/messages";

interface UseVerificationReturn {
  result: VerificationResult | null;
  isVerifying: boolean;
  error: string | null;
  runVerification: (
    repoFullName: string,
    branch: string,
    spec: SDDSpec
  ) => Promise<void>;
  reset: () => void;
}

export function useVerification(): UseVerificationReturn {
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (repoFullName: string, branch: string, spec: SDDSpec) => {
      setIsVerifying(true);
      setError(null);
      setResult(null);

      try {
        const response = await fetch(ROUTES.API.VERIFY, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ repoFullName, branch, spec }),
        });

        const data = await response.json();
        if (data.success) {
          setResult(data.data);
        } else {
          setError(data.error?.message ?? MESSAGES.VERIFY.ERROR);
        }
      } catch {
        setError(MESSAGES.ERROR.NETWORK);
      } finally {
        setIsVerifying(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, isVerifying, error, runVerification: run, reset };
}
