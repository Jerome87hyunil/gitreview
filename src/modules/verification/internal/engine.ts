import type { GitHubTree } from "@/shared/types/github";
import type {
  SDDRule,
  VerificationItem,
  VerificationResult,
} from "@/shared/types/verification";
import { matchGlob } from "./glob-matcher";

export function runVerification(
  repoFullName: string,
  tree: GitHubTree,
  rules: SDDRule[]
): VerificationResult {
  const paths = tree.tree.map((item) => item.path);
  const items: VerificationItem[] = [];

  for (const rule of rules) {
    const passed = checkRule(rule, paths);
    items.push({
      id: rule.id,
      name: rule.name,
      description: rule.description,
      priority: rule.priority,
      status: passed ? "PASS" : rule.priority === "required" ? "FAIL" : "WARN",
      pattern: rule.pattern,
      guideMessage: rule.guideMessage,
    });
  }

  const requiredItems = items.filter((i) => i.priority === "required");
  const passedRequired = requiredItems.filter((i) => i.status === "PASS");
  const complianceRate =
    requiredItems.length > 0
      ? Math.round((passedRequired.length / requiredItems.length) * 100)
      : 100;

  return {
    repoFullName,
    timestamp: new Date().toISOString(),
    totalItems: items.length,
    passedItems: items.filter((i) => i.status === "PASS").length,
    failedItems: items.filter((i) => i.status === "FAIL").length,
    warnedItems: items.filter((i) => i.status === "WARN").length,
    complianceRate,
    items,
  };
}

function checkRule(rule: SDDRule, paths: string[]): boolean {
  switch (rule.type) {
    case "file":
      return paths.some(
        (p) => p === rule.pattern || p.endsWith(`/${rule.pattern}`)
      );
    case "directory": {
      const dirPattern = rule.pattern.endsWith("/")
        ? rule.pattern.slice(0, -1)
        : rule.pattern;
      return paths.some(
        (p) => p === dirPattern || p.startsWith(`${dirPattern}/`)
      );
    }
    case "glob":
      return matchGlob(rule.pattern, paths);
    default:
      return false;
  }
}
