"use client";

import type { VerificationItem } from "@/shared/types/verification";
import { Badge } from "@/shared/ui/Badge";

interface CheckItemProps {
  item: VerificationItem;
}

const STATUS_CONFIG = {
  PASS: {
    icon: (
      <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    badgeVariant: "success" as const,
  },
  FAIL: {
    icon: (
      <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    badgeVariant: "error" as const,
  },
  WARN: {
    icon: (
      <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
    ),
    badgeVariant: "warning" as const,
  },
} as const;

const STATUS_BORDER_STYLES = {
  FAIL: "border-red-200 bg-red-50",
  WARN: "border-yellow-200 bg-yellow-50",
  PASS: "border-green-200 bg-green-50",
} as const;

const PRIORITY_LABEL = {
  required: "필수",
  recommended: "권장",
} as const;

export function CheckItem({ item }: CheckItemProps) {
  const config = STATUS_CONFIG[item.status];

  return (
    <div className={`p-3 rounded-lg border ${STATUS_BORDER_STYLES[item.status]}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{config.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-900">{item.name}</span>
            <Badge variant={config.badgeVariant}>
              {item.status}
            </Badge>
            <Badge variant={item.priority === "required" ? "error" : "default"}>
              {PRIORITY_LABEL[item.priority]}
            </Badge>
          </div>
          <p className="text-xs text-gray-500 mt-1">{item.description}</p>
          <code className="text-xs text-gray-400 mt-0.5 block">{item.pattern}</code>
          {item.status !== "PASS" && item.guideMessage && (
            <p className="text-xs text-gray-600 mt-2 bg-white p-2 rounded border border-gray-200">
              {item.guideMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
