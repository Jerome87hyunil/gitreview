import yaml from "js-yaml";
import type {
  SDDSpec,
  SDDRule,
  VerificationPriority,
} from "@/shared/types/verification";

export function parseSDDSpec(
  content: string,
  format: "md" | "json" | "yaml" | "yml"
): SDDSpec {
  switch (format) {
    case "json":
      return parseJSON(content);
    case "yaml":
    case "yml":
      return parseYAML(content);
    case "md":
      return parseMarkdown(content);
  }
}

function parseJSON(content: string): SDDSpec {
  const parsed = JSON.parse(content);
  if (parsed.rules && Array.isArray(parsed.rules)) {
    return { rules: parsed.rules.map(normalizeRule) };
  }
  return { rules: [] };
}

function parseYAML(content: string): SDDSpec {
  const parsed = yaml.load(content) as Record<string, unknown>;
  if (
    parsed &&
    typeof parsed === "object" &&
    "rules" in parsed &&
    Array.isArray(parsed.rules)
  ) {
    return {
      rules: (parsed.rules as Record<string, unknown>[]).map(normalizeRule),
    };
  }
  return { rules: [] };
}

function parseMarkdown(content: string): SDDSpec {
  const rules: SDDRule[] = [];
  const lines = content.split("\n");

  const tableRowRegex =
    /^\|\s*`?([^|`]+)`?\s*\|\s*([^|]+)\s*\|\s*([^|]+)\s*\|/;
  const checklistRegex = /^-\s*\[[\sx]\]\s*`?([^\s`]+)`?/;

  let ruleIndex = 0;

  for (const line of lines) {
    const tableMatch = line.match(tableRowRegex);
    if (tableMatch) {
      const [, pattern, typeStr, priorityStr] = tableMatch;
      const trimmedPattern = pattern.trim();
      const trimmedType = typeStr.trim().toLowerCase();
      const trimmedPriority = priorityStr.trim().toLowerCase();

      if (
        trimmedPattern === "검증 항목" ||
        trimmedPattern === "---" ||
        trimmedPattern.startsWith("-")
      )
        continue;

      const type = inferType(trimmedType, trimmedPattern);
      const priority: VerificationPriority =
        trimmedPriority.includes("필수") || trimmedPriority.includes("required")
          ? "required"
          : "recommended";

      rules.push({
        id: `custom-${ruleIndex++}`,
        name: trimmedPattern,
        description: typeStr.trim(),
        priority,
        type,
        pattern: trimmedPattern,
        guideMessage: `${trimmedPattern} 항목을 추가하세요.`,
      });
      continue;
    }

    const checklistMatch = line.match(checklistRegex);
    if (checklistMatch) {
      const pattern = checklistMatch[1].trim();
      const type = inferType("", pattern);

      rules.push({
        id: `custom-${ruleIndex++}`,
        name: pattern,
        description: `${pattern} 존재 확인`,
        priority: "required",
        type,
        pattern,
        guideMessage: `${pattern} 항목을 추가하세요.`,
      });
    }
  }

  return { rules };
}

function inferType(
  typeStr: string,
  pattern: string
): "file" | "directory" | "glob" {
  if (
    typeStr.includes("directory") ||
    typeStr.includes("디렉토리") ||
    pattern.endsWith("/")
  ) {
    return "directory";
  }
  if (pattern.includes("*") || pattern.includes("**")) {
    return "glob";
  }
  return "file";
}

function normalizeRule(
  raw: Record<string, unknown>,
  index?: number
): SDDRule {
  return {
    id: (raw.id as string) ?? `custom-${index ?? 0}`,
    name: (raw.name as string) ?? (raw.pattern as string) ?? "Unknown",
    description: (raw.description as string) ?? "",
    priority: (
      (raw.priority as string) === "required" ? "required" : "recommended"
    ) as VerificationPriority,
    type: ((raw.type as string) ?? "file") as "file" | "directory" | "glob",
    pattern: (raw.pattern as string) ?? "",
    guideMessage:
      (raw.guideMessage as string) ??
      (raw.guide_message as string) ??
      `${raw.pattern ?? ""} 항목을 추가하세요.`,
  };
}
