"use client";

import type { VerificationItem, VerificationStatus } from "@/shared/types/verification";
import { CheckItem } from "./CheckItem";

interface CheckListProps {
  items: VerificationItem[];
}

const STATUS_SORT_ORDER: Record<VerificationStatus, number> = {
  FAIL: 0,
  WARN: 1,
  PASS: 2,
};

export function CheckList({ items }: CheckListProps) {
  const sortedItems = [...items].sort(
    (a, b) => STATUS_SORT_ORDER[a.status] - STATUS_SORT_ORDER[b.status]
  );

  return (
    <div className="space-y-2">
      {sortedItems.map((item) => (
        <CheckItem key={item.id} item={item} />
      ))}
    </div>
  );
}
