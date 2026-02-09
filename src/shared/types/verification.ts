export type VerificationStatus = "PASS" | "FAIL" | "WARN";
export type VerificationPriority = "required" | "recommended";

export interface VerificationItem {
  id: string;
  name: string;
  description: string;
  priority: VerificationPriority;
  status: VerificationStatus;
  pattern: string;
  guideMessage: string;
}

export interface VerificationResult {
  repoFullName: string;
  timestamp: string;
  totalItems: number;
  passedItems: number;
  failedItems: number;
  warnedItems: number;
  complianceRate: number;
  items: VerificationItem[];
}

export interface SDDSpec {
  rules: SDDRule[];
}

export interface SDDRule {
  id: string;
  name: string;
  description: string;
  priority: VerificationPriority;
  type: "file" | "directory" | "glob";
  pattern: string;
  guideMessage: string;
}

export interface UploadedFile {
  name: string;
  size: number;
  type: string;
  content: string;
  format: "md" | "json" | "yaml" | "yml";
}
