import type { SDDRule } from "@/shared/types/verification";

export const DEFAULT_SDD_RULES: SDDRule[] = [
  {
    id: "sdd-prd",
    name: "PRD.md 존재",
    description: "제품 요구사항 문서가 존재해야 합니다",
    priority: "required",
    type: "file",
    pattern: "PRD.md",
    guideMessage:
      "프로젝트 루트에 PRD.md 파일을 생성하세요. PRD는 제품의 요구사항을 정의하는 핵심 문서입니다.",
  },
  {
    id: "sdd-tech-spec",
    name: "TECH_SPEC.md 존재",
    description: "기술 명세서가 존재해야 합니다",
    priority: "required",
    type: "file",
    pattern: "TECH_SPEC.md",
    guideMessage:
      "프로젝트 루트에 TECH_SPEC.md 파일을 생성하세요. 기술 명세서는 구현 상세를 정의합니다.",
  },
  {
    id: "sdd-src",
    name: "src/ 디렉토리 존재",
    description: "소스 코드 디렉토리가 존재해야 합니다",
    priority: "required",
    type: "directory",
    pattern: "src/",
    guideMessage: "src/ 디렉토리를 생성하고 소스 코드를 배치하세요.",
  },
  {
    id: "sdd-claudedocs",
    name: "claudedocs/ 디렉토리 존재",
    description: "핸드오프 문서 디렉토리가 존재해야 합니다",
    priority: "recommended",
    type: "directory",
    pattern: "claudedocs/",
    guideMessage:
      "claudedocs/ 디렉토리를 생성하여 세션 간 핸드오프 문서를 관리하세요.",
  },
  {
    id: "sdd-task",
    name: "claudedocs/TASK.md 존재",
    description: "작업 추적 문서가 존재해야 합니다",
    priority: "recommended",
    type: "file",
    pattern: "claudedocs/TASK.md",
    guideMessage:
      "claudedocs/TASK.md 파일을 생성하여 Phase별 작업 진행 상황을 추적하세요.",
  },
  {
    id: "sdd-module-pattern",
    name: "모듈 구조 (index.ts + internal/)",
    description: "SDD 모듈 패턴을 준수해야 합니다",
    priority: "recommended",
    type: "glob",
    pattern: "src/**/index.ts",
    guideMessage:
      "각 모듈은 index.ts(Public API)와 internal/(Private) 구조를 따르세요.",
  },
];
