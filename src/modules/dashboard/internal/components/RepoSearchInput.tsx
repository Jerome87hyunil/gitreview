"use client";

import { Input } from "@/shared/ui/Input";
import { MESSAGES } from "@/shared/constants/messages";

interface RepoSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function RepoSearchInput({ value, onChange }: RepoSearchInputProps) {
  return (
    <Input
      type="text"
      placeholder={MESSAGES.REPO.SEARCH_PLACEHOLDER}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
