---
name: sdd-init
description: "SDD 프로젝트 초기화 및 폴더 구조 생성. 프로젝트 시작, 초기 세팅, sdd init 요청 시 사용."
category: sdd
complexity: basic
allowed-tools: [Bash, Write]
---

# /sdd:init - SDD 프로젝트 초기화

## 동작
SDD 워크플로우에 필요한 기본 폴더 구조와 파일을 생성합니다.

## 실행 순서

### Step 1: 폴더 구조 생성
```
mkdir -p docs
mkdir -p src
```

### Step 2: 빈 문서 파일 생성
- `docs/PRD.md` - 빈 PRD 템플릿 (헤더만)
- `docs/TECH_SPEC.md` - 빈 TECH_SPEC 템플릿 (헤더만)

### Step 3: 결과 확인

## 생성할 구조

```
[프로젝트명]/
├── docs/
│   ├── PRD.md            # → /sdd:plan에서 작성
│   └── TECH_SPEC.md      # → /sdd:design에서 작성
└── src/                  # → /sdd:build에서 코드 생성
```

## PRD.md 초기 내용

```markdown
# PRD: [프로젝트명]

> 이 문서는 /sdd:plan 명령으로 작성됩니다.
> 아직 작성되지 않았습니다.
```

## TECH_SPEC.md 초기 내용

```markdown
# TECH_SPEC: [프로젝트명]

> 이 문서는 /sdd:design 명령으로 작성됩니다.
> PRD.md가 먼저 작성되어야 합니다.
```

## 완료 메시지

```
✅ SDD 프로젝트 초기화 완료

[프로젝트명]/
├── docs/
│   ├── PRD.md          (빈 템플릿)
│   └── TECH_SPEC.md    (빈 템플릿)
└── src/

다음 단계: /sdd:plan [아이디어] 로 PRD를 작성하세요.
```
