# TASK - SDD Review Dashboard (GitReview)

## Phase 1: 인증 및 기본 구조
- [x] C1-1: package.json 설정
- [x] C1-2: src/app/layout.tsx
- [x] C1-3: src/app/globals.css
- [x] C1-4: src/app/page.tsx (랜딩 페이지)
- [x] C1-5: src/app/login/page.tsx
- [x] C1-6: src/modules/auth/index.ts
- [x] C1-7: src/modules/auth/internal/auth-options.ts
- [x] C1-8: src/modules/auth/internal/session-helpers.ts
- [x] C1-9: src/modules/auth/internal/middleware.ts
- [x] C1-10: src/app/api/auth/[...nextauth]/route.ts
- [x] C1-11: src/middleware.ts
- [x] C1-12: src/shared/constants/routes.ts
- [x] C1-13: src/shared/constants/messages.ts
- [x] C1-14: src/shared/types/auth.ts
- [x] C1-15: src/shared/ui/Button.tsx
- [x] C1-16: src/shared/ui/Spinner.tsx
- [x] C1-17: .env.example
- [x] C1-18: next.config.ts
- [x] C1-19: tailwind.config.ts (Tailwind v4 - globals.css)

## Phase 2: GitHub 연동 및 Repo 선택
- [x] C2-1: src/modules/github/index.ts
- [x] C2-2: src/modules/github/internal/octokit-client.ts
- [x] C2-3: src/modules/github/internal/repos.ts
- [x] C2-4: src/app/api/repos/route.ts
- [x] C2-5: src/shared/types/github.ts
- [x] C2-6: src/modules/dashboard/internal/hooks/useRepos.ts
- [x] C2-7: src/modules/dashboard/internal/components/RepoSelector.tsx
- [x] C2-8: src/modules/dashboard/internal/components/RepoSearchInput.tsx
- [x] C2-9: src/modules/dashboard/internal/components/RepoList.tsx
- [x] C2-10: src/modules/dashboard/internal/components/RepoCard.tsx
- [x] C2-11: src/app/dashboard/page.tsx
- [x] C2-12: src/modules/dashboard/internal/components/DashboardClient.tsx
- [x] C2-13: src/modules/dashboard/index.ts
- [x] C2-14: src/shared/ui/Card.tsx
- [x] C2-15: src/shared/ui/Input.tsx
- [x] C2-16: src/shared/ui/Badge.tsx
- [x] C2-17: src/shared/ui/ErrorMessage.tsx

## Phase 3: SDD 파일 업로드 및 검증
- [x] C3-1: src/modules/verification/index.ts
- [x] C3-2: src/modules/verification/internal/spec-parser.ts
- [x] C3-3: src/modules/verification/internal/rules.ts
- [x] C3-4: src/modules/verification/internal/engine.ts
- [x] C3-5: src/modules/verification/internal/glob-matcher.ts
- [x] C3-6: src/modules/github/internal/tree.ts
- [x] C3-7: src/app/api/verify/route.ts
- [x] C3-8: src/shared/types/verification.ts
- [x] C3-9: src/shared/types/api.ts
- [x] C3-10: src/shared/constants/sdd-defaults.ts
- [x] C3-11: src/shared/constants/upload.ts
- [x] C3-12: src/modules/dashboard/internal/components/FileUploader.tsx
- [x] C3-13: src/modules/dashboard/internal/components/FilePreview.tsx
- [x] C3-14: src/modules/dashboard/internal/components/VerifyButton.tsx
- [x] C3-15: src/modules/dashboard/internal/hooks/useFileUpload.ts
- [x] C3-16: src/modules/dashboard/internal/hooks/useVerification.ts
- [x] C3-17: js-yaml 의존성

## Phase 4: 대시보드 UI 및 결과 시각화
- [x] C4-1: src/modules/dashboard/internal/components/VerificationResultView.tsx
- [x] C4-2: src/modules/dashboard/internal/components/ComplianceGauge.tsx
- [x] C4-3: src/modules/dashboard/internal/components/CheckList.tsx
- [x] C4-4: src/modules/dashboard/internal/components/CheckItem.tsx
- [x] C4-5: src/modules/dashboard/internal/components/ResultSummaryCard.tsx
- [x] C4-6: DashboardClient.tsx 통합 업데이트
- [x] C4-7: dashboard/index.ts 업데이트
- [x] C4-8: 랜딩 페이지 UI 폴리싱
- [x] C4-9: 반응형 스타일링
- [x] C4-10: 에러 처리 통합
