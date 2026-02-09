export const MESSAGES = {
  AUTH: {
    LOGIN_TITLE: "SDD Review Dashboard",
    LOGIN_SUBTITLE: "GitHub 저장소의 SDD 준수 여부를 검증하세요",
    LOGIN_BUTTON: "GitHub로 로그인",
    LOGOUT_BUTTON: "로그아웃",
    UNAUTHORIZED: "로그인이 필요합니다",
  },
  REPO: {
    SEARCH_PLACEHOLDER: "저장소 검색...",
    NO_REPOS: "저장소가 없습니다",
    LOADING: "저장소 목록을 불러오는 중...",
    SELECT_PROMPT: "검증할 저장소를 선택하세요",
  },
  UPLOAD: {
    DRAG_DROP: "SDD 스펙 파일을 드래그하거나 클릭하여 업로드",
    SUPPORTED_FORMATS: "지원 형식: .md, .json, .yaml, .yml",
    INVALID_FORMAT: "지원하지 않는 파일 형식입니다",
    FILE_TOO_LARGE: "파일 크기가 너무 큽니다 (최대 1MB)",
  },
  VERIFY: {
    BUTTON: "SDD 검증 실행",
    RUNNING: "검증 중...",
    COMPLETE: "검증 완료",
    ERROR: "검증 중 오류가 발생했습니다",
  },
  RESULT: {
    COMPLIANCE_RATE: "SDD 준수율",
    TOTAL_ITEMS: "전체 검증 항목",
    PASSED: "통과",
    FAILED: "실패",
    WARNED: "권장",
  },
  ERROR: {
    GITHUB_API: "GitHub API 요청에 실패했습니다. 잠시 후 다시 시도해주세요.",
    NETWORK: "네트워크 오류가 발생했습니다.",
    UNKNOWN: "알 수 없는 오류가 발생했습니다.",
  },
} as const;
