# TECH_SPEC: SDD Review Dashboard (GitReview)

> PRD 참조: PRD.md
> 작성일: 2026-02-09
> 상태: Draft

---

## 1. 프로젝트 개요

GitHub 저장소가 SDD(Spec-Driven Development) 구조를 준수하는지 자동 검증하는 웹 대시보드.
사용자는 GitHub OAuth로 인증 후, 자신의 저장소를 선택하고 SDD 스펙 파일을 업로드하면
검증 엔진이 저장소의 파일 트리를 분석하여 준수 여부를 판정하고 결과를 시각화한다.

**핵심 기술 흐름**:
```
GitHub OAuth 인증 → Octokit으로 repo 목록 조회 → SDD 스펙 파일 파싱
→ repo 파일 트리 조회 → 검증 엔진 실행 → 결과 대시보드 렌더링
```

---

## 2. 기술 스택

| 구분 | 기술 | 버전 | 선정 근거 |
|------|------|------|----------|
| Framework | Next.js | 15+ | App Router, RSC, API Routes 통합, PRD 지정 |
| Language | TypeScript | 5.x | 타입 안전성, 인터페이스 기반 설계 |
| Auth | NextAuth.js | 5.x (v5 beta) | Next.js App Router 네이티브 지원, GitHub OAuth 내장 |
| GitHub API | Octokit | 4.x | GitHub 공식 REST API 클라이언트, 타입 지원 |
| Styling | Tailwind CSS | 3.4+ | 유틸리티 기반, 빠른 반응형 구현 |
| State | React hooks | - | useState/useContext, RSC와 조합, 추가 의존성 불필요 |
| Linting | ESLint | 9.x | Next.js 기본 제공, 코드 품질 유지 |

---

## 3. 시스템 아키텍처

```
[Browser]
  |
  |-- (1) GitHub OAuth Flow
  |       ├── /login → NextAuth → GitHub OAuth → callback
  |       └── Session (JWT) 발급
  |
  |-- (2) Dashboard Page (RSC + Client Components)
  |       ├── RepoSelector (Client) → /api/repos
  |       ├── FileUploader (Client) → client-side parsing
  |       └── VerificationResult (Client) → /api/verify
  |
  |-- (3) API Routes
  |       ├── /api/auth/[...nextauth] → NextAuth handler
  |       ├── /api/repos → Octokit.repos.listForAuthenticatedUser
  |       └── /api/verify → Octokit.git.getTree + Verification Engine
  |
[GitHub API]
  ├── OAuth 2.0 Provider
  ├── repos.listForAuthenticatedUser
  └── git.getTree (recursive)
```

### 컴포넌트 관계도

```
app/layout.tsx (SessionProvider)
├── app/page.tsx (Landing - RSC)
├── app/login/page.tsx (Login - Client)
├── app/dashboard/page.tsx (Dashboard - RSC wrapper)
│   └── DashboardClient (Client Component)
│       ├── RepoSelector
│       │   ├── RepoSearchInput
│       │   └── RepoList → RepoCard
│       ├── FileUploader
│       │   └── FilePreview
│       ├── VerifyButton
│       └── VerificationResult
│           ├── ComplianceGauge
│           ├── CheckList → CheckItem
│           └── ResultSummaryCard
└── API Routes (Server)
    ├── /api/auth/[...nextauth]
    ├── /api/repos
    └── /api/verify
```

---

## 4. 디렉토리 구조

```
gitreview/
├── PRD.md
├── TECH_SPEC.md
├── claudedocs/
│   ├── TASK.md
│   └── HANDOFF_*.md
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # 루트 레이아웃 (SessionProvider)
│   │   ├── page.tsx                      # 랜딩 페이지
│   │   ├── globals.css                   # Tailwind 글로벌 스타일
│   │   ├── login/
│   │   │   └── page.tsx                  # 로그인 페이지
│   │   ├── dashboard/
│   │   │   └── page.tsx                  # 대시보드 페이지 (보호 라우트)
│   │   └── api/
│   │       ├── auth/
│   │       │   └── [...nextauth]/
│   │       │       └── route.ts          # NextAuth API handler
│   │       ├── repos/
│   │       │   └── route.ts              # repo 목록 API
│   │       └── verify/
│   │           └── route.ts              # SDD 검증 API
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── index.ts                  # Public API: authOptions, getSession 등
│   │   │   └── internal/
│   │   │       ├── auth-options.ts       # NextAuth 설정
│   │   │       ├── session-helpers.ts    # 세션 유틸리티
│   │   │       └── middleware.ts         # 인증 미들웨어 로직
│   │   ├── github/
│   │   │   ├── index.ts                  # Public API: fetchRepos, fetchTree 등
│   │   │   └── internal/
│   │   │       ├── octokit-client.ts     # Octokit 인스턴스 생성
│   │   │       ├── repos.ts             # repo 조회 로직
│   │   │       └── tree.ts              # 파일 트리 조회 로직
│   │   ├── verification/
│   │   │   ├── index.ts                  # Public API: runVerification, parseSpec 등
│   │   │   └── internal/
│   │   │       ├── spec-parser.ts        # SDD 스펙 파일 파싱
│   │   │       ├── rules.ts             # 기본 검증 규칙 정의
│   │   │       ├── engine.ts            # 검증 엔진 핵심 로직
│   │   │       └── glob-matcher.ts      # glob 패턴 매칭
│   │   └── dashboard/
│   │       ├── index.ts                  # Public API: 컴포넌트 re-export
│   │       └── internal/
│   │           ├── components/
│   │           │   ├── DashboardClient.tsx     # 대시보드 클라이언트 루트
│   │           │   ├── RepoSelector.tsx        # repo 선택 영역
│   │           │   ├── RepoSearchInput.tsx     # repo 검색 입력
│   │           │   ├── RepoList.tsx            # repo 목록
│   │           │   ├── RepoCard.tsx            # repo 개별 카드
│   │           │   ├── FileUploader.tsx        # 파일 업로드 영역
│   │           │   ├── FilePreview.tsx         # 업로드 파일 미리보기
│   │           │   ├── VerifyButton.tsx        # 검증 실행 버튼
│   │           │   ├── VerificationResult.tsx  # 검증 결과 영역
│   │           │   ├── ComplianceGauge.tsx     # 준수율 게이지
│   │           │   ├── CheckList.tsx           # 체크리스트
│   │           │   ├── CheckItem.tsx           # 체크 항목
│   │           │   └── ResultSummaryCard.tsx   # 결과 요약 카드
│   │           └── hooks/
│   │               ├── useRepos.ts             # repo 데이터 fetch hook
│   │               ├── useFileUpload.ts        # 파일 업로드 상태 hook
│   │               └── useVerification.ts      # 검증 실행/결과 hook
│   ├── shared/
│   │   ├── constants/
│   │   │   ├── routes.ts                # 라우트 경로 상수
│   │   │   ├── sdd-defaults.ts          # SDD 기본 검증 항목 상수
│   │   │   └── messages.ts             # UI 메시지 상수
│   │   ├── types/
│   │   │   ├── auth.ts                  # 인증 관련 타입
│   │   │   ├── github.ts               # GitHub API 관련 타입
│   │   │   ├── verification.ts          # 검증 관련 타입
│   │   │   └── api.ts                   # API 응답 공통 타입
│   │   └── ui/
│   │       ├── Button.tsx               # 공통 버튼
│   │       ├── Card.tsx                 # 공통 카드
│   │       ├── Input.tsx                # 공통 입력
│   │       ├── Badge.tsx                # 상태 뱃지
│   │       ├── Spinner.tsx              # 로딩 스피너
│   │       └── ErrorMessage.tsx         # 에러 메시지
│   └── middleware.ts                    # Next.js 미들웨어 (인증 보호)
├── .env.local                           # 환경 변수 (gitignore)
├── .env.example                         # 환경 변수 템플릿
├── next.config.ts                       # Next.js 설정
├── tailwind.config.ts                   # Tailwind 설정
├── tsconfig.json                        # TypeScript 설정
└── package.json
```

---

## 5. 데이터 모델 (TypeScript 타입 정의)

### 5.1 인증 타입 (`src/shared/types/auth.ts`)

```typescript
/** NextAuth 세션에 포함될 사용자 정보 */
export interface GitHubUser {
  id: string;
  name: string;
  email: string;
  image: string;
  accessToken: string;  // GitHub API 호출용
}

/** 확장된 NextAuth Session */
export interface ExtendedSession {
  user: GitHubUser;
  expires: string;
}
```

### 5.2 GitHub 타입 (`src/shared/types/github.ts`)

```typescript
/** GitHub Repository 정보 */
export interface GitHubRepo {
  id: number;
  name: string;
  fullName: string;         // owner/repo
  description: string | null;
  language: string | null;
  isPrivate: boolean;
  updatedAt: string;        // ISO 8601
  htmlUrl: string;
  defaultBranch: string;
}

/** GitHub 파일 트리 항목 */
export interface GitHubTreeItem {
  path: string;
  mode: string;
  type: "blob" | "tree";    // blob = file, tree = directory
  sha: string;
  size?: number;
}

/** GitHub 파일 트리 응답 */
export interface GitHubTree {
  sha: string;
  tree: GitHubTreeItem[];
  truncated: boolean;
}
```

### 5.3 검증 타입 (`src/shared/types/verification.ts`)

```typescript
/** 검증 상태 */
export type VerificationStatus = "PASS" | "FAIL" | "WARN";

/** 검증 항목 우선순위 */
export type VerificationPriority = "required" | "recommended";

/** 단일 검증 항목 */
export interface VerificationItem {
  id: string;
  name: string;
  description: string;
  priority: VerificationPriority;
  status: VerificationStatus;
  pattern: string;           // 검증 대상 경로 또는 glob 패턴
  guideMessage: string;      // FAIL 시 안내 메시지
}

/** 전체 검증 결과 */
export interface VerificationResult {
  repoFullName: string;
  timestamp: string;          // ISO 8601
  totalItems: number;
  passedItems: number;
  failedItems: number;
  warnedItems: number;
  complianceRate: number;     // 0-100 (필수 항목 기준)
  items: VerificationItem[];
}

/** SDD 스펙 파일 파싱 결과 */
export interface SDDSpec {
  rules: SDDRule[];
}

/** SDD 검증 규칙 (파싱된 단일 항목) */
export interface SDDRule {
  id: string;
  name: string;
  description: string;
  priority: VerificationPriority;
  type: "file" | "directory" | "glob";
  pattern: string;
  guideMessage: string;
}

/** 업로드된 파일 정보 */
export interface UploadedFile {
  name: string;
  size: number;
  type: string;              // MIME type
  content: string;           // 파일 내용 (text)
  format: "md" | "json" | "yaml" | "yml";
}
```

### 5.4 API 공통 타입 (`src/shared/types/api.ts`)

```typescript
/** API 성공 응답 */
export interface ApiResponse<T> {
  success: true;
  data: T;
}

/** API 에러 응답 */
export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

/** API 응답 유니온 타입 */
export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;

/** Repos API 응답 */
export type ReposApiResponse = ApiResult<GitHubRepo[]>;

/** Verify API 요청 */
export interface VerifyApiRequest {
  repoFullName: string;
  branch: string;
  spec: SDDSpec;
}

/** Verify API 응답 */
export type VerifyApiResponse = ApiResult<VerificationResult>;
```

---

## 6. API 설계

### 6.1 `GET /api/repos`

> repo 목록 조회 (인증 필수)

| 항목 | 내용 |
|------|------|
| Method | GET |
| Auth | NextAuth 세션 필수 (accessToken 사용) |
| Query | `?page=1&per_page=30&sort=updated` |
| Response 200 | `ApiResponse<GitHubRepo[]>` |
| Response 401 | `ApiErrorResponse { code: "UNAUTHORIZED" }` |
| Response 500 | `ApiErrorResponse { code: "GITHUB_API_ERROR" }` |

**핵심 로직**:
```typescript
// src/app/api/repos/route.ts
export async function GET(request: Request): Promise<Response> {
  // 1. 세션 확인 (getServerSession)
  // 2. accessToken으로 Octokit 인스턴스 생성
  // 3. repos.listForAuthenticatedUser 호출
  // 4. GitHubRepo[] 형태로 매핑하여 반환
}
```

### 6.2 `POST /api/verify`

> SDD 구조 검증 실행 (인증 필수)

| 항목 | 내용 |
|------|------|
| Method | POST |
| Auth | NextAuth 세션 필수 |
| Body | `VerifyApiRequest` |
| Response 200 | `ApiResponse<VerificationResult>` |
| Response 400 | `ApiErrorResponse { code: "INVALID_REQUEST" }` |
| Response 401 | `ApiErrorResponse { code: "UNAUTHORIZED" }` |
| Response 500 | `ApiErrorResponse { code: "GITHUB_API_ERROR" \| "VERIFICATION_ERROR" }` |

**핵심 로직**:
```typescript
// src/app/api/verify/route.ts
export async function POST(request: Request): Promise<Response> {
  // 1. 세션 확인
  // 2. request body 파싱 (VerifyApiRequest)
  // 3. accessToken으로 repo 파일 트리 조회 (recursive)
  // 4. 기본 SDD 규칙 + 커스텀 규칙 병합
  // 5. 검증 엔진 실행
  // 6. VerificationResult 반환
}
```

### 6.3 `GET/POST /api/auth/[...nextauth]`

> NextAuth.js 인증 핸들러

| 항목 | 내용 |
|------|------|
| Provider | GitHub OAuth |
| Callback | JWT에 accessToken 저장 |
| Session | accessToken을 session에 노출 |

---

## 7. 핵심 모듈 설계

### 7.1 auth 모듈 (`src/modules/auth/`)

**책임**: GitHub OAuth 인증, 세션 관리, 인증 미들웨어

**Public API** (`src/modules/auth/index.ts`):
```typescript
export { authOptions } from "./internal/auth-options";
export { getServerAuthSession } from "./internal/session-helpers";
export { isAuthenticated } from "./internal/middleware";
```

**Internal 구현**:

| 파일 | 책임 | 핵심 함수 |
|------|------|----------|
| `auth-options.ts` | NextAuth 설정 객체 | `authOptions: NextAuthOptions` |
| `session-helpers.ts` | 세션 조회 유틸 | `getServerAuthSession(): Promise<ExtendedSession \| null>` |
| `middleware.ts` | 인증 검사 로직 | `isAuthenticated(session): boolean` |

**auth-options.ts 상세**:
```typescript
export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      authorization: { params: { scope: "read:user repo" } },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      // account.access_token을 token에 저장
    },
    async session({ session, token }) {
      // token.accessToken을 session.user에 노출
    },
  },
  pages: {
    signIn: "/login",
  },
};
```

### 7.2 github 모듈 (`src/modules/github/`)

**책임**: GitHub API 통신, repo 목록 조회, 파일 트리 조회

**Public API** (`src/modules/github/index.ts`):
```typescript
export { fetchUserRepos } from "./internal/repos";
export { fetchRepoTree } from "./internal/tree";
export { createOctokitClient } from "./internal/octokit-client";
```

**Internal 구현**:

| 파일 | 책임 | 핵심 함수 |
|------|------|----------|
| `octokit-client.ts` | Octokit 인스턴스 팩토리 | `createOctokitClient(accessToken: string): Octokit` |
| `repos.ts` | repo 목록 조회 | `fetchUserRepos(octokit: Octokit, options?: RepoFetchOptions): Promise<GitHubRepo[]>` |
| `tree.ts` | 파일 트리 조회 | `fetchRepoTree(octokit: Octokit, owner: string, repo: string, branch: string): Promise<GitHubTree>` |

**repos.ts 상세**:
```typescript
export interface RepoFetchOptions {
  page?: number;
  perPage?: number;
  sort?: "updated" | "created" | "pushed" | "full_name";
}

export async function fetchUserRepos(
  octokit: Octokit,
  options: RepoFetchOptions = {}
): Promise<GitHubRepo[]> {
  // octokit.rest.repos.listForAuthenticatedUser 호출
  // 응답을 GitHubRepo[] 타입으로 매핑
}
```

**tree.ts 상세**:
```typescript
export async function fetchRepoTree(
  octokit: Octokit,
  owner: string,
  repo: string,
  branch: string
): Promise<GitHubTree> {
  // octokit.rest.git.getTree({ owner, repo, tree_sha: branch, recursive: "1" })
  // 응답을 GitHubTree 타입으로 매핑
}
```

### 7.3 verification 모듈 (`src/modules/verification/`)

**책임**: SDD 스펙 파싱, 검증 규칙 관리, 검증 엔진 실행

**Public API** (`src/modules/verification/index.ts`):
```typescript
export { parseSDDSpec } from "./internal/spec-parser";
export { getDefaultRules } from "./internal/rules";
export { runVerification } from "./internal/engine";
export { matchGlob } from "./internal/glob-matcher";
```

**Internal 구현**:

| 파일 | 책임 | 핵심 함수 |
|------|------|----------|
| `spec-parser.ts` | SDD 스펙 파일 파싱 | `parseSDDSpec(content: string, format: UploadedFile["format"]): SDDSpec` |
| `rules.ts` | 기본 SDD 검증 규칙 | `getDefaultRules(): SDDRule[]` |
| `engine.ts` | 검증 실행 엔진 | `runVerification(tree: GitHubTree, rules: SDDRule[]): VerificationResult` |
| `glob-matcher.ts` | glob 패턴 매칭 | `matchGlob(pattern: string, paths: string[]): boolean` |

**engine.ts 상세**:
```typescript
export function runVerification(
  repoFullName: string,
  tree: GitHubTree,
  rules: SDDRule[]
): VerificationResult {
  // 1. tree.tree에서 모든 경로 추출
  // 2. 각 rule에 대해:
  //    - type === "file": 정확한 경로 매칭
  //    - type === "directory": 해당 경로 prefix를 가진 항목 존재 확인
  //    - type === "glob": matchGlob으로 패턴 매칭
  // 3. 각 항목의 PASS/FAIL/WARN 결정
  // 4. complianceRate 계산 (필수 항목 중 PASS 비율)
  // 5. VerificationResult 조합하여 반환
}
```

**spec-parser.ts 상세**:
```typescript
export function parseSDDSpec(
  content: string,
  format: UploadedFile["format"]
): SDDSpec {
  // format별 파싱:
  //   "json" → JSON.parse
  //   "yaml" | "yml" → YAML 파싱 (js-yaml)
  //   "md" → Markdown에서 검증 규칙 추출 (정규식 기반)
  // SDDRule[] 형태로 변환
}
```

### 7.4 dashboard 모듈 (`src/modules/dashboard/`)

**책임**: 대시보드 UI 컴포넌트 관리, 데이터 fetch 훅 제공

**Public API** (`src/modules/dashboard/index.ts`):
```typescript
// Components
export { DashboardClient } from "./internal/components/DashboardClient";

// Hooks
export { useRepos } from "./internal/hooks/useRepos";
export { useFileUpload } from "./internal/hooks/useFileUpload";
export { useVerification } from "./internal/hooks/useVerification";
```

---

## 8. 컴포넌트 설계

### 8.1 DashboardClient

```typescript
// src/modules/dashboard/internal/components/DashboardClient.tsx
"use client";

interface DashboardClientProps {
  userName: string;
  userImage: string;
}

// 상태 관리:
// - selectedRepo: GitHubRepo | null
// - uploadedFile: UploadedFile | null
// - verificationResult: VerificationResult | null
// - step: "repo" | "upload" | "result"
```

### 8.2 RepoSelector

```typescript
// src/modules/dashboard/internal/components/RepoSelector.tsx
interface RepoSelectorProps {
  onRepoSelect: (repo: GitHubRepo) => void;
  selectedRepo: GitHubRepo | null;
}
```

### 8.3 RepoSearchInput

```typescript
// src/modules/dashboard/internal/components/RepoSearchInput.tsx
interface RepoSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
```

### 8.4 RepoCard

```typescript
// src/modules/dashboard/internal/components/RepoCard.tsx
interface RepoCardProps {
  repo: GitHubRepo;
  isSelected: boolean;
  onSelect: (repo: GitHubRepo) => void;
}
```

### 8.5 FileUploader

```typescript
// src/modules/dashboard/internal/components/FileUploader.tsx
interface FileUploaderProps {
  onFileUpload: (file: UploadedFile) => void;
  uploadedFile: UploadedFile | null;
  onFileRemove: () => void;
}

// 기능:
// - 드래그 앤 드롭 지원 (onDragOver, onDrop)
// - 클릭하여 파일 선택 (input[type="file"])
// - 허용 형식: .md, .json, .yaml, .yml
// - FileReader로 내용 읽기
```

### 8.6 FilePreview

```typescript
// src/modules/dashboard/internal/components/FilePreview.tsx
interface FilePreviewProps {
  file: UploadedFile;
  onRemove: () => void;
}

// 표시 정보: 파일명, 크기(KB), 형식 뱃지
```

### 8.7 VerifyButton

```typescript
// src/modules/dashboard/internal/components/VerifyButton.tsx
interface VerifyButtonProps {
  disabled: boolean;
  loading: boolean;
  onClick: () => void;
}
```

### 8.8 VerificationResult (컴포넌트)

```typescript
// src/modules/dashboard/internal/components/VerificationResult.tsx
interface VerificationResultProps {
  result: VerificationResult;
}
```

### 8.9 ComplianceGauge

```typescript
// src/modules/dashboard/internal/components/ComplianceGauge.tsx
interface ComplianceGaugeProps {
  rate: number;  // 0-100
}

// 시각화: 원형 게이지 또는 프로그레스 바
// 색상: rate >= 80 → green, >= 50 → yellow, < 50 → red
```

### 8.10 CheckList / CheckItem

```typescript
// src/modules/dashboard/internal/components/CheckList.tsx
interface CheckListProps {
  items: VerificationItem[];
}

// src/modules/dashboard/internal/components/CheckItem.tsx
interface CheckItemProps {
  item: VerificationItem;
}

// PASS → 체크 아이콘(green), FAIL → X 아이콘(red), WARN → 경고 아이콘(yellow)
// FAIL 항목: guideMessage 표시
```

### 8.11 ResultSummaryCard

```typescript
// src/modules/dashboard/internal/components/ResultSummaryCard.tsx
interface ResultSummaryCardProps {
  result: VerificationResult;
}

// 표시: repo명, 검증 시간, 총 항목 수, PASS/FAIL/WARN 수
```

---

## 9. Custom Hooks 설계

### 9.1 useRepos

```typescript
// src/modules/dashboard/internal/hooks/useRepos.ts
interface UseReposReturn {
  repos: GitHubRepo[];
  filteredRepos: GitHubRepo[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  refetch: () => void;
}

export function useRepos(): UseReposReturn {
  // 1. /api/repos fetch
  // 2. searchQuery로 클라이언트 사이드 필터링 (repo.name 포함 여부)
  // 3. 로딩/에러 상태 관리
}
```

### 9.2 useFileUpload

```typescript
// src/modules/dashboard/internal/hooks/useFileUpload.ts
interface UseFileUploadReturn {
  uploadedFile: UploadedFile | null;
  handleFileUpload: (file: File) => Promise<void>;
  handleFileRemove: () => void;
  error: string | null;
}

export function useFileUpload(): UseFileUploadReturn {
  // 1. File 객체 → FileReader로 text 읽기
  // 2. 확장자 검증 (.md, .json, .yaml, .yml)
  // 3. UploadedFile 상태 저장
  // 4. 파일 교체/삭제 처리
}
```

### 9.3 useVerification

```typescript
// src/modules/dashboard/internal/hooks/useVerification.ts
interface UseVerificationReturn {
  result: VerificationResult | null;
  isVerifying: boolean;
  error: string | null;
  runVerification: (repoFullName: string, branch: string, spec: SDDSpec) => Promise<void>;
  reset: () => void;
}

export function useVerification(): UseVerificationReturn {
  // 1. POST /api/verify 호출
  // 2. 로딩 상태 관리
  // 3. 결과 저장
  // 4. 에러 처리
}
```

---

## 10. 인증 플로우

### 10.1 GitHub OAuth 전체 흐름

```
1. 사용자 → /login 페이지 방문
2. "GitHub로 로그인" 버튼 클릭
3. signIn("github") 호출 → GitHub OAuth 인증 페이지로 리다이렉트
4. 사용자 → GitHub에서 권한 승인
5. GitHub → /api/auth/callback/github 으로 리다이렉트 (authorization code 포함)
6. NextAuth → authorization code로 access_token 교환
7. JWT callback → access_token을 JWT에 저장
8. Session callback → access_token을 session.user에 노출
9. 사용자 → /dashboard로 리다이렉트
```

### 10.2 미들웨어 보호 라우트

```typescript
// src/middleware.ts
import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: ["/dashboard/:path*", "/api/repos/:path*", "/api/verify/:path*"],
};
```

### 10.3 세션 스키마 (JWT)

```typescript
// JWT Token 확장
interface ExtendedJWT extends JWT {
  accessToken: string;
  userId: string;
}

// Session 확장
interface ExtendedSession extends Session {
  user: {
    id: string;
    name: string;
    email: string;
    image: string;
    accessToken: string;
  };
}
```

---

## 11. 검증 엔진 설계

### 11.1 검증 파이프라인

```
SDD 스펙 파일(업로드) ─┐
                        ├→ [규칙 병합] → [검증 엔진] → [결과 생성]
기본 SDD 규칙 ──────────┘       ↑
                          GitHub 파일 트리
```

### 11.2 기본 SDD 검증 규칙 (`src/modules/verification/internal/rules.ts`)

```typescript
import { SDDRule } from "@/shared/types/verification";
import { DEFAULT_SDD_RULES } from "@/shared/constants/sdd-defaults";

export function getDefaultRules(): SDDRule[] {
  return DEFAULT_SDD_RULES;
}
```

```typescript
// src/shared/constants/sdd-defaults.ts
import { SDDRule } from "@/shared/types/verification";

export const DEFAULT_SDD_RULES: SDDRule[] = [
  {
    id: "sdd-prd",
    name: "PRD.md 존재",
    description: "제품 요구사항 문서가 존재해야 합니다",
    priority: "required",
    type: "file",
    pattern: "PRD.md",
    guideMessage: "프로젝트 루트에 PRD.md 파일을 생성하세요. PRD는 제품의 요구사항을 정의하는 핵심 문서입니다.",
  },
  {
    id: "sdd-tech-spec",
    name: "TECH_SPEC.md 존재",
    description: "기술 명세서가 존재해야 합니다",
    priority: "required",
    type: "file",
    pattern: "TECH_SPEC.md",
    guideMessage: "프로젝트 루트에 TECH_SPEC.md 파일을 생성하세요. 기술 명세서는 구현 상세를 정의합니다.",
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
    guideMessage: "claudedocs/ 디렉토리를 생성하여 세션 간 핸드오프 문서를 관리하세요.",
  },
  {
    id: "sdd-task",
    name: "claudedocs/TASK.md 존재",
    description: "작업 추적 문서가 존재해야 합니다",
    priority: "recommended",
    type: "file",
    pattern: "claudedocs/TASK.md",
    guideMessage: "claudedocs/TASK.md 파일을 생성하여 Phase별 작업 진행 상황을 추적하세요.",
  },
  {
    id: "sdd-module-pattern",
    name: "모듈 구조 (index.ts + internal/)",
    description: "SDD 모듈 패턴을 준수해야 합니다",
    priority: "recommended",
    type: "glob",
    pattern: "src/**/index.ts",
    guideMessage: "각 모듈은 index.ts(Public API)와 internal/(Private) 구조를 따르세요.",
  },
];
```

### 11.3 검증 엔진 핵심 알고리즘

```typescript
// src/modules/verification/internal/engine.ts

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
      status: passed
        ? "PASS"
        : rule.priority === "required"
          ? "FAIL"
          : "WARN",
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
      return paths.some((p) => p === rule.pattern || p.endsWith(`/${rule.pattern}`));
    case "directory":
      const dirPattern = rule.pattern.endsWith("/")
        ? rule.pattern.slice(0, -1)
        : rule.pattern;
      return paths.some((p) => p === dirPattern || p.startsWith(`${dirPattern}/`));
    case "glob":
      return matchGlob(rule.pattern, paths);
    default:
      return false;
  }
}
```

### 11.4 SDD 스펙 파일 파싱

```typescript
// src/modules/verification/internal/spec-parser.ts

export function parseSDDSpec(
  content: string,
  format: UploadedFile["format"]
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

// JSON 형식 예시:
// {
//   "rules": [
//     { "name": "API 문서", "type": "file", "pattern": "docs/API.md", "priority": "required" }
//   ]
// }

// YAML 형식 예시:
// rules:
//   - name: API 문서
//     type: file
//     pattern: docs/API.md
//     priority: required

// Markdown 형식: 테이블 또는 체크리스트에서 파일 경로 추출
```

### 11.5 Glob 패턴 매칭

```typescript
// src/modules/verification/internal/glob-matcher.ts

export function matchGlob(pattern: string, paths: string[]): boolean {
  // 간단한 glob 매칭 구현:
  // - "*" → 단일 경로 세그먼트 (/ 제외)
  // - "**" → 0개 이상의 경로 세그먼트
  // - 정규식 변환 후 매칭
  const regex = globToRegex(pattern);
  return paths.some((path) => regex.test(path));
}

function globToRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")  // 특수문자 이스케이프
    .replace(/\*\*/g, "{{GLOBSTAR}}")        // ** 임시 치환
    .replace(/\*/g, "[^/]*")                 // * → 단일 세그먼트
    .replace(/{{GLOBSTAR}}/g, ".*");         // ** → 모든 경로
  return new RegExp(`^${escaped}$`);
}
```

---

## 12. 상수 정의

### 12.1 라우트 상수 (`src/shared/constants/routes.ts`)

```typescript
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  API: {
    AUTH: "/api/auth",
    REPOS: "/api/repos",
    VERIFY: "/api/verify",
  },
} as const;
```

### 12.2 UI 메시지 상수 (`src/shared/constants/messages.ts`)

```typescript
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
```

### 12.3 파일 업로드 상수

```typescript
// src/shared/constants/upload.ts
export const UPLOAD = {
  ACCEPTED_EXTENSIONS: [".md", ".json", ".yaml", ".yml"] as const,
  ACCEPTED_MIME_TYPES: [
    "text/markdown",
    "application/json",
    "text/yaml",
    "application/x-yaml",
    "text/plain",
  ] as const,
  MAX_FILE_SIZE_BYTES: 1_048_576, // 1MB
} as const;
```

---

## 13. Phase별 구현 Contract

### Phase 1: 인증 및 기본 구조

| Contract | 파일 | 핵심 구현 |
|----------|------|----------|
| C1-1 | `package.json` | Next.js 15, next-auth, tailwindcss, typescript 의존성 설정 |
| C1-2 | `src/app/layout.tsx` | 루트 레이아웃, SessionProvider 래핑, 메타데이터 |
| C1-3 | `src/app/globals.css` | Tailwind directives, 기본 스타일 |
| C1-4 | `src/app/page.tsx` | 랜딩 페이지 (로그인 유도 CTA) |
| C1-5 | `src/app/login/page.tsx` | 로그인 페이지 (GitHub OAuth 버튼) |
| C1-6 | `src/modules/auth/index.ts` | auth 모듈 Public API |
| C1-7 | `src/modules/auth/internal/auth-options.ts` | NextAuth 설정 (GitHub Provider, JWT/Session callbacks) |
| C1-8 | `src/modules/auth/internal/session-helpers.ts` | `getServerAuthSession()` 구현 |
| C1-9 | `src/modules/auth/internal/middleware.ts` | `isAuthenticated()` 구현 |
| C1-10 | `src/app/api/auth/[...nextauth]/route.ts` | NextAuth API handler |
| C1-11 | `src/middleware.ts` | 보호 라우트 미들웨어 (/dashboard, /api/repos, /api/verify) |
| C1-12 | `src/shared/constants/routes.ts` | 라우트 상수 |
| C1-13 | `src/shared/constants/messages.ts` | UI 메시지 상수 |
| C1-14 | `src/shared/types/auth.ts` | 인증 관련 타입 |
| C1-15 | `src/shared/ui/Button.tsx` | 공통 버튼 컴포넌트 |
| C1-16 | `src/shared/ui/Spinner.tsx` | 로딩 스피너 컴포넌트 |
| C1-17 | `.env.example` | 환경 변수 템플릿 |
| C1-18 | `next.config.ts` | Next.js 설정 |
| C1-19 | `tailwind.config.ts` | Tailwind 설정 |

### Phase 2: GitHub 연동 및 Repo 선택

| Contract | 파일 | 핵심 구현 |
|----------|------|----------|
| C2-1 | `src/modules/github/index.ts` | github 모듈 Public API |
| C2-2 | `src/modules/github/internal/octokit-client.ts` | `createOctokitClient()` |
| C2-3 | `src/modules/github/internal/repos.ts` | `fetchUserRepos()` |
| C2-4 | `src/app/api/repos/route.ts` | GET /api/repos 핸들러 |
| C2-5 | `src/shared/types/github.ts` | GitHub 관련 타입 |
| C2-6 | `src/modules/dashboard/internal/hooks/useRepos.ts` | `useRepos()` hook |
| C2-7 | `src/modules/dashboard/internal/components/RepoSelector.tsx` | repo 선택 영역 |
| C2-8 | `src/modules/dashboard/internal/components/RepoSearchInput.tsx` | repo 검색 입력 |
| C2-9 | `src/modules/dashboard/internal/components/RepoList.tsx` | repo 목록 |
| C2-10 | `src/modules/dashboard/internal/components/RepoCard.tsx` | repo 카드 |
| C2-11 | `src/app/dashboard/page.tsx` | 대시보드 페이지 (RSC, 세션 확인) |
| C2-12 | `src/modules/dashboard/internal/components/DashboardClient.tsx` | 대시보드 클라이언트 루트 |
| C2-13 | `src/modules/dashboard/index.ts` | dashboard 모듈 Public API |
| C2-14 | `src/shared/ui/Card.tsx` | 공통 카드 컴포넌트 |
| C2-15 | `src/shared/ui/Input.tsx` | 공통 입력 컴포넌트 |
| C2-16 | `src/shared/ui/Badge.tsx` | 상태 뱃지 컴포넌트 |
| C2-17 | `src/shared/ui/ErrorMessage.tsx` | 에러 메시지 컴포넌트 |

### Phase 3: SDD 파일 업로드 및 검증

| Contract | 파일 | 핵심 구현 |
|----------|------|----------|
| C3-1 | `src/modules/verification/index.ts` | verification 모듈 Public API |
| C3-2 | `src/modules/verification/internal/spec-parser.ts` | `parseSDDSpec()` (JSON/YAML/MD 파싱) |
| C3-3 | `src/modules/verification/internal/rules.ts` | `getDefaultRules()` |
| C3-4 | `src/modules/verification/internal/engine.ts` | `runVerification()` |
| C3-5 | `src/modules/verification/internal/glob-matcher.ts` | `matchGlob()`, `globToRegex()` |
| C3-6 | `src/modules/github/internal/tree.ts` | `fetchRepoTree()` |
| C3-7 | `src/app/api/verify/route.ts` | POST /api/verify 핸들러 |
| C3-8 | `src/shared/types/verification.ts` | 검증 관련 타입 |
| C3-9 | `src/shared/types/api.ts` | API 공통 타입 |
| C3-10 | `src/shared/constants/sdd-defaults.ts` | 기본 SDD 검증 규칙 상수 |
| C3-11 | `src/shared/constants/upload.ts` | 파일 업로드 상수 |
| C3-12 | `src/modules/dashboard/internal/components/FileUploader.tsx` | 파일 업로드 컴포넌트 |
| C3-13 | `src/modules/dashboard/internal/components/FilePreview.tsx` | 파일 미리보기 |
| C3-14 | `src/modules/dashboard/internal/components/VerifyButton.tsx` | 검증 실행 버튼 |
| C3-15 | `src/modules/dashboard/internal/hooks/useFileUpload.ts` | `useFileUpload()` hook |
| C3-16 | `src/modules/dashboard/internal/hooks/useVerification.ts` | `useVerification()` hook |
| C3-17 | `package.json` (업데이트) | js-yaml 의존성 추가 |

### Phase 4: 대시보드 UI 및 결과 시각화

| Contract | 파일 | 핵심 구현 |
|----------|------|----------|
| C4-1 | `src/modules/dashboard/internal/components/VerificationResult.tsx` | 검증 결과 영역 |
| C4-2 | `src/modules/dashboard/internal/components/ComplianceGauge.tsx` | 준수율 게이지 (시각화) |
| C4-3 | `src/modules/dashboard/internal/components/CheckList.tsx` | 체크리스트 |
| C4-4 | `src/modules/dashboard/internal/components/CheckItem.tsx` | 체크 항목 (PASS/FAIL/WARN 아이콘) |
| C4-5 | `src/modules/dashboard/internal/components/ResultSummaryCard.tsx` | 결과 요약 카드 |
| C4-6 | `src/modules/dashboard/internal/components/DashboardClient.tsx` (업데이트) | 전체 스텝 플로우 통합 |
| C4-7 | `src/modules/dashboard/index.ts` (업데이트) | 결과 컴포넌트 re-export |
| C4-8 | `src/app/page.tsx` (업데이트) | 랜딩 페이지 UI 폴리싱 |
| C4-9 | 반응형 스타일링 | 모바일/태블릿/데스크톱 대응 |
| C4-10 | 에러 처리 통합 | 모든 API 실패 시 사용자 친화적 에러 표시 |

---

## 14. 환경 변수

### `.env.example`

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

| 변수명 | 설명 | 필수 | 기본값 |
|--------|------|------|--------|
| `GITHUB_CLIENT_ID` | GitHub OAuth App Client ID | 필수 | - |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth App Client Secret | 필수 | - |
| `NEXTAUTH_URL` | NextAuth 콜백 URL | 필수 | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | JWT 서명 시크릿 (32자 이상) | 필수 | - |
| `NEXT_PUBLIC_APP_URL` | 클라이언트 앱 URL | 권장 | `http://localhost:3000` |

---

## 15. 검증 매트릭스

| PRD 기능 | TECH_SPEC 구현 | 핵심 파일 | 테스트 기준 |
|----------|---------------|----------|-----------|
| US-1: GitHub 로그인 | auth 모듈 + NextAuth 설정 | `auth/index.ts`, `auth-options.ts`, `middleware.ts` | OAuth 리다이렉트 동작, 세션 생성, 로그아웃, 미인증 리다이렉트 |
| US-2: Repository 선택 | github 모듈 + RepoSelector | `github/index.ts`, `repos.ts`, `RepoSelector.tsx`, `useRepos.ts` | repo 목록 표시, 검색 필터링, 선택 시 정보 표시 |
| US-3: SDD 파일 업로드 | FileUploader + useFileUpload | `FileUploader.tsx`, `FilePreview.tsx`, `useFileUpload.ts` | 드래그앤드롭, 클릭 업로드, 형식 검증, 미리보기, 교체/삭제 |
| US-4: SDD 준수 여부 검증 | verification 모듈 + verify API | `engine.ts`, `spec-parser.ts`, `tree.ts`, `route.ts` | 파일 트리 조회, 규칙 매칭, PASS/FAIL 판정, 준수율 계산 |
| US-5: 검증 결과 대시보드 | dashboard 결과 컴포넌트 | `ComplianceGauge.tsx`, `CheckList.tsx`, `ResultSummaryCard.tsx` | 준수율 게이지, 체크리스트, FAIL 가이드 메시지, 요약 카드 |

### 비기능 요구사항 매핑

| NFR | 구현 방법 |
|-----|----------|
| CSRF 보호 | NextAuth 내장 CSRF 토큰 |
| 세션 관리 | JWT 기반 세션 (NextAuth) |
| 반응형 | Tailwind CSS responsive utilities (sm/md/lg/xl) |
| 3초 이내 검증 | GitHub API recursive tree 단일 호출, 서버 사이드 검증 |
| 에러 처리 | ApiErrorResponse 표준화, ErrorMessage 컴포넌트, try-catch 래핑 |

---

## 16. 추가 의존성

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "next-auth": "^5.0.0-beta",
    "@octokit/rest": "^21.0.0",
    "js-yaml": "^4.1.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@types/js-yaml": "^4.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```
