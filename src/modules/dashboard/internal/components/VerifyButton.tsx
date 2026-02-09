"use client";

import { Button } from "@/shared/ui/Button";
import { MESSAGES } from "@/shared/constants/messages";

interface VerifyButtonProps {
  disabled: boolean;
  loading: boolean;
  onClick: () => void;
}

export function VerifyButton({ disabled, loading, onClick }: VerifyButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      className="w-full"
      size="lg"
    >
      {loading ? MESSAGES.VERIFY.RUNNING : MESSAGES.VERIFY.BUTTON}
    </Button>
  );
}
