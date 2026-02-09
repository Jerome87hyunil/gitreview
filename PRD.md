# PRD: SDD Review Dashboard (GitReview)

## 1. 개요

### 1.1 프로젝트 목적
GitHub 저장소의 SDD(Spec-Driven Development) 준수 여부를 검증하는 웹 대시보드.
사용자가 GitHub로 로그인하면 자신의 repo를 선택하고, SDD 스펙 파일을 업로드하면
해당 repo가 SDD 구조를 준수하는지 자동 검증하여 결과를 시각화한다.

### 1.2 핵심 가치
- GitHub OAuth로 간편 로그인
- repo 구조를 SDD 스펙과 비교하여 준수 여부 자동 검증
- 직관적인 대시보드 UI로 검증 결과 확인

### 1.3 기술 스택
- **Frontend/Backend**: Next.js 15 (App Router) + TypeScript
- **인증**: NextAuth.js + GitHub OAuth
- **GitHub API**: Octokit (repo 조회, 파일 트리 조회)
- **스타일링**: Tailwind CSS
- **상태관리**: React Server Components + Client State (useState/useContext)

---

## 2. 사용자 스토리

### US-1: GitHub 로그인
> 사용자는 GitHub 계정으로 로그인하여 자신의 저장소에 접근할 수 있다.

**수용 기준**:
- [ ] GitHub OAuth 로그인 버튼 클릭 시 GitHub 인증 페이지로 리다이렉트
- [ ] 로그인 성공 후 대시보드 페이지로 리다이렉트
- [ ] 로그아웃 기능 제공
- [ ] 미인증 사용자는 대시보드 접근 불가 (로그인 페이지로 리다이렉트)

### US-2: Repository 선택
> 로그인한 사용자는 자신의 GitHub repo 목록에서 검증 대상을 선택할 수 있다.

**수용 기준**:
- [ ] 사용자의 public/private repo 목록 표시
- [ ] repo 검색 기능 (이름으로 필터링)
- [ ] repo 선택 시 해당 repo 정보 표시 (이름, 설명, 언어, 최근 업데이트)

### US-3: SDD 파일 업로드
> 사용자는 검증에 사용할 SDD 스펙 파일을 업로드할 수 있다.

**수용 기준**:
- [ ] 파일 업로드 영역 (드래그 앤 드롭 + 클릭)
- [ ] 지원 형식: `.md`, `.json`, `.yaml`, `.yml`
- [ ] 업로드된 파일 미리보기 (파일명, 크기, 형식)
- [ ] 파일 교체/삭제 가능

### US-4: SDD 준수 여부 검증
> 선택된 repo의 구조가 업로드된 SDD 스펙을 준수하는지 검증한다.

**수용 기준**:
- [ ] 검증 실행 버튼 클릭 시 GitHub API로 repo 파일 트리 조회
- [ ] SDD 스펙에 정의된 필수 파일/디렉토리 존재 여부 확인
- [ ] 검증 항목별 PASS/FAIL 결과 표시
- [ ] 전체 준수율 (%) 계산 및 표시

### US-5: 검증 결과 대시보드
> 검증 결과를 직관적인 대시보드 UI로 확인할 수 있다.

**수용 기준**:
- [ ] 전체 준수율 게이지/점수 표시
- [ ] 검증 항목별 체크리스트 (PASS/FAIL 아이콘)
- [ ] FAIL 항목에 대한 가이드 메시지 (무엇이 필요한지)
- [ ] 검증 결과 요약 카드

---

## 3. SDD 구조 검증 규칙

### 3.1 기본 SDD 구조 검증 항목

SDD 스펙 파일(업로드)에 정의된 구조를 기반으로 검증하되, 기본 검증 항목은 다음과 같다:

| 검증 항목 | 설명 | 필수 여부 |
|-----------|------|-----------|
| `PRD.md` 존재 | 제품 요구사항 문서 | 필수 |
| `TECH_SPEC.md` 존재 | 기술 명세서 | 필수 |
| `src/` 디렉토리 존재 | 소스 코드 디렉토리 | 필수 |
| `claudedocs/` 디렉토리 존재 | 핸드오프 문서 디렉토리 | 권장 |
| `claudedocs/TASK.md` 존재 | 작업 추적 문서 | 권장 |
| 모듈 구조 (`index.ts` + `internal/`) | SDD 모듈 패턴 준수 | 권장 |

### 3.2 커스텀 검증 (SDD 파일 기반)

사용자가 업로드한 SDD 스펙 파일에서 추가 검증 규칙을 파싱:
- **파일 존재 검증**: 특정 파일 경로의 존재 여부
- **디렉토리 존재 검증**: 특정 디렉토리의 존재 여부
- **패턴 검증**: glob 패턴으로 파일 존재 여부 (예: `src/**/index.ts`)

---

## 4. 페이지 구조

```
/ (Landing)          → 로그인 유도
/login               → GitHub OAuth 로그인
/dashboard           → 메인 대시보드 (인증 필요)
  ├── repo 선택 영역
  ├── SDD 파일 업로드 영역
  └── 검증 결과 영역
/api/auth/[...nextauth]  → NextAuth 인증 API
/api/repos               → GitHub repo 목록 API
/api/verify              → SDD 검증 API
```

---

## 5. 비기능 요구사항

| 항목 | 요구사항 |
|------|---------|
| 인증 | GitHub OAuth 2.0 (NextAuth.js) |
| 보안 | CSRF 보호, 세션 관리, API 인증 |
| 반응형 | 모바일/태블릿/데스크톱 지원 |
| 성능 | 검증 결과 3초 이내 반환 |
| 에러 처리 | GitHub API 실패 시 사용자 친화적 에러 메시지 |

---

## 6. MVP 범위 (Phase 정의)

### Phase 1: 인증 및 기본 구조
- Next.js 프로젝트 셋업
- GitHub OAuth 로그인/로그아웃
- 인증 미들웨어 (보호 라우트)
- 기본 레이아웃 및 랜딩 페이지

### Phase 2: GitHub 연동 및 Repo 선택
- GitHub API 연동 (Octokit)
- repo 목록 조회 및 표시
- repo 검색/필터링
- repo 선택 UI

### Phase 3: SDD 파일 업로드 및 검증
- 파일 업로드 컴포넌트
- SDD 스펙 파싱 로직
- GitHub repo 파일 트리 조회
- SDD 구조 검증 엔진

### Phase 4: 대시보드 UI 및 결과 시각화
- 검증 결과 대시보드
- 준수율 시각화 (게이지, 체크리스트)
- FAIL 항목 가이드 메시지
- 전체 UI 폴리싱

---

## 7. 제외 사항 (MVP 이후)
- 검증 히스토리 저장
- 팀 대시보드
- 자동 PR 코멘트
- CI/CD 연동
- 코드 내용 검증 (구조만 검증)
