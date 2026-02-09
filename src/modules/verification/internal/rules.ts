import type { SDDRule } from "@/shared/types/verification";
import { DEFAULT_SDD_RULES } from "@/shared/constants/sdd-defaults";

export function getDefaultRules(): SDDRule[] {
  return [...DEFAULT_SDD_RULES];
}
