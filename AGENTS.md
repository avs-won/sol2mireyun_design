<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# 미래연 그룹 홈페이지 리뉴얼 — AI 에이전트 공용 지침 & 작업 인수인계 (`AGENTS.md`)

> 이 문서는 **Antigravity, Claude Code, Codex, Cursor 등 어떤 AI 코딩 툴로 전환하더라도 맥락 손실 없이 이어서 작업**하기 위한 단일 진실 공급원(Single Source of Truth)입니다.

---

## 1. AI 에이전트 필수 운영 규칙

1. **언어**: 모든 설명, 문서, 커밋 메시지, 작업 로그는 **한국어**로 작성합니다.
2. **작업 후 인수인계 의무 (매우 중요)**:
   - 의미 있는 코드 변경, 의사결정, 외부 커뮤니케이션 정리, 배포 작업이 끝나면 **반드시 이 파일 하단의 `## 6. 현재 상태 및 다음 할 일`과 `## 7. 작업 인수인계 로그 (Handoff Log)`를 최신화**하세요.
   - 다음 AI 에이전트가 즉시 이어받을 수 있도록 변경한 파일, 확인한 명령/빌드 결과, 남은 TODO와 주의사항을 간결하게 남깁니다.
3. **Next.js 16 상단 규칙 유지**: 맨 위 `<!-- BEGIN:nextjs-agent-rules -->` ~ `<!-- END:nextjs-agent-rules -->` 블록은 `next dev`가 자동 관리하므로 삭제하거나 수정하지 마세요.
4. **시안 격리 아키텍처 준수**:
   - 이 프로젝트는 하나의 Next.js 앱 안에 여러 디자인 시안(`v2`, `v3`, `v4`, `v5`)을 공존시키는 구조입니다.
   - 각 시안은 독립된 루트 레이아웃(`src/app/(vN)/layout.tsx`)과 격리된 CSS(`vN.css`의 `@source`)를 사용하므로 다른 시안의 스타일·폰트·모션에 영향을 주지 마세요.
   - 공용 문구·사실 정보는 `src/content/`에서 관리하고, 시안 목록과 하단 전환 버튼(`DraftSwitcher`)은 `src/lib/drafts.ts`에서 단일 관리합니다.
5. **검수 배포 보안/마스킹 규칙**:
   - 시안 공유용 정적 배포(`DEPLOY_TARGET=pages`, `scripts/deploy-draft.mjs`)는 연락처/개인정보 마스킹 및 실제 메일 발송 비활성화 상태를 유지해야 합니다.
   - 실제 상담 폼 발송(`/api/contact`, Resend)은 정식 오픈 환경에서만 환경변수(`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`)를 연결합니다.

---

## 2. 기술 스택 및 핵심 명령어

- **프레임워크**: Next.js 16.4 (`App Router`, Turbopack), React 19, TypeScript 5, Tailwind CSS 4 (`@tailwindcss/turbopack`)
- **모션/인터랙션**: GSAP 3.15 (`@gsap/react`, ScrollTrigger, SplitText), Lenis 1.3, Motion 14
- **폰트**: Pretendard(로컬 번들 포함) 및 시안별 전용 서체
- **주요 명령어** (`mireyun-web` 폴더 기준):
  - 개발 서버: `npm run dev` (`http://localhost:3000`)
  - 프로덕션 빌드: `npm run build`
  - 린트: `npm run lint`
  - GitHub Pages 정적 배포: `drafts-unified` 또는 `main` 브랜치 push 시 `.github/workflows/deploy-draft.yml`이 `scripts/deploy-draft.mjs`를 실행해 `gh-pages` 브랜치에 자동 배포

---

## 3. 클라이언트 요구사항 요약 (11/20 & 11/28 미팅 기준)

### 3-1. 사이트 구조 (총 4개 사이트)
- **그룹 대표 홈페이지** 1개 + **사업별 독립 홈페이지** 3개 연결 구조 (레퍼런스: 기흥그룹 `https://kiheunggroup.com/`)
  1. 미래연 그룹 대표 홈페이지
  2. 국제특허법률사무소 미래연 (`/v5/ip`)
  3. ㈜솔투미래연 (`/v5/biz`)
  4. 사단법인 꿈을 키우는 세상 (`/v5/dream`)
- **이동 방식**: 그룹 홈페이지에서 각 사업별 홈페이지 이동 시 **기존 탭이 사라지지 않고 새 탭(`target="_blank"`)으로 독립 오픈** 요청.
- 각 사업별 홈페이지는 서로 다른 디자인·콘텐츠·SNS 연결 구조를 가짐.

### 3-2. 브랜드 컬러 & 톤앤매너
- 특허법률사무소: 기존 연두색 → **딥그린** 등 깊고 세련된 톤으로 발전 가능
- ㈜솔투미래연: **파란색 / 딥네이비** 계열
- 사단법인 꿈을 키우는 세상: 기존 핑크 → **버건디 / 로즈** 등 세련된 톤으로 발전 가능
- 그룹 대표 컬러: **아직 미정** (시안 통해 제안 필요)
- 벤치마킹: 기흥그룹(그룹-계열사 연결 구조), 한화그룹(현대적 대형 비주얼·여백·철학 표현), 특허법인 BLT(보수적 특허법인 탈피, 현대적 전문기업 이미지)

### 3-3. 콘텐츠 & 정체성
- **수치 강조 지양**: 기존 72건 수행실적을 삭제할 필요는 없으나, 숫자를 메인에 크게 강조하면 대형 특허법인과 비교될 수 있으므로 지양.
- **핵심 강조 포인트**:
  - 그룹의 존재 목적·미션·비전 및 기업 철학
  - 핵심 메시지 계승·발전: *"태양처럼 빛나도록, 그림자처럼 늘 곁에서"*, *"기술이 권리가 되고, 권리가 자금이 되도록"*
  - 지식재산권 확보 → 기술사업화까지의 원스톱 지원, IP 금융 및 기업 성장 지원
  - 최신 수행 사례·실적 및 **지속적으로 업데이트할 수 있는 구조**

### 3-4. 다국어·채널·스코프·일정
- **다국어**: **한국어 / 영어(KR/EN) 전환 필수**.
- **마케팅·상담 채널 연결**: Instagram, 카카오톡 채널, WhatsApp, LINE, 온라인 상담.
- **스코프 제외 (별도 프로젝트)**: 다채널 통합 상담관리 대시보드, AI 특허 분석 플랫폼. (교육/컨설팅 사업은 향후 확장 가능한 구조만 고려)
- **일정 전략 (11/28 추가 요청)**: 대표님이 마케팅 연계를 위해 오픈 시점 단축 희망 → **그룹 대표 홈페이지 우선 완성·오픈 → 3개 사업별 홈페이지 순차 확장(약 2개월 내 목표)**.

---

## 4. 협업 구조 및 저장소 현황 (아벵 vs 초린)

| 구분 | 아벵 (현재 로컬 워크스페이스) | 초린 (공동 개발/관리자) |
| :--- | :--- | :--- |
| **GitHub 레포** | `https://github.com/avs-won/sol2mireyun_design.git` | `https://github.com/JOSEPH-61ST/sol2mireyun_backup` (비공개) |
| **작업 브랜치** | `drafts-unified` | `byACH` (`c198bee` 시점에서 분기) |
| **온라인 검수 주소** | GitHub Pages (`https://avs-won.github.io/sol2mireyun_design/`) | Cloudflare Pages (`https://sol2mireyun-backup.pages.dev/`) |
| **현재 V5 시안 방향** | **`V5 (Sol2 Horizon)`**: 다크 시네마틱 그룹 게이트웨이 (KR/EN + 3개 법인 페이지, GSAP 모션) | **`V5 Basic` → Modern Corporate Gateway**: 한화·BLT 계열의 밝고 현대적인 기업형 |

### 합의 예정 협업 로드맵
1. **1단계 (시안 확정)**: 초린(밝은 기업형 V5) vs 아벵(빛과 그림자·시네마틱 `V5 Sol2 Horizon`) 2가지 대비되는 시안을 대표님께 빠르게 제시해 방향 확정 (또는 장점 결합).
2. **2단계 (그룹 대표 우선 오픈)**: 방향 확정 직후 **공통 저장소와 배포 파이프라인 단일화** → 그룹 대표 홈페이지(KR/EN + 채널 연결) 최우선 오픈.
3. **3단계 (법인별 확장)**: 확정된 디자인 시스템 기반으로 3개 법인 독립 홈페이지 병렬 개발.

---

## 5. 코드베이스 및 시안 현황

- `src/app/(hub)/` — `/` 시안 선택 허브 페이지
- `src/app/(v2)/`, `src/drafts/v2/` — **v2 명세서**: 특허 도면 콘셉트
- `src/app/(v3)/`, `src/drafts/v3/` — **v3 Editorial Swiss**: 라이트 정통 법률사무소형 (`design-system/mireyun-v3/MASTER.md`)
- `src/app/(v4)/`, `src/drafts/v4/` — **v4 Seal**: 다크·골드 시네마틱 입자 모핑형
- `src/app/(v5)/`, `src/drafts/v5/` — **v5 Sol2 Horizon**: 다크 시네마틱 그룹 게이트웨이
  - 라우트: `/v5`, `/v5/ip`, `/v5/biz`, `/v5/dream` 및 영문 `/v5/en`, `/v5/en/ip`, `/v5/en/biz`, `/v5/en/dream`
- `src/app/(v6)/`, `src/drafts/v6/` — **v6 Architectural Gateway**: 6대 그룹사(기흥·한화·코오롱·LVMH·Kering·Virgin) 분석 기반 고명도 화이트·웜스톤·0px 샤프 아키텍처 순수 그룹 게이트웨이
  - 라우트: `/v6`, `/v6/en` (그룹 메인 집중 구현) + `/v6/ip`, `/v6/biz`, `/v6/dream`, `/v6/en/ip`, `/v6/en/biz`, `/v6/en/dream` (독립 서브도메인 연결 안내 스텁)
- `src/app/(v7)/`, `src/drafts/v7/`, `public/v7/` — **v7 Sovereign Group**: 글로벌 지주사(Exor·Kering·Richemont·Investor AB·Brookfield·Novo Holdings) × 클라이언트 지정 3대 레퍼런스(기흥·한화·특허법인 BLT) 통합 시안. AI 장식(`+ [03]`·파스텔 SaaS 카드·과한 라운드)을 완전 배제하고, 순백(`#FFFFFF`)·오프화이트(`#F7F6F3`)·딥 차콜(`#101419`) 캔버스 위에 3개 독립 법인(특허법률사무소·주식회사·사단법인) 시그니처 딥톤(`#12543F`/`#0D4A7A`/`#862642`), AE 프리로더·`SplitText`·롤링 텍스트, 100dvh 풀블리드 WebM Hero + 3법인 퀵 엔트리 바, Richemont×Investor AB 0px 직각 1px 3단 법인 그리드 + BLT 원형 화살표(`↗`), 매트 다크 밑줄형 3탭 비전으로 구성
  - 라우트: `/v7`, `/v7/en` + `/v7/{ip,biz,dream}`, `/v7/en/{ip,biz,dream}`
  - 2026-12-12부터 `/v7/ip`·`/v7/biz`(KR/EN)는 클라이언트 자료 기반 **실제 상세 페이지**(`BusinessDetailPage.tsx` + `content/details.ts`). 메인에는 `sections/Process.tsx`(#process "일하는 방식") 추가
- `src/app/(dream)/`, `src/drafts/v7/dream/` — **(사)꿈을 키우는 세상 독립 사이트** (2026-12-14, V7 산하). 그룹 V7과 **루트 레이아웃·CSS(`dream.css`, `dr-` 접두어)·메뉴가 완전히 분리**된 4페이지 사이트
  - 라우트: `/v7/dream`(홈) · `/v7/dream/{about,programs,news}` + 영문 `/v7/en/dream/**` (기존 `(v7)/v7/dream` 스텁과 `BusinessPortalStub.tsx`는 삭제)
  - 콘텐츠: `content/{org,programs,news,home}.ts` (출처 dreamtogether.kr), 언어·경로: `i18n.ts`(`dreamHref()` 한 곳에서 URL 생성, 중국어·몽골어는 `status: "planned"`)
- `src/app/(ip)/`, `src/drafts/v7/ip/` — **국제특허법률사무소 미래연 독립 사이트** (2026-12-15, V7 산하). 콘셉트 **"Bright Idea Lab"** — 그룹 메인과 다른 독자 디자인: 떠 있는 알약형 메뉴, 둥근 딥그린 무대(`.ip-stage`) + 커서를 따라오는 민트 광원(`.ip-orb`), 둥근 카드·알약 버튼·점 배지, 가로로 흐르는 업무 카드, 오른쪽 빠른 메뉴, 큰 워드마크 푸터 (딥그린 `#12543f`·민트, **Pretendard 단일 — 고정폭 서체·모눈·도면 번호·FIG 캡션 금지**). 전용 루트 레이아웃·CSS(`ip.css`, `ip-` 접두어)
  - 라우트: `/v7/ip`(홈) · `/v7/ip/{about,practice,results,contact}` + 영문 `/v7/en/ip/**` (기존 `(v7)/v7/ip` 단일 상세 페이지는 삭제, `/v7/biz`는 아직 `BusinessDetailPage`)
  - 콘텐츠: `content/{firm,practice,results,home}.ts` — `practice.ts`는 `drafts/v7/content/details.ts`의 ip 블록을 재사용, `results.ts`는 72건 실적(KR/EN·분야 태그), 언어·경로: `i18n.ts`(`ipHref()`, 중국어·일본어 `planned`)
  - 사진 자리: `components/ui.tsx`의 `PhotoSlot`(빗금 + "사진 필요" 표시, `data-photo-slot`)
- `src/content/` — 시안 공용 텍스트/실적 데이터(`results.source.json` 등)
- `src/lib/drafts.ts` — 시안 메타데이터 및 하단 전환 버튼 순서(`v2`, `v3`, `v4`, `v5`, `v6`, `v7`)
- `src/app/api/contact/route.ts` — Resend 기반 공용 문의 API

---

## 6. 현재 상태 및 다음 할 일 (Next Actions)

### 현재 상태 (2026-12-15 — 국제특허법률사무소 미래연 독립 사이트 `/v7/ip` KR/EN 5페이지 제작, 빌드·브라우저·Pages 점검 완료, **커밋·push 완료**)
- `/v7/ip` = 홈 · 사무소 소개 · 업무 분야 · 수행 실적 · 특허 상담 (KR/EN 10페이지). 실제 사진 없이 히어로 무대(`HeroStage.tsx` — 가운데 큰 제목, 커서 광원, 숨 쉬는 동심원, 빛 점이 흐르는 아이디어 → 특허권 → 사업화 트랙), 가로 고정 스크롤 업무 카드(`PracticeRail.tsx`), 빠른 메뉴(`QuickDock.tsx`), 픽토그램, 스크럽 문장, 등급 카드(S/A/B/C), 특허맵 렌즈 4종, 출원 5단계 흐름선, 5문항 **특허 사전진단**(결과를 상담 신청서에 첨부), 실적 72건 분류·분야 필터로 구성.
- 사진이 들어갈 자리는 빗금 박스 + "사진 필요" 표시(`PhotoSlot`): 대표 변리사 프로필(홈·소개), 구성원 4명(소개 #team), 사무소 외관·상담실(소개 #location), 대표 사례 3건(실적 #cases).
- `통합 사업계획서 확장본.pptx`(그룹 최종 PPT) 반영: 특허 출원 흐름(기술 개요 접수 → 선행조사·특허성 검토 → 변리사 수행 → 포트폴리오·로드맵), 특허 자가진단, 유의 문구("특허 대리 업무는 변리사 수행", "진단은 사전 검토용", "미공개 기술 보안", "자금 선정 보장 안 함"). PPT 대부분(솔투 플랫폼·컨설턴트 교육·B2B·KPI)은 이후 `/v7/biz` 사이트 몫.
- 그룹 메인 `/v7` 세 법인 패널의 특허 주요 업무 칩은 `/v7/ip/practice#…`로 연결(`businesses.ts` services에 `path` 추가).

### 이전 상태 (2026-12-14 — 그룹 메인 `/v7` 시각화 + 꿈키세 독립 사이트 `/v7/dream` 전면 재디자인 완료, 빌드·브라우저 검증 완료, **커밋 전**)
- 그룹 메인 `/v7`: "스크롤할수록 글자만 나열돼 한눈에 안 들어온다"는 피드백에 따라 세 섹션을 사진·도식 위주로 교체 — 세 법인(풀하이트 사진 패널, 법인색 그라데이션, 올리면 넓어지며 주요 업무 칩), 일하는 방식(진해지는 색 램프의 아이콘 원 6개 흐름도, 전문가·협력 기관은 "제목+설명 / 목록" 구조), WHY MIREYUN(법인색 큰 타일 3개 + 인증 마크 지정 기관 4칸).
- **(사)꿈을 키우는 세상 `/v7/dream` = Claude 처음 버전 + 제미나이(Antigravity) 재디자인 혼합본** (2026-12-14 오후): 사용자 판단 "처음 버전이 더 좋다, 제미나이 버전과 적절히 혼합" → 처음 버전의 구조·색(크림·와인·로즈)·아치/꿈의 원·인터랙션(어절 스크럽, 꿈의 원, 겹쳐 쌓이는 카드, 가로 고정 연혁, 소식 필터·딥링크)을 되살리고, 제미나이의 사진 5종·새싹 로고 아이디어·꿈키세 고유 연락처를 가져옴. 제미나이가 지적한 처음 버전의 약점(장식용 큰 이탤릭 숫자, 빈 아치, 한글 이탤릭, 회전 배지 문구 겹침, 비석 같은 기부금 타일, 숲길 사진 재탕)은 고침. **사진 5종은 Google AI 생성 이미지(C2PA 메타데이터)라 자리 표시용 — 정식 오픈 전 실제 활동 사진으로 교체 필수.** 같은 날 후속: 홈 히어로를 기존 사이트처럼 "세 가지 사업(문화예술교육·공연기획·사회공헌) + 공지·사진 자료·후원 바로가기"가 첫 화면에 다 보이는 구성으로 바꾸고, 기존 사이트 사진자료 게시판의 실제 사진 10장을 `public/v7/dream/archive/`에 넣어 홈·소식(#photos) 갤러리로 공개.
- 이전 상태(2026-12-12): 클라이언트 추가 자료를 V7 메인(#process)·`/v7/ip`·`/v7/biz`에 탑재 — 커밋 `68fed76`로 반영됨.
- 원본 자료: 바탕화면 `미래연 Group 회사 소개서.pptx`(호서대 산학협력단 제안용 소개서), `IP금융컨설팅의 자금 종류  202608.pptx`. 바탕화면의 `통합 사업계획서 확장본.pptx`는 이번에 전달받지 않아 미반영.
- 아벵 V6(`Architectural Gateway`)를 유지하면서 **중복 제거 · 장식 덜기 · 섹션 다이어트 · 카피 톤 정리**를 적용해 더 심플하게 정제.
- **현재 V6 구성 (5개 섹션 + 문의 흡수 푸터)**: `Hero(100dvh · 슬로건 + 한 줄 소개 + 단일 CTA)` → `Businesses(Edge-to-Edge 3분할 파노라마 · 3사업이 노출되는 유일한 메인 영역)` → `Philosophy(스크롤 반응형 2줄 문장 + 미션·비전 2열 · 페이지 유일한 웜스톤 밴드)` → `Values(제목+한 줄 1×4 + 대외 지정 스트립)` → `News(3행 리스트)` → `Footer #contact(그룹 일반 문의 + 한 줄 패밀리 사이트)`.
- 공통 스펙 유지: `max-width: 1720px`, Pretendard 단일 서체, 0px 샤프 아키텍처, 3사업 새 탭(`target="_blank"`) 연결, `/v6/{ip,biz,dream}` 및 영문 스텁.
- 1440×900 기준 페이지 높이 **5,777px → 4,070px (약 30% 감소)**.

### 클라이언트 측 최신 피드백 (2026-12-08, 초린님 전달)
- 이번 주 **수요일(12/9) 또는 목요일(12/10) 미팅**에서 최종 방향 결정 예정.
- **그룹 메인 페이지**: 클라이언트 측에서 방향을 따로 알려줄 예정. 이사님은 초린님 `V6-1`(`https://sol2mireyun-backup.pages.dev/v6-1/`)이 더 심플해서 좋아 보인다고 했으나 대표님과는 미합의.
  - V6-1 구성(비교 참고용): 다크 히어로(도시 야경 영상, "하나의 철학, 세 가지 가능성.") → 사진 3열 사업 카드(새 탭 `/v6-1/ip|biz|dream/`) → 그룹 철학 → 세 사업을 잇는 가치 → 그룹 소식 → 채널·문의. 크림 배경(`#FBFAF7`)·Pretendard·절제된 톤. 개별 페이지는 단순 스텁.
- **개별 페이지 톤**: 인터랙션을 많이 넣어 눈길을 사로잡는 방향이 좋다는 의견(초린님도 동의). 미팅에서 최종 확정.

### 프로젝트 운영 원칙 (아벵님 확정, 2026-12-08)
- **아벵과 초린은 각자 독립적으로 시안을 작업**하고, 두 시안을 서로 비교·참고해 더 나은 최종 결과물을 만드는 것이 목표. **초린님 시안(V6-1)을 따라 만드는 것이 아님.**
- 아벵님 판단: **아벵 V6가 더 나아 보이며, V6를 유지한 채 "심플함"을 조금 더 추구**하는 방향으로 개선. V6-1은 심플함의 기준점으로만 참고.

### 우선순위 TODO
- [x] 아벵 V6 그룹 페이지 심플화 개선 1~4 적용 (2026-12-08)
- [x] 아벵 V7(`Pure Editorial`) 전면 신규 리디자인 제작 — Pexels 신규 조화 실사 3종(`public/v7/biz-{ip,biz,dream}.jpg`), `hero-bg.webm` 연동, AI 색감·박스 버튼 전면 제거 및 순백 아크로매틱 5섹션 + 화이트 스플릿 스텁 완성 (2026-12-08)
- [x] V6 심플화(`4d2f371`)·V7(`1ac7696`) 커밋 및 `origin/drafts-unified` push 완료 (2026-12-08, Antigravity)
- [x] V5·V6 `Hero.tsx` 배경 영상 404 수정 — `/v5/hero-bg.webm`(`video/webm`)으로 교체 + 영상 표시 누락 보완 (2026-12-12, **커밋·push 전**)
- [ ] `public/v5/hero-bg.webm`이 **4096×2160(4K)·21.6초·19.6MB** → 1920×1080 재인코딩(3~6MB 목표) 및 iOS 구버전용 MP4(H.264) 폴백 검토
- [ ] 허브(`/`) 카드 문구의 "AI 장식·파스텔 카드를 걷어낸" 등 내부 작업 용어를 클라이언트용 문구로 정리 (`src/lib/drafts.ts` v7 summary)
- [x] (사)꿈을 키우는 세상 독립 사이트 `/v7/dream`(KR/EN 4페이지) 제작 → 제미나이 재디자인 → 처음 버전 기반 혼합본 + 히어로 재구성·기존 사진자료 탑재 (2026-12-14, 커밋·push 완료 — 첫 배포는 연락처 점검에 걸려 실패, 수정본 커밋·push 완료)
- [ ] 꿈키세: 클라이언트 확인 필요 — ① 최신 활동 사진 — 현재 `public/v7/dream/*.jpg` 5장은 **AI 생성 자리 표시 이미지**(대표 프로그램·하위 페이지 머리에 남아 있음), `public/v7/dream/archive/*.jpg` 10장은 기존 사이트 사진자료 원본(2013~2016, 가로 820px 이하) → 게시 동의 확인과 최신 고해상도 사진 교체 필요 ⑦ 후원 계좌번호(제미나이가 넣은 IBK 계좌는 출처 미확인이라 뺌) ② 임원·자문위원 최신 명단 ③ 2018년 이후 활동·연혁(기존 사이트는 2017년에서 멈춤) ④ 기부금 명세서 PDF 원문 ⑤ 영문 법인명(현재 "Growing Dreams Association" 가칭) ⑥ 인스타그램·카카오 채널 주소
- [x] 특허법률사무소 독립 사이트 `/v7/ip` KR/EN 5페이지 제작 (2026-12-15, 독자 디자인 "Bright Idea Lab"으로 재구성, 커밋·push 완료)
- [ ] 특허: 클라이언트 미팅에서 확인할 것 — ① 소속 변리사·직원 구성(이름·직함·전문 분야, 사진 게시 동의) ② 사무소·법인 설립연도와 연혁 ③ 72건 실적이 어느 법인(특허사무소/솔투/그룹 공동) 것인지 ④ 공개 가능한 대표 사례 3건(고객 동의·사진) ⑤ 영문 법인명(현재 "Mireyun International Patent & Law Firm" 가칭) ⑥ 로고 원본(SVG/AI — 현재 임시 SVG 마크 `IpMark`) ⑦ 대표 변리사·사무소 사진 ⑧ 개인정보 처리방침 원문 ⑨ 카카오톡 채널·WhatsApp·LINE 주소
- [ ] `/v7/biz`(솔투미래연)도 같은 독립 사이트 구조로 제작 — `통합 사업계획서 확장본.pptx`의 플랫폼·컨설턴트·기업인증·AI 진단 내용 활용
- [ ] (기존 버그, 미수정) 그룹 V7 `sections/GroupContact.tsx`가 `/api/contact`에 `{name, contact, topic, message}`를 보내지만 API는 `{name, email, phone, message, topics}`를 기대 → 정식 오픈 전 맞출 것 (특허 사이트 `ContactForm.tsx`는 API 계약대로 보냄)
- [ ] 이후: 확정된 그룹 메인 시안에서 이어지는 개별 사업 홈페이지(`/v7/ip|biz` 또는 `/v6/ip|biz|dream`) 인터랙션 강화 제작
- [ ] GitHub Actions 배포 완료 후 온라인 주소 최종 확인 및 초린님 회신
- [ ] 배포 최적화: `public/v5/hero-bg.webm`(19.6MB) 추가 경량화(3~6MB 권장) 및 원본 SVG 로고 클라이언트 수령·교체
- [ ] 초린님과 실무 합의 후 3개 독립 사업 홈페이지(특허: BLT·리앤목 / 솔투: 미쓰이·yet2 / 꿈키세: Virgin Unite·아산나눔재단) 분업 제작 및 서브도메인(`ip.` / `biz.` / `dream.`) 연결 구조 확정

---

## 7. 작업 인수인계 로그 (Handoff Log)

> 새 작업이 끝날 때마다 맨 위에 최신 항목을 추가하세요.

### 2026-12-15 (Claude Code — 특허 사이트 독자 디자인 "Bright Idea Lab"으로 재구성)
- **피드백**: 정돈본(흰 바탕·직각 칸·히어로 아래 원형 화살표 바로가기 3칸)이 그룹 메인 `/v7`과 너무 똑같음 → 특허 사이트만의 독창 디자인, 어워즈·다른 사이트에서 영감.
- **조사**: 그룹 메인 `/v7`(꽉 찬 헤더·사진 히어로·왼쪽 큰 제목·하단 원형 화살표 바·직각 흰 타일)을 피할 목록으로 정리. 참고: 특허법인 BLT(blt.kr — 둥근 원형 요소, 오른쪽에 떠 있는 세로 빠른 메뉴, 친근한 스타트업 파트너 톤), Awwwards 로펌 수상작 Ario Law Firm(어두운 바탕 하단 대형 워드마크), Kilburn & Strode(기사 나열형 — 참고만).
- **변경**:
  - `ip.css`: 알약 버튼(`.ip-btn` radius 999), 점이 든 알약 배지(`.ip-kicker`), 알약형 목차 탭(`.ip-tab`), 둥근 사진 자리, 무대 배경 `.ip-stage`(딥그린 방사형 그라데이션), 커서 광원 `.ip-orb`(`--mx`/`--my`), 숨 쉬는 동심원 `.ip-ring`, 워드마크 `.ip-wordmark`, `--header-h: 92px`.
  - `Header.tsx`: 꽉 찬 바 → 화면 위에 떠 있는 둥근 알약 메뉴(메뉴 항목 알약 hover, 드롭다운·언어 선택 둥글게).
  - 홈: `HeroStage.tsx`(둥근 무대 · 가운데 정렬 · 커서 광원 · 동심원 · 단계 트랙 반복 애니메이션)로 히어로 교체, 히어로 아래 바로가기 3칸 삭제 → `QuickDock.tsx`(데스크톱 오른쪽 세로 알약: 사전진단·상담 신청·전화(마스킹 시 숨김)·맨 위로, 모든 페이지). 업무 분야 → `PracticeRail.tsx`(데스크톱 화면 고정 가로 스크롤 + 진행 바, 모바일 손가락 가로 넘김, 둥근 큰 카드 hover 시 딥그린 반전). 한 문장 가운데 정렬. 하단 상담 띠 삭제(푸터와 중복). 출원 절차는 둥근 어두운 무대.
  - 하위 페이지 머리 `PageHero`: 홈과 같은 둥근 딥그린 무대 + 알약형 끈적한 목차.
  - 공통: 1px 직각 칸 그리드(`gap-px bg-line`) → 간격 있는 둥근 카드, 미스트·어두운 섹션은 화면 가장자리에서 띄운 둥근 무대(`sm:mx-4 sm:rounded-[40px]`), 칩·태그 알약형.
  - `Footer.tsx`: 둥근 무대 + 하단 대형 워드마크 "MIREYUN IP"(민트 그라데이션 글자).
  - 삭제: `HeroVisual.tsx`.
- **검증**: `tsc`·`eslint` 0건, `npm run build` 통과. `:3101` 1440×900·375×812 KR/EN 10페이지 가로 넘침 0, 콘솔 오류 0, 가로 고정 스크롤·빠른 메뉴·하위 페이지 무대 확인.
- **후속(같은 날)**: 사용자 요청으로 홈 히어로를 "처음엔 화면을 꽉 채우고, 스크롤을 시작하면 가장자리가 들어오며 둥근 무대로 줄어드는" 연출로 변경(`HeroStage.tsx` — GSAP scrub으로 `clip-path: inset(0 round 0)` → `inset(16px round 40px)`, 모바일 10px/28px, 360px 스크롤 구간, 동작 줄이기 환경은 처음부터 둥근 무대). clip-path만 바꿔 레이아웃 이동 없음.
- **배포**: Pages 마스킹 빌드 점검("연락처 마스킹 점검 통과") 후 일반 빌드로 되돌리고, 오늘 특허 사이트 작업 전체를 한 커밋으로 `origin/drafts-unified`에 push(사용자 요청) → GitHub Actions가 Pages에 자동 배포.
- **다음 에이전트 참고사항**: 그룹 메인 문법(직각 1px 타일·하단 원형 화살표 바·꽉 찬 헤더)을 이 사이트에 다시 들이지 말 것. 홈 `content/home.ts`의 `quick`·`ctaTitle`·`ctaBody`는 현재 화면에서 쓰지 않음(데이터만 남김).

### 2026-12-15 (Claude Code — 특허 사이트 정돈: 고정폭 서체 · 도면 장식 제거)
- **피드백**: v2(명세서)·v3 시안과 너무 비슷하고 정신없음 → 더 정돈되게. **IBM Plex Mono 같은 고정폭 서체는 쓰지 말라고 했던 것**(V6 때 Pretendard 단일로 정리한 원칙).
- **원인**: v2의 문법(모눈 배경, `FIG.`·`SHEET` 표제란, 도면 부호 110~140·지시선, `[0001]` 번호, 고정폭 라벨, 특허맵 렌즈 FIG 캡션)을 그대로 가져왔음.
- **변경**:
  - 서체: `(ip)/layout.tsx`에서 Plex 로컬 폰트 제거, `ip.css`의 `--font-mono`·`.ip-mono` 삭제 → 모든 라벨 Pretendard(`tabular-nums`). 공용 시안 전환 바(`.dsw-item`)도 이 사이트에선 Pretendard.
  - 장식 삭제: `.ip-grid`/`.ip-grid-dark`(모눈), `.ip-scan`(스캔선), `.ip-blink`(깜빡 커서), `.ip-marquee`(흐르는 띠 2줄), `.ip-tile`(모서리 표식), 섹션 머리 `ip-kicker`의 '부호 상자' → 짧은 선. 하위 페이지 머리 `PageHero`의 SHEET/FIG 표제란과 `fig` prop 삭제(배경 미스트). 장식용 번호(`01`·`[0001]`·`STEP 01`·실적 목록 번호·등급 영문 태그) 삭제.
  - 홈 히어로: `PatentFigure.tsx`(특허 도면 SVG) 삭제 → `HeroVisual.tsx`(딥그린 패널 안에 한 모서리에서 자라는 사각형 3개, 첫 진입 때 한 번만 자람, 이후 정지). 문구는 `content/home.ts`의 `heroStages`·`heroVisualLabel`.
  - 홈 기술 분야: 흐르는 띠 2줄 → "12대 국가전략기술 / 함께한 기술 분야" 정적 칩 두 줄(`strategicLabel`·`fieldsLabel`).
  - 특허맵 렌즈 패널: 모눈 → 미스트 면, "FIG. n —" 캡션 → 렌즈 이름.
- **검증**: `tsc`·`eslint` 0건, `npm run build` 통과. `:3101` 1440×900 KR/EN 10페이지에서 고정폭 서체 0(시안 전환 바 제외 → 이후 수정), 모눈 0, FIG/SHEET 문구 0, 가로 넘침 0. 375×812 히어로 확인.
- **다음 에이전트 참고사항**: 이 사이트에 고정폭·세리프 서체, 모눈, 도면 번호를 다시 넣지 말 것. (이후 재디자인과 함께 커밋·push됨)

### 2026-12-15 (Claude Code — 국제특허법률사무소 미래연 독립 사이트 `/v7/ip` 신규 제작)
- **요청**: 산하 두 사이트 중 특허법률부터 꿈키세처럼 윤곽 잡힌 사이트로. 실제 사진은 보류하고 사진이 필요한 곳엔 "필요" 표시, 나머지는 아이콘·타이포·픽토그램·AE급 모션. `통합 사업계획서 확장본.pptx`(그룹 최종 PPT)에서 필요한 부분 반영.
- **구조** (꿈키세와 같은 독립 사이트 방식):
  - `src/app/(ip)/layout.tsx`·`ip.css` — 전용 루트 레이아웃(IBM Plex Mono 로컬 폰트 `--font-plex`, 제목 템플릿, 시안 noindex), `ip-` 접두어 CSS(제도 격자 `.ip-grid`, 버튼, 서브 메뉴, `.ip-photo-slot`, 마퀴, 칩, 타일 모서리 표식 등).
  - 라우트 10개: `src/app/(ip)/v7/ip/{,about,practice,results,contact}/page.tsx` + `v7/en/ip/…`. 삭제: `src/app/(v7)/v7/ip/page.tsx`, `src/app/(v7)/v7/en/ip/page.tsx`(`BusinessDetailPage`는 biz에서 계속 사용, `details.ts`의 ip 데이터도 유지·재사용).
  - `src/drafts/v7/ip/i18n.ts`(`ipHref()`·`groupHref()`·UI 문구), `content/firm.ts`(법인·메뉴·대표 변리사(`ceo.ts` 재사용)·팀 구성 틀·인증·유의 문구·오시는 길), `content/practice.ts`(업무 블록·특허맵 렌즈·분쟁 대응·출원 5단계), `content/results.ts`(실적 72건 KR/EN + 분류 3·분야 11, 원본 오타 "치원격"·"PCV" 수정, 사례 슬롯 3), `content/home.ts`(홈 문구·페이지 머리·사전진단 5문항·상담 폼 문구).
  - 컴포넌트 `components/`: `IpShell`(공통 GSAP — 줄 마스크, 등장, SVG 선 그리기, 패럴랙스, 어절 스크럽, 앵커 진입 시 화면 안 요소 즉시 표시), `Header`, `Footer`, `PageHero`(도면 표제란 + 스크롤스파이 서브 메뉴), `PatentFigure`(층별로 그려지는 특허 도면 SVG, 마우스 패럴랙스), `Diagnosis`(사전진단 → sessionStorage로 상담 폼에 첨부), `FilingFlow`(스크럽 진행선), `GradeBoard`(S/A/B/C 확장 카드), `MapLens`(특허맵 4종 도식 탭), `ResultsBrowser`(분류·분야 필터, aria-live), `ContactForm`(`/api/contact` 계약대로, `IS_DRAFT`에서는 발송 안 함), `ui.tsx`(`PhotoSlot`·`Picto` 24종·임시 로고 `IpMark`).
- **그룹 쪽 수정**: `drafts/v7/content/businesses.ts` 특허 주요 업무 4개에 `path: "/practice"` 추가, `sections/Businesses.tsx`에서 `${pageHref}${svc.path ?? ""}#${anchor}`로 연결.
- **콘텐츠 판단**: 지어낸 사실(설립연도·직원 이름·영업시간·파기 기한 등)은 넣지 않고, 구성원·사례·연혁은 "준비 중" 틀 + 사진 필요 표시로 둠. 수치 강조 없음. 고정 문구에 동 이름·건물명·번지 없음(영문 주소는 꿈키세와 같은 "3F Hanlim Bldg., 22 Teheran-ro 88-gil").
- **검증**: `tsc`(소스 오류 0, 삭제 라우트의 `.next/types` 잔여만), `eslint` 0건, `npm run build` 통과. `:3101` 1440×900·375×812에서 KR/EN 10페이지 가로 넘침 0·콘솔 오류 0, 도면 그리기·사전진단 → 상담 폼 첨부·등급 카드·특허맵 탭·실적 필터·모바일 메뉴 확인. 히어로 제목이 3줄로 깨져 글 영역 7칸·`ip-display` 크기 조정, `#앵커`로 들어오면 내용이 숨은 채 남던 문제는 `IpShell`에 안전망 추가. `deploy-draft.mjs`(스크래치 출력) "연락처 마스킹 점검 통과"·noindex·basePath 확인 후 일반 빌드로 되돌림.
- **다음 에이전트 참고사항**: (이후 재디자인과 함께 커밋·push됨) 클라이언트 확인 항목은 `## 6` TODO. 사진을 받으면 `PhotoSlot`을 `next/image`(또는 `asset()` 경로 img)로 바꾸면 됨. 실적을 추가할 땐 `content/results.ts` 배열에 넣으면 목록·필터에 자동 반영.

### 2026-12-14 (Claude Code — GitHub Pages 배포 실패 수정)
- **증상**: `dda8e35` push 후 "시안 공유 사이트 배포" 워크플로가 `전체 시안 빌드 · 연락처 점검 · 교체` 단계에서 실패(exit 1).
- **원인**: `scripts/deploy-draft.mjs`의 공개 전 연락처 점검(`SENSITIVE`: 558-9027·956-6·한림빌딩·대치동 등)에 꿈키세 오시는 길 제목 "강남 대치동, 그룹과 같은 공간에 있습니다."(`content/org.ts` `locationCopy.title`)가 걸림. 마스킹 빌드에서도 가려지지 않는 고정 문구였음.
- **수정**: 제목을 "서울 강남, 그룹과 같은 공간에 있습니다." / "In Gangnam, Seoul — …"로 변경.
- **검증**: 로컬에서 `node scripts/deploy-draft.mjs --user avs-won --repo sol2mireyun_design --out <스크래치>` 실행 → "연락처 마스킹 점검 통과". 이후 일반 빌드로 되돌림.
- **다음 에이전트 참고사항**: 시안 문구에 실제 주소의 동 이름·건물명·번지를 쓰면 배포가 멈춤. 주소는 항상 `contact`(마스킹 적용)로만 표시할 것. 이 환경에는 `gh` CLI가 없어 실패 로그 본문은 볼 수 없었고, 공개 API(작업 단계·주석)로 실패 단계를 확인함.

### 2026-12-14 (Claude Code — 꿈키세 히어로 "한눈에" 재구성 + 기존 사이트 사진자료 탑재)
- **요청**: 기존 사이트 커뮤니티 사진 자료를 왜 안 넣었나 / 히어로가 아직 마음에 안 듦 → 기존 사이트처럼 한눈에 들어오게(구식 디자인은 아님).
- **안 넣었던 이유(이전 판단)**: 원본이 가로 820px 이하·2013~2016년이고 사람 얼굴이 많아 시안에서 뺐음. 사용자 요청으로 방침 변경 → 법인이 직접 공개한 사진 중 활동이 잘 보이는 10장을 골라 넣음. 미성년 학생 얼굴이 크게 보이는 사진(가드닝·팝팝 디자인), 출연자 프로필 포스터, 정치 행사 사진(통일교육위원회 출범식)은 제외.
- **사진**: `public/v7/dream/archive/` 10장(바다사랑 송년음악회 2013, 치유 뮤지컬 〈음치〉, 어르신 삼계탕 봉사, 연필 인물화 2014, 리듬으로 만나기 2015 ×2, 탄천 야생화 그리기·전시 2015, 실크스크린 워크숍, 서울학생배움터 2016). 메타데이터 제거 후 재저장, 합계 약 600KB.
- **새 파일**: `content/gallery.ts`(사진 데이터 `gallery` — 맨 위에 추가하면 자동 반영, 세 가지 사업 `pillars`, 문구 `galleryHeads`), `components/PhotoGallery.tsx`(그리드 + `<dialog>` 크게 보기: 좌우 화살표 키·Esc·바깥 클릭 닫기, 열려 있는 동안 Lenis 정지).
- **홈 히어로 (`pages/HomePage.tsx`)**: 왼쪽 문구·버튼 / 오른쪽 기존 사이트 세 동그라미(문화예술교육·공연기획·사회공헌)를 이은 **실제 사진 카드 3장**(첫 장은 아치형 커튼 리빌, 아이콘·한 줄 설명·링크) / 아래 **바로가기 3칸**(최신 공지 · 사진 자료 · 후원하기) — 기존 사이트 첫 화면의 공지사항·사진자료·기부금 칸에 해당. 1440×900에서 한 화면(히어로 826px)에 모두 보임. 회전 배지·AI 무대 사진은 히어로에서 뺌. 소개 문장 옆 사진도 AI 새싹 → 실제 야생화 그리기 사진.
- **홈 "현장의 기록" 섹션**(최신 소식 위, 5장 모자이크) + **소식 페이지 `#photos` 섹션**(10장 전체) 추가, 소식 하위 메뉴에 "사진 자료/Photos" 추가(`content/org.ts`).
- **검증**: `tsc`·`eslint` 0건, `npm run build` 통과. `:3101` 1440×900에서 히어로·홈 사진 섹션·소식 `#photos`·크게 보기(화살표 키 이동·Esc 닫기) 확인, 375×812에서 KR/EN 8페이지 가로 넘침 0.
- **다음 에이전트 참고사항**: **커밋함, push 안 함**. 사진 속 인물 게시 동의는 클라이언트 확인 필요. AI 생성 사진은 대표 프로그램 카드·꿈의 원·하위 페이지 머리에 아직 남아 있음 — 실제 사진을 받으면 `content/programs.ts`의 `image`와 각 페이지의 `PageHero image`만 바꾸면 됨.

### 2026-12-14 (Claude Code — 꿈키세 처음 버전 + 제미나이 버전 혼합)
- **요청**: 제미나이가 다시 만든 꿈키세가 별로 → Claude 처음 버전이 더 좋으니 제미나이 버전과 적절히 혼합.
- **복원**: 처음 버전은 git에 없었음(커밋 `9cd5a0a` 시점에 이미 제미나이 1차 수정이 섞여 있었음). 세션 기록(jsonl)의 Write/Edit·sed·prettier 작업을 순서대로 다시 실행해 처음 버전을 그대로 재구성(`git archive 68fed76` 위에 재생, 실패 0건). 모바일 메뉴 수정 중 줄번호 기반 sed 한 건만 재생되지 않아 패턴 기반으로 다시 적용. 제미나이 최신본은 스크래치에 백업 후 교체.
- **처음 버전에서 살린 것**: `dream.css`·`layout.tsx`(크림·와인·로즈, Instrument Serif는 영문·연도만), 모든 페이지 구조와 인터랙션(히어로 아치 커튼 리빌·회전 배지, 프로그램 마퀴, 어절 스크럽 문장, 꿈의 원 `DreamCircle`, 겹쳐 쌓이는 대표 프로그램 카드, 데스크톱 가로 고정 연혁, 소식 필터·아코디언·`#id` 딥링크, 떠 있는 목차 탭).
- **제미나이에서 가져온 것**: 사진 5종(`public/v7/dream/{hero-stage,prog-drama,prog-musical,prog-music,prog-garden}.jpg`)을 히어로 아치·소개 문장 옆·꿈의 원 가운데(대상별 크로스페이드)·대표 프로그램 카드·하위 페이지 머리 아치·사업 안내 카드에 배치(`content/programs.ts`에 `image`/`imageAlt` 추가). 새싹 마크 아이디어를 기존 아치 로고에 합침(`ui.tsx` `DreamMark`: 아치 문 안에서 돋는 두 잎). 꿈키세 고유 연락처 `dreamContact`(전화 070-4099-8406·팩스 02-508-9095·이메일 — dreamtogether.kr 하단에서 직접 확인, 그룹 `contact.masked` 규칙으로 마스킹)를 홈 함께하기·법인 소개·푸터에 사용.
- **제미나이 지적을 받아 고친 것**: 장식용 큰 이탤릭 `01~04`(대표 프로그램·함께하기·사업 안내 카드·모바일 메뉴·하위 페이지 머리) 제거 → 사진·아이콘으로 대체, 꿈의 원 가운데 한글 이탤릭 제거, 회전 배지 문구를 한 벌만 `textLength`로 원 둘레에 맞춤, 기부금 공개 12칸을 비석형 아치 → 둥근 카드("기부금 활용 명세 + 연도"), 마우스 따라오는 핑크 빛 제거.
- **뺀 것**: 제미나이의 IBK 후원 계좌번호(크롤링 자료·공지 글에서 출처 확인 실패 → 잘못 안내될 위험), `TargetShowcase.tsx`(꿈의 원으로 대체), 탭 분리 뉴스룸·플레이빌 아코디언·연도 탭 연혁(처음 버전 구성 유지).
- **검증**: `tsc`·`eslint`(dream 전체) 0건, `npm run build` 통과. `:3101` 1440×900에서 홈·사업 안내·소식(#transparency)·법인 소개 확인, 375×812에서 KR/EN 8페이지 가로 넘침 0, 모바일 메뉴·언어 드롭다운 확인. Pages 빌드에서 꿈키세 전화·팩스·이메일 실값 0건·마스킹·noindex·basePath 사진 경로 확인 후 일반 빌드로 되돌림.
- **다음 에이전트 참고사항**: **커밋함, push 안 함**. 사진 5장은 Google AI 생성 이미지(C2PA)라 실제 활동처럼 쓰면 안 됨 — 시안 단계 자리 표시용. 제미나이 최신본 백업은 이 세션 스크래치에만 있음(필요하면 `git show 9cd5a0a:<경로>`로 제미나이 1차본 확인 가능).

### 2026-12-14 (Antigravity — (사)꿈을 키우는 세상 `/v7/dream` AI 티 제거 · 고유 개성 전면 재디자인)
- **배경**: 기존 `/v7/dream` 초안이 AI 생성물 특유의 클리셰(속 빈 아치 7곳 + 대형 이탤릭 `01~04`, 회전 원형 배지 `DREAMDREAM` 오타, 마우스 핑크 글로우, 마퀴 띠, 블러시 핑크 버블 카드, 도넛 SVG의 한글 이탤릭 깨짐, 본문을 가리는 플로팅 알약 목차, 그룹 메인 숲길 사진 1장 재탕)가 강하고 그룹 메인 문법에 끌려가 꿈키세만의 개성이 약하다는 사용자 피드백.
- **리디자인 방향 ("Curtain, Paper & Sprout — 문화예술 공익 사단법인")**:
  - **컬러·타이포 재정립**: `src/app/(dream)/layout.tsx`·`dream.css` 전면 개편. `Instrument Serif` 이탤릭 폐기 → `Pretendard` + `Noto Serif KR`/`EB Garamond` 정자체(`--font-editorial`) 페어링. 캔버스는 종이 화이트(`#FAF8F4`)·순백(`#FFFFFF`)·린넨(`#F2EDE6`)·극장 암전(`#171214`), 포인트는 무대 벨벳 버건디(`#862642`) + `dreamtogether.kr`의 새싹 유산을 잇는 절제된 세이지(`#496649`).
  - **전용 문화예술 실사 5종 신설 (`public/v7/dream/`)**: `hero-stage.jpg`(버건디 커튼 소극장 무대), `prog-drama.jpg`(연극교실 연습실), `prog-musical.jpg`(창작 뮤지컬 무대), `prog-music.jpg`(어쿠스틱 합주·카혼), `prog-garden.jpg`(어른·아이 손이 새싹을 심는 가드닝).
  - **컴포넌트 개편**:
    - `ui.tsx`: 임의 원+아치 로고(`DreamMark`) 폐기 → 두 잎 새싹 엠블럼(`SproutMark`) + `dream Together` 워드마크.
    - `DreamCircle.tsx` 삭제 → `TargetShowcase.tsx` 신설(4대 대상 자동 프로그레스 탭 + 실사 크로스페이드 쇼케이스).
    - `Header.tsx`: 홈 풀블리드 다크 히어로 위 투명 전환 + 에디토리얼 드롭다운 + KR/EN 및 中文/Монгол 확장 구조 유지.
    - `PageHero.tsx`: 빈 분홍 아치(`01~03`)·본문 가리는 플로팅 알약 폐기 → 풀폭 1px 헤어라인 스티키 서브바 + `scrollY`/클릭 즉시 동기화 ScrollSpy.
    - `DreamShell.tsx`: 첫 화면 히어로 즉시 노출(`opacity: 0` 지연 제거) 및 `#해시` 점프 시 뷰포트 내 리빌 요소 자동 가시화.
    - `Footer.tsx`: 빈 아치 실루엣·빈 4번째 칼럼 제거, 3열 균형 사이트맵 + `DraftSwitcher` 겹침 방지 하단 여백(`pb-24`).
  - **4개 페이지 전면 재구축 + 원본 사실 정합성 보완**:
    - `HomePage.tsx`: 풀블리드 소극장 무대 히어로 + 4대 현장 인터랙티브 챕터 전환 바(`pb-[68px]` 시안 바 여백 확보), 설립 철학+새싹 사진, 4대 대상 포토 쇼케이스, 다크 무대 플레이빌 인터랙티브 아코디언, 연도별 인터랙티브 연대기(강제 핀 가로스크롤 제거), **탭 분리형 뉴스룸(`기부금 공시·공지` vs `주요 활동·보도`)** + **IBK기업은행 후원 계좌 카드** + 함께하기 3열 그리드.
    - `AboutPage.tsx`: 인용구·소극장 사진·약력 카드, 정갈한 연대기 타임라인, 끊김 없는 연속 1px 가로선 3열 조직도, 꿈키세 고유 연락처(`070-4099-8406` / 팩스 `02-508-9095`, `dreamtogether.kr` 기준) 반영.
    - `ProgramsPage.tsx`: 대상별 2×2 에디토리얼 그리드, 4종 실사 지그재그 매거진 대표 무대 섹션, 6종 지역 문화예술교육 3×2 그리드.
    - `NewsPage.tsx`: 분류 필터·연도별 아코디언 + 비석형 아치 12개 폐기 후 **후원 계좌 바 + 2025~2014 12개 연도 투명 공시 매트릭스**로 교체.
  - **보안·마스킹**: `content/org.ts`에 `dreamContact` 추가(`NEXT_PUBLIC_MASK_CONTACT === "1"` 시 전화·팩스·이메일·IBK 계좌번호 자동 마스킹).
- **검증**: `tsc --noEmit` 0 errors, `eslint src/app/(dream) src/drafts/v7/dream` 0 errors, `npm run build` 40/40 통과. 프로덕션 서버(`http://localhost:3102`)에서 1440×900(KR 4페이지·EN 메인·`#community` 해시 진입) 및 375×812 모바일 브라우저 실검수 완료 — 콘솔·404 에러 0건, 가로 넘침 0, 인터랙션(히어로 챕터·대상 쇼케이스·플레이빌·연혁 탭·뉴스 탭/필터/아코디언·서브바 ScrollSpy) 모두 정상 동작 확인.
- **다음 에이전트 참고사항**:
  - **커밋·push 안 함**(push 시 GitHub Pages 자동 배포).
  - 로컬 확인용 프로덕션 서버가 `http://localhost:3102`에 실행 중(이전 `:3101`은 구버전 빌드 상태이므로 주의).
  - Windows 샌드박스 내 `next build` 시 23개 워커 `mkdir` 경합으로 간헐적 `EPERM`이 발생할 수 있으나 재실행 시 정상 통과함. 정적 배포(GitHub Actions Linux)에는 영향 없음.
  - 정식 오픈 전 클라이언트 확인 항목(최신 활동 실사 교체, 임원·자문위원 최신 명단, 2018 이후 연혁, 기부금 명세서 PDF, 영문 법인명, 인스타·카카오 링크)은 `## 6` TODO 유지.

### 2026-12-14 (Claude Code — V7 그룹 메인 히어로 아래 섹션 "한눈에 파악" 시각화)
- **요청**: 히어로는 좋지만 스크롤할수록 글자만 나열돼 눈에 안 들어옴 → 보자마자 한눈에 파악되게. (꿈키세 세부 디자인은 사용자가 제미나이로 직접 손봄)
- **진단**: 히어로 아래 5개 섹션이 모두 흰 바탕의 "제목+설명+목록". 사진은 법인 섹션에만 있고 그마저 작고 아래 글이 더 길었음.
- **변경**:
  - `sections/Businesses.tsx`: 3열 카드(작은 사진+긴 글) → **풀하이트 사진 패널 3개**(1440 기준 높이 `clamp(540px,72vh,700px)`). 사진 위에 선순환 단계·법인격·이름·역할 한 줄만 노출, 패널 아래쪽은 법인 고유색 그라데이션. 마우스 환경 데스크톱에서는 올리거나 키보드 포커스 시 해당 패널이 넓어지며(`flex-grow 1→1.7`) 주요 업무 칩이 펼쳐짐. 터치·모바일은 항상 펼친 상태. 설명 문단(`entityHighlights.body`)은 메인에서 숨김(데이터는 유지). 이름 링크가 패널 전체를 덮는 stretched link, 업무 칩은 `z-10`으로 위에 둠.
  - `sections/Process.tsx`: 글 6칸 → **아이콘 원 6개를 선으로 잇는 흐름도**(데스크톱 가로, 모바일 세로 타임라인, 스크롤 스크럽으로 선이 그어짐). 원 테두리·아이콘 색 = 담당 법인, 두 법인이 함께 맡는 단계는 바깥 링을 하나 더 그림. 담당 법인은 색 칩 + 상단 범례. 전문가 네트워크는 다크 패널의 사람 아이콘 칩, 협력 네트워크는 지역·기관 칩(`items`를 " · "로 분리).
  - `sections/Values.tsx`: 3단계 아이콘을 64px 원 배경으로 키우고 키워드 22px, 지정 기관에 인증 마크 아이콘 추가.
  - `content/group.ts`: `processContent.legendLabel` 추가. `src/app/(v7)/v7.css`: `.v7-ent`/`.v7-ent-reveal`(패널 확장·펼침, `(hover:hover)`에서만 접힘), `.v7-flow-node`, reduced-motion 처리.
- **검증**: `tsc` 통과, 수정 파일 `eslint` 0건, `npm run build` 통과. `:3101` 1440×900(KR/EN)·375×812에서 가로 넘침·콘솔 오류 없음, 호버 확장·칩 펼침·흐름도 선 그리기 확인.
- **2차 피드백 반영(같은 날)**:
  1. 전문가 네트워크 다크 패널이 어색함(폭 제각각 칩·빈 공간) → 다크 패널 제거. "전문가 네트워크"와 "정부·금융기관 협력 네트워크"를 **왼쪽 제목+한 줄 설명 / 오른쪽 목록** 두 줄 구조로 통일(전문가는 아이콘 2열 목록).
  2. 6단계 원 색이 비슷해 구분 안 됨 → 1→6단계로 갈수록 진해지는 **민트→딥블루 램프**(`FLOW_RAMP`)로 원을 채우고 진행선도 같은 그라데이션. 담당 법인은 원 색이 아니라 각 단계의 색 칩으로만 표시(범례·`legendLabel` 삭제).
  3. 협력 기관 3칸이 무엇인지 모르겠다 → 각 기관에 아이콘과 역할 한 줄(`network[].role`: 연구소기업 설립·특구 지원 사업 연계 / 기술평가·기술보증 연계 / IP 금융·시설자금 연계)과 블록 설명(`networkDesc`), 전문가 블록 설명(`expertsDesc`) 추가.
  4. WHY MIREYUN 전면 재디자인 → 세 강점을 **법인 고유색으로 칠한 큰 타일**(흰 원 아이콘·배경 워터마크 아이콘·타일 사이 원형 화살표), 지정 기관은 **채운 인증 마크 + 20px 기관명**의 4칸 타일과 큰 소제목·설명(`credentialsDesc`).
  - 주의: 타일 사이 화살표가 다음 타일에 가려지지 않도록 GSAP 등장 애니메이션에 `clearProps` 적용. 빌드 출력을 `| head`로 자르면 빌드가 중간에 끊겨 `.next/prerender-manifest.json`이 없어져 서버가 500을 냄 → 로그 파일로 받을 것.
- **다음 에이전트 참고사항**: **커밋·push 안 함**. 철학(다크 매니페스토)·소식·푸터는 그대로 둠. 노드의 GSAP 등장 애니메이션은 `clearProps`로 transform을 지워 호버 효과와 충돌하지 않게 함.

### 2026-12-14 (Claude Code — (사)꿈을 키우는 세상 독립 사이트 `/v7/dream` 신규 제작)
- **요청**: 클라이언트 요청 사항(사업별 독립 디자인·아이덴티티, 그룹에서 새 탭으로 열림, 별도 메뉴·콘텐츠, KR/EN 필수·중국어·몽골어 확장 구조, PC·모바일, 회사 소개·실적·뉴스 지속 업데이트)을 반영해 꿈키세 세부 페이지 디자인. 내용은 dreamtogether.kr 전체 소스 기반.
- **원본 수집**: dreamtogether.kr은 그누보드, **HTTPS 미지원(HTTP만)**. 인사말·연혁·조직도·사업 안내 본문이 전부 이미지라 직접 보고 텍스트로 옮김. 공지 26건(2014~2025 기부금 명세서 12개 연도 포함)·보도 2건·사진자료 39건 확인. 자유게시판(광고 스팸)·날짜 불명 공연 사진·정치 행사 게시물은 제외.
- **구조** (그룹 V7과 루트 레이아웃 분리 → 진짜 독립 사이트):
  - `src/app/(dream)/layout.tsx`·`dream.css` — 전용 루트 레이아웃(사이트 제목·메타·폰트), `dr-` 접두어 CSS, `@source`는 `drafts/v7/dream`만. Instrument Serif(로컬 28KB)만 추가. Noto Serif KR은 5.8MB라 미사용.
  - 라우트 8개: `src/app/(dream)/v7/dream/{,about,programs,news}/page.tsx` + `v7/en/dream/…`. EN 하위 페이지는 `title.absolute`로 영문 제목.
  - `src/drafts/v7/dream/i18n.ts` — `locales`(ko·en `live`, zh·mn `planned`), `dreamHref()`(경로 규칙 단일화, 서브도메인 이전 시 이 함수만 수정), `groupHref()`, UI 문구.
  - `content/org.ts`(법인 정보·메뉴·인사말·연혁 2011~2016·조직·오시는 길), `content/programs.ts`(4대 대상·대표 프로그램 4·지역 활동 6), `content/news.ts`(소식 14건 + 기부금 공개 연도, **배열 맨 위에 추가하면 홈·소식 페이지 자동 반영**), `content/home.ts`(페이지 문구).
  - 컴포넌트: `DreamShell`(헤더·푸터·공통 GSAP 모션·진행 바), `Header`(스크롤 방향 숨김, 드롭다운 하위 메뉴, 언어 선택 드롭다운, 모바일 원형 확장 메뉴), `Footer`, `PageHero`(하위 페이지 머리 + 스크롤스파이 플로팅 목차), `DreamCircle`(기존 사이트 원형 도식 → 4분할 인터랙티브 원, 자동 순환), `ui.tsx`.
  - 페이지: `pages/{HomePage,AboutPage,ProgramsPage,NewsPage}.tsx`.
- **인터랙션**: 히어로 줄 마스크 등장·아치 사진 커튼 리빌·마우스 따라오는 로즈 빛·회전 배지, 프로그램 이름 마퀴, 스크롤에 따라 어절이 밝아지는 소개 문장, 꿈의 원, 겹쳐 쌓이는 대표 프로그램 카드(sticky), 데스크톱 가로 고정 스크롤 연혁, 연혁 세로선 스크럽, 소식 필터·아코디언·`#id` 딥링크, 아치형 기부금 공개 타일.
- **그룹 쪽 수정**: `src/drafts/v7/content/businesses.ts` 꿈키세 `entityHighlights` — 설명 문구를 실제 사업(연극·음악 문화예술교육·진로체험)에 맞추고 주요 업무 3개에 앵커(`targets`·`signature`·`join`) 연결. 삭제: `src/app/(v7)/v7/dream/page.tsx`, `src/app/(v7)/v7/en/dream/page.tsx`, `src/drafts/v7/components/BusinessPortalStub.tsx`(더 이상 참조 없음).
- **콘텐츠 판단**: 연락처는 그룹 공용 `contact`(마스킹 규칙 적용, 기존 꿈키세 사이트의 02-558-9027·대치동 한림빌딩 3층과 동일) 사용. 개인정보 관리책임자 이메일, 임원·자문위원 실명, 대표 사진, 활동 사진(저해상도·학생 얼굴), 대표 이력 중 개별 기획사 상호는 싣지 않음. 프로그램명 "송옥숙의 '딴 학교'"는 "'딴' 학교 연극교실"로 표기. 수치 강조 없음.
- **검증**: `tsc` 통과(`.next/types` 잔여 오류만, 빌드 후 해소), 새 파일 `eslint` 0건, `npm run build` 40/40. 프로덕션 서버(`:3101`) 1440×900·375×812에서 KR/EN 8페이지 모두 가로 넘침 0·콘솔 오류 0, 꿈의 원·연혁 가로 스크롤·필터·딥링크·모바일 메뉴·언어 드롭다운 동작 확인. Pages 빌드(`MSYS_NO_PATHCONV=1 node scripts/build-pages.mjs --base /sol2mireyun_design …`)에서 연락처 마스킹·noindex·basePath 확인 후 일반 빌드로 되돌림.
- **다음 에이전트 참고사항**:
  - **커밋·push 안 함**(push 시 GitHub Pages 자동 배포).
  - Git Bash에서 `build-pages.mjs --base /…`를 그대로 쓰면 경로가 Windows 경로로 바뀌어 실패함 → `MSYS_NO_PATHCONV=1` 필요.
  - 높이가 바뀌는 UI(필터·탭) 아래에 ScrollTrigger가 있으면 `ScrollTrigger.refresh()` 필요(NewsPage에 적용). 꿈의 원 패널은 네 패널을 한 칸에 겹쳐 높이를 고정해 아래 고정 스크롤(연혁)이 흔들리지 않게 함.
  - `.dr-kicker` 등 커스텀 클래스는 레이어 밖 CSS라 유틸리티보다 우선 → 색을 바꿀 땐 `text-rose!`처럼 뒤에 `!`.
  - 중국어·몽골어 추가: `i18n.ts`의 `Locale`에 코드 추가 → TS 오류가 나는 모든 `Record<Locale,…>` 번역 채우기 → `src/app/(dream)/v7/<code>/dream/**` 라우트 4개 복제.

### 2026-12-12 (Claude Code — V7 메인: 철학 섹션 선순환 다이어그램 제거 · 세 법인 섹션 고도화)
- **배경**: 사용자 피드백 — Philosophy 안의 "GROUP ECOSYSTEM"(SVG 3법인 궤도 + 법인 스포트라이트 카드)이 히어로 아래 세 법인 섹션(Businesses)과 중복됨 → 과감히 빼고 Businesses를 고도화.
- **작업 내용**:
  - `KineticStatement.tsx`: 선순환 다이어그램·자동 순환 타이머·스포트라이트 카드 제거. 이제 매니페스토 + 미션·비전만 남음(섹션 높이 1,478px → 684px, 1440 기준).
  - `Businesses.tsx`: 카드 전체가 하나의 링크였던 구조를 `article`로 바꾸고 다음을 추가.
    - 상단에 선순환 단계 라벨(기술을 권리로 → 권리를 자금과 사업으로 → 성장을 다시 사회로 ↺), 가짜 서브도메인 표기 대신 법인격 표시
    - 역할 한 줄(headline) + 설명(body) — 기존 다이어그램 문구를 옮겨 옴
    - **주요 업무** 링크 4개: `/v7/ip#research` 등 상세 페이지 섹션으로 새 탭 이동(꿈키세는 상세 페이지가 없어 텍스트만)
    - 데스크톱에서 한 법인 위에 마우스를 올리면 나머지 두 법인이 흐려지는 포커스 효과(`group/grid`)
  - `content/businesses.ts`: `entityHighlights`(cycleTitle·headline·body·services) 추가. `content/group.ts`: `businessesSectionContent`에 `servicesLabel`·`nextHint`·`loopHint` 추가 및 리드 문구 수정, `philosophyContent`의 `cycleTabs`·`tabsHeading`·`CycleTab` 타입 삭제. `v7.css`: 안 쓰는 궤도 애니메이션(`v7-orbit-dash`·`v7-node-halo`·`v7-tab-timer`) 삭제.
- **검증**: `tsc` 통과, `eslint` 신규 오류 없음(기존 2건만), `npm run build` 34/34. `:3101`에서 1440×900·375×812 확인 — 가로 넘침·콘솔 오류 없음, 호버 포커스 동작 확인. 메인 전체 높이 약 600px 감소.
- **다음 에이전트 참고사항**: **커밋·push 안 함**. 아래 "클라이언트 추가 자료 V7 탑재" 작업도 함께 미커밋 상태.

### 2026-12-12 (Claude Code — 클라이언트 추가 자료 V7 탑재: 메인 "일하는 방식" + 특허·솔투 상세 페이지)
- **자료 분류 기준** (사용자 확인: 대상 시안 V7, 산하 법인에 해당하는 내용은 산하 페이지로):
  - **메인 `/v7` → 신규 `Process.tsx`(#process, 헤더 메뉴 "일하는 방식")**: 사업화 6단계(비즈니스 모델 → 기술 로드맵 → IP 확보 → 제품 개발 → 시장 진입 → 확산·성장)와 단계별 담당 법인, 전문가 네트워크 7종, 정부·금융 협력 네트워크(강소특구 8곳·기보 기술혁신센터 5곳·은행 4곳), 산하 상세 페이지 새 탭 링크. Philosophy와 Values 사이에 배치.
  - **`/v7/ip`**: 선행기술조사(102개국·핵심특허·기술-시장 매칭), 출원·명세서(사전작업·체크리스트·12대 국가전략기술), 기술등급별 S/A/B/C 관리, 2026 심사 트렌드 3종, 대학·연구기관 전담 서비스 6종.
  - **`/v7/biz`**: IP 금융 자금 5종(IP금융 PPT), 기술이전 자금 로드맵 A–D, 연구소기업(요건·절세 등 혜택), 기술마케팅 6종, 산학 과제 연계.
  - **제외**: 빈 양식 표(일반 개요·연혁·인력 현황 — PPT에 내용 없음), 호서대 실명·전용 협업안·가족기업 사례, "Confidential" 표기 이미지, R&D 사업계획서 멘토링 평가표, 대형 수치 강조. 심사 기간 "14개월→2개월" 같은 수치는 "크게 단축"으로 완화.
- **생성/수정 파일**:
  - 신규: `src/drafts/v7/content/details.ts`, `src/drafts/v7/components/BusinessDetailPage.tsx`, `src/drafts/v7/components/sections/Process.tsx`
  - 수정: `src/drafts/v7/content/group.ts`(`processContent` 추가, 헤더 메뉴 `process` 링크 KR/EN), `src/drafts/v7/components/GroupPage.tsx`, `src/app/(v7)/v7/{ip,biz}/page.tsx`, `src/app/(v7)/v7/en/{ip,biz}/page.tsx`, `AGENTS.md`
- **검증**: `tsc` 통과, 새 파일 `eslint` 0건, `npm run build` 34/34. 프로덕션 서버(`:3101`)에서 `/v7`·`/v7/ip`·`/v7/biz` 1440×900, `/v7/en`·`/v7/en/ip`·`/v7` 375×812 확인 — 가로 넘침 없음, 신규 페이지 404·콘솔 오류 없음. 모바일 6단계는 2열로 조정.
- **다음 에이전트 참고사항**:
  - **커밋·push 안 함**(push 시 GitHub Pages 자동 배포).
  - 연구소기업 세율·기간, 기관명(산업통상부 등)은 클라이언트 자료 그대로 옮김. 정식 오픈 전 클라이언트 확인 권장.
  - 상세 페이지 콘텐츠는 `content/details.ts`의 블록(`cards`/`steps`/`grades`/`spotlight`)만 고치면 됨. `/v7/dream`을 실제 페이지로 만들 때도 같은 구조에 `dream`을 추가하면 됨(`DetailSlug` 타입 확장 필요).
  - 원본 PPT 이미지(선행조사 버블 차트, 기술이전 A–D 도식 등)는 저작권·Confidential 표기 때문에 사이트에 싣지 않았음. 필요하면 클라이언트 동의 후 다시 그려 넣을 것.

### 2026-12-12 (Claude Code — 히어로 영상 Pixabay 라이선스 검토, 코드 변경 없음)
- `public/v5/hero-bg.webm`(V5·V6·V7 공용)은 사용자가 Pixabay에서 받은 영상. 내용은 일출 무렵 한강 상공에서 여의도 스카이라인·철교를 원경으로 잡은 드론 장면이며, 프레임 1·8·15·21초를 확인한 결과 **식별 가능한 상표·로고·간판·인물은 없음**(건물은 실루엣 원경).
- Pixabay Content License 요약 기준으로 **웹사이트 히어로 배경 사용은 가능**(무료·출처 표기 불필요·편집 허용, 상업적 웹사이트 사용 포함)하다고 판단.
- 지킬 것: ① 로고·상호·서비스표 등 브랜드 요소로 쓰지 않기 ② 영상 속 건물을 그룹 사옥처럼 오인하게 하는 문구 넣지 않기 ③ 원본 파일 자체를 다운로드 자료로 따로 제공하지 않기 ④ Pixabay 원본 페이지 URL·업로더·다운로드 날짜·라이선스 화면을 캡처해 보관(업로더가 타인 영상을 올린 경우 대비).
- 법률 자문이 아닌 라이선스 요약 기준 검토임. 정식 오픈 전 원본 페이지에서 라이선스 표기를 한 번 더 확인할 것.

### 2026-12-12 (Claude Code — V5·V6 히어로 영상 404 수정)
- **작업 내용**:
  - `src/drafts/{v5,v6}/components/sections/Hero.tsx`: 영상 경로 `/v5/hero-bg.mp4` → `/v5/hero-bg.webm`, `<source type>` `video/mp4` → `video/webm`.
  - 같은 파일에서 경로만 바꾸면 영상은 재생되지만 계속 `opacity-0`으로 숨겨지는 문제를 발견. 원인은 하이드레이션 전에 `canplay`/`playing` 이벤트가 먼저 발생해 React 핸들러(`setVideoReady`)가 받지 못하는 것. 초기 `v0.play()` Promise가 성공하면 `setVideoReady(true)`를 호출하도록 보완함(V7은 `onLoadedData`·`markReady`로 이미 처리돼 있었음).
- **검증**: `npm run build` 34/34 통과. 프로덕션 서버(`:3101`) `/v5`·`/v6`에서 webm 재생 중 + 영상 `opacity 1`, 404 없음, 스크린샷으로 확인. `eslint` 오류 2건은 기존 reduced-motion 분기의 `setIsPaused`(이번 변경과 무관)임.
- **다음 에이전트 참고사항**: **커밋·push 안 함**(push 시 GitHub Pages 자동 배포). 영상 4K·19.6MB 경량화와 허브 문구 정리는 TODO에 남아 있음.

### 2026-12-12 (Claude Code — Antigravity(제미나이) V7 작업분 점검, 코드 변경 없음)
- **점검 범위**: `4d2f371`(V6 심플화 커밋)·`1ac7696`(V7 신규 + 영상 WebM 교체) — 둘 다 이미 `origin/drafts-unified`에 push됨(GitHub Pages 배포 반영 상태).
- **검증 결과**:
  - `tsc --noEmit` 0 errors, `npm run build` 34/34 정적 프리렌더링 통과.
  - `eslint`(V7): `IntroPreloader.tsx:39`, `Hero.tsx:97` effect 내부 `setState` 2건(`react-hooks/set-state-in-effect`) — V6 기존 문제와 같은 패턴, 동작 영향 없음.
  - 프로덕션 서버(`:3101`) `/v7` 1440×900·375×812, `/v7/ip`: console error 0, 가로 넘침 없음, WebM 재생 정상, 문의폼은 `IS_DRAFT`에서 발송 차단·접힘 상태 `tabIndex=-1` 처리 확인.
- **발견한 문제**:
  1. **V5·V6 히어로 영상 404 (회귀)**: mp4 삭제 후 V7만 WebM으로 바꿔 `/v5`, `/v6`은 영상 없이 포스터만 표시됨. 배포본에도 동일.
  2. 영상이 4K(4096×2160)·19.6MB — 웹용으로 과함.
  3. 허브 카드 v7 설명에 "AI 장식·파스텔 카드를 걷어낸" 같은 내부 용어가 클라이언트에게 노출됨.
  4. (경미) V6·V7 스텁의 서브도메인 표기가 `ip.mireyun.com` 등 — 실제 도메인은 `sol2mireyun.com`이므로 가칭임을 인지할 것.
- **수정 파일**: `AGENTS.md`만.

### 2026-12-08 (Antigravity — 글로벌 지주사 · 기흥·한화·BLT · Awwwards/Dribbble 통합 V7 Sovereign Group 고도화)
- **작업 내용**:
  - 글로벌 대표 지주사 5곳(Exor·Kering·Richemont·Investor AB·Brookfield), Awwwards 지주사(Novo Holdings·Vivium·Reyes Holdings), Dribbble(OLYMPIA·AVA·HCG·Alpine Capital), 그리고 클라이언트 지정 3대 레퍼런스(기흥그룹·한화그룹·특허법인 BLT)를 직접 브라우저로 심층 분석해 V7을 **"3초 만에 그룹 본사로 인식되는 지주사 격"**으로 전면 고도화.
  - **AI 티 완전 제거**: 에이전시풍 코드 라벨(`+ [03]`·`01~04`), 파스텔 3색 SaaS 기능 카드, 뷰 스위처, 과한 둥근 모서리·그림자를 전부 걷어내고 **순백(`#FFFFFF`) · 오프화이트 웜 스톤(`#F7F6F3`) · 딥 차콜(`#101419`)** 캔버스와 `0px` 직각 건축 프레임·`1px` 헤어라인으로 통일.
  - **3개 독립 법인 실체와 브랜드 시그니처 딥톤**:
    - 법인격(`특허법률사무소` / `주식회사 · 사업법인` / `사단법인 · 공익법인`)을 Hero 하단 엔트리 바·Businesses·드로어·스텁에 일관되게 명시.
    - 3개 시그니처 컬러(**Deep Forest Emerald `#12543F`** · **Richemont Prussian Blue `#0D4A7A`** · **Deep Wine Burgundy `#862642`**)는 배경 칠 대신 법인격 라벨·2~3px 라인·**BLT식 원형 아웃라인 화살표(`.v7-circle-arrow`)**에만 절제 운용.
  - **신규 Pexels 무료 실사 3종 (`public/v7/`)** + `/v5/hero-bg.webm` 연동 + AE 인트로 프리로더(`IntroPreloader`) + `GSAP SplitText`·`clip-path` 트랙매트·롤링 텍스트(`.v7-roll`) 완성.
  - **어노테이션 피드백 3건 반영 (하단 3섹션 고도화)**:
    1. `KineticStatement.tsx` (Philosophy 선순환): 정적 텍스트 탭 → **살아 움직이는 SVG 3법인 선순환 오르빗 다이어그램(흐르는 궤도 대시 + 4.6초 자동 순환 프로그레스 + 클릭/호버 노드)** + **우측 활성 하위 법인 실사 스포트라이트 프리뷰 & 직접 이동 CTA**로 전환.
    2. `Values.tsx`: 장황한 4열 텍스트 나열을 걷어내고 **3단계 시각 플로우(융합 설계 → 원스톱 연결 → 지속적 동행, 라인 아이콘+화살표)** + **4등분 정부·금융기관 지정 공신력 인장 그리드**로 압축.
    3. `News.tsx`: 기존 ~507px 높이를 약 절반 수준으로 다이어트한 **초슬림 1줄 3행 뉴스 바**(클릭 시 인라인 브리프 아코디언 펼침)로 정제.
  - **검증**: `tsc --noEmit` 0 errors, `npm run build` 34/34 정적 프리렌더링 통과, 프로덕션 서버(`http://localhost:3077`) `/v7`·`/v7/en` 멀티 뷰포트(`1440×900`, `375×812`) 실검증 완료 (**0 console/page/404 errors**, `#businesses` 3열 동일 폭 `377px`, `#news` `508px → 263px` 48% 슬림화, SVG 오르빗 노드 전환·인라인 뉴스 아코디언·모바일 3법인 바 텍스트 잘림 해소 모두 합격).
- **생성/수정 파일**:
  - 신규: `public/v7/biz-{ip,biz,dream}.jpg`, `src/app/(v7)/{layout.tsx,v7.css}`, `src/app/(v7)/v7/{page.tsx,ip/page.tsx,biz/page.tsx,dream/page.tsx}`, `src/app/(v7)/v7/en/{page.tsx,ip/page.tsx,biz/page.tsx,dream/page.tsx}`, `src/drafts/v7/lib/motion.ts`, `src/drafts/v7/content/{businesses,group,news}.ts`, `src/drafts/v7/components/{IntroPreloader,GroupPage,Header,CompaniesDrawer,SmoothScroll,BusinessPortalStub}.tsx`, `src/drafts/v7/components/sections/{Hero,Businesses,KineticStatement,Values,News,GroupContact,Footer}.tsx`
  - 수정: `src/lib/drafts.ts`, `src/app/(hub)/page.tsx`, `AGENTS.md`
- **다음 에이전트 참고사항**:
  - 사용자가 `public/v5/hero-bg.mp4`를 삭제하고 `public/v5/hero-bg.webm`(19.6MB)으로 교체했으므로, V7은 WebM으로 연결 완료했으나 V5·V6 `Hero.tsx`는 격리 원칙상 미수정 상태(필요 시 사용자 확인 후 동기화).
  - 로컬에 V6 미커밋 변경분과 V7 신규 시안이 함께 있으므로 커밋 시 분리 또는 의도 확인 후 진행할 것.

### 2026-12-08 (Claude Code — V6 심플화 개선안 1~4 적용)
- **작업 내용**:
  1. **중복 제거**: Hero 하단 3사업 인덱스 바 · SCROLL 표시 삭제, `Channels` 섹션(사업 카드 3개가 Businesses와 문구 동일) 삭제 → 그룹 일반 문의는 푸터(`#contact`)로 흡수(`GroupContact.tsx` 신설). 좌측 `SectionRail` 삭제. 푸터의 슬로건 반복·사이트맵 제거, 사업 링크는 한 줄 패밀리 사이트로 축소. 헤더 메뉴 `채널 · 문의` → `문의(#contact)`.
  2. **장식 덜기**: 영문 아이브로우 라벨(Hero·Businesses·Philosophy·Values·News) 제거(Philosophy만 작은 한글 라벨 "그룹 철학"), 01/02/03 넘버링 제거(Businesses 패널은 사업 분야 라벨로 대체, 상단 중복 ↗ 박스 제거), Hero CTA 3개 → 1개(영상 일시정지는 우측 하단 미니 버튼으로 이동), News 배경을 흰색으로 바꿔 웜스톤 밴드는 Philosophy 1곳만, 공신력 스트립 불릿 골드→회색.
  3. **섹션 다이어트**: Philosophy 문장 7구 → 4구(2줄), Mission/Vision/Ethos 3열 → 미션·비전 2열(Ethos는 보조 문장에 흡수). Values 리드 문단 삭제·각 항목 제목+한 줄. News 4건 → 3건(사이트 오픈 안내 그룹 항목 삭제)·리드 문단 삭제. 섹션 상하 여백 소폭 축소, 파노라마 높이 680→640px.
  4. **카피 톤**: "대한민국 대표 IP·성장 파트너 그룹", "흔들리지 않는", "강한 특허", "도약" 등 과장·비교 유발 표현 제거. Hero 소개·사업 설명을 쉬운 한 문장으로 교체(KR/EN 모두).
- **수정 파일**:
  - `src/drafts/v6/content/{group,businesses,news}.ts` (`group.ts`: `channelsContent` → `contactContent`, 불필요 필드 eyebrow/scrollLabel/ctaSecondary 등 삭제)
  - `src/drafts/v6/components/GroupPage.tsx`
  - `src/drafts/v6/components/sections/{Hero,Businesses,KineticStatement,Values,News,Footer}.tsx`
  - 신규 `src/drafts/v6/components/sections/GroupContact.tsx`
  - 삭제 `src/drafts/v6/components/sections/Channels.tsx`, `src/drafts/v6/components/SectionRail.tsx`
  - `src/app/(v6)/v6.css` (미사용 `v6-scroll-beam` 제거)
- **검증**: `tsc --noEmit` 통과, `next build` 전체 정적 프리렌더링 통과, dev 서버(`:3100`) `/v6`·`/v6/en` 1440×900 및 375×812 실검증(console error 0, 모바일 가로 넘침 없음, 문의 양식 열림 확인). 1440×900 페이지 높이 5,777px → 4,070px.
- **다음 에이전트 참고사항**:
  - 아직 **커밋·push 안 함**(push 시 GitHub Pages 자동 배포되므로 사용자 확인 후 진행).
  - `eslint`에서 `Hero.tsx`의 `setIsPaused(true)`(prefers-reduced-motion 분기, effect 내부 setState) 1건 오류가 나오지만 **이번 변경 이전부터 있던 문제**이며 미수정.
  - 연락처는 로컬 dev에서는 마스킹되지 않고 Pages 빌드(`contact.masked`)에서만 마스킹됨 — 기존 동작 그대로.
  - `CompaniesDrawer.tsx`(헤더 계열사 드로어)는 유틸리티로 판단해 유지(내부에 `SOL2 MIREYUN GROUP` 라벨·`stepNo` 표기 남아 있음).

### 2026-12-08 (Claude Code — 초린님 피드백 정리 · 운영 원칙 확정 · V6 심플화 개선안)
- **작업 내용**:
  - 초린님 카톡 피드백(수/목 미팅, 이사님은 초린 V6-1이 심플해서 좋다고 함·대표님 미합의, 개별 페이지는 인터랙션 강화 선호)을 `## 6`에 기록.
  - 아벵님 확정 원칙 기록: 두 사람은 **독립 시안 작업 후 상호 비교·참고**(V6-1 모방 아님), **아벵 V6를 유지하며 심플함을 더 추구**.
  - 배포본 `/v6`(1440×900)과 초린 `/v6-1`을 브라우저로 비교. V6 총 높이 약 5,780px·6개 섹션, V6-1은 약 2,800px·5개 섹션.
- **V6 심플화 개선안 (→ 같은 날 1~4 적용 완료, 위 항목 참고)**:
  1. **중복 제거(효과 최대)**: 3개 사업이 Hero 하단 인덱스 바 / Businesses 파노라마 / Channels 3열 카드(설명 문구 동일) / Footer / 헤더 계열사 드로어 5곳에 반복 → Businesses 파노라마 1곳만 남기고 Channels 3열 카드 삭제, Hero 하단 인덱스 바 삭제. Channels는 슬림한 일반 문의 띠로 축소 또는 Footer에 흡수.
  2. **장식 덜기**: 영문 아이브로우 라벨(OUR BUSINESSES 등 6개)과 01/02/03 넘버링 남발 정리, Hero CTA 3개(세 사업·그룹 철학·화살표) → 1개, SCROLL 표시 제거, 배경색 교차(흰/스톤 6회) 축소, 골드 포인트는 한 곳(슬로건)에만.
  3. **섹션 다이어트**: Philosophy 대형 5줄 매니페스토 → 2~3줄, Mission/Vision/Ethos 3열 → 2열(Ethos는 문장으로 흡수). Values 4열 카드 문구를 제목+1줄로 단축, 공신력 스트립은 유지. News 4행 → 3행.
  4. **카피 톤 정리**: "대한민국 대표 IP·성장 파트너", "흔들리지 않는" 등 과장·비교 유발 표현 완화(요구사항 3-3 수치·비교 지양과 일치). 사업 설명은 V6-1처럼 쉬운 한 문장.
  5. **지킬 강점(V6-1 대비 차별점)**: 빛과 그림자 Hero 영상+슬로건, Edge-to-Edge 사업 파노라마(사진 확장), 스크롤 반응형 매니페스토, 공신력 스트립, 와이드 1720px 캔버스.
  - 목표: 6개 섹션 → 5개(Hero·Businesses·Philosophy·Values·News, 문의는 Footer 흡수), 페이지 높이 약 30% 축소.
- **수정 파일**: `AGENTS.md`만 변경 (코드 변경 없음).
- **다음 에이전트 참고사항**: 개선 대상 파일은 `src/drafts/v6/components/sections/{Hero,Businesses,KineticStatement,Values,News,Channels,Footer}.tsx`, `src/drafts/v6/content/{group,businesses,news}.ts`, `src/drafts/v6/components/{Header,SectionRail,CompaniesDrawer}.tsx`. 이후 개별 페이지 제작 시 재활용 후보: `src/drafts/v5/components/AffiliatePage.tsx`, `src/drafts/v2/`(특허 도면 콘셉트), `/v6/{ip,biz,dream}` 스텁(교체 대상).

### 2026-12-02 (Antigravity — V6 와이드·단일 Pretendard·초간결 그룹 홈페이지 리파인)
- **작업 내용**:
  - 아벵님 실시간 화면 피드백 7건 전면 반영:
    1. 전체 콘텐츠 컨테이너를 `1400px` → `1720px` 와이드 캔버스로 확장.
    2. `Hero` `max-h` 제한을 제거해 `100dvh`로 브라우저 세로 높이 100% 꽉 차게 보정, 우측 `LATEST UPDATE` 카드 및 세리프 부제 제거.
    3. V6 전체에서 `font-mono`·`font-serif`(EB Garamond / Noto Serif KR) 완전 제거 → **Pretendard Variable 단일 서체** + 굵기·크기·`tabular-nums` 위계로 통일.
    4. 섹션 순서를 초린님 제안대로 재배치(`Hero` → **`Businesses` 메인** → `Philosophy` → `Values` → `News` → `Channels`).
    5. `Businesses` 각 패널을 **① 이름 · ② 짧은 1줄 설명 · ③ 브랜드 키워드 나열 + 홈페이지 바로가기 ↗** 3요소로 극도로 정제.
    6. `Values`의 불균형했던 4종 혼합 블록을 **와이드 1×4 균등 수평 그리드 + 1줄 대외 공신력 스트립**으로 재구성.
    7. `News`를 필터·대형 카드·요약 박스 없는 **초간결 4행 수평 리스트**로 축소, `Channels`에서도 중복 인스타/카카오/라인 배지를 제거하고 **사업별 단일 공식 홈페이지 바로가기 3열 카드** + 슬림 일반 문의 바로 단순화.
  - `tsc --noEmit`, `npm run build`(26/26), `1920×1080` 와이드 브라우저 실검증(0 errors) 완료.
- **수정 파일**:
  - `src/app/(v6)/layout.tsx`, `src/app/(v6)/v6.css`
  - `src/drafts/v6/content/{businesses,group,news}.ts`
  - `src/drafts/v6/components/{GroupPage,CompaniesDrawer,BusinessPortalStub}.tsx`
  - `src/drafts/v6/components/sections/{Hero,Businesses,KineticStatement,Values,News,Channels,Footer}.tsx`

### 2026-12-02 (Antigravity — V6 Architectural Gateway 신설 및 6대 그룹사 레퍼런스 기반 전면 리디자인)
- **작업 내용**:
  - 초린님 피드백(그룹 홈페이지 vs 개별 3사업 홈페이지 역할 분리, 서브도메인 구조, 레퍼런스 구분)을 반영해 V5를 보존한 채 **V6 (`src/app/(v6)/`, `src/drafts/v6/`)** 신규 격리 시안 제작.
  - 기흥그룹, 한화그룹, 코오롱그룹, LVMH, Kering, Virgin Group 6개 홈페이지를 브라우저로 직접 분석해 V5(다크·둥근 글래스)와 완전히 다른 **고명도 화이트(`#FFFFFF`) · 웜 스톤(`#F7F4EE`) · 0px 샤프 아키텍처 · 1px 헤어라인 · 로컬 세리프(`EB Garamond` / `Noto Serif KR`) + `Pretendard` 페어링** 디자인 시스템 구축.
  - **6대 순수 그룹 섹션 구현 (KR/EN 완비)**:
    - `Header.tsx` & `SectionRail.tsx` & `CompaniesDrawer.tsx`: 풀와이드 투명→순백 1px 헤어라인 스티키 헤더, 2xl 좌측 수직 섹션 레일, LVMH 결 샤프 화이트 계열사 드로어.
    - `Hero.tsx`: 100svh 핏 풀블리드 A/B 크로스페이드 비디오 + 샤프 화이트 `LATEST UPDATE` 카드 + 하단 기흥 결 3사업 수평 인덱스 바(플로팅 `DraftSwitcher` 겹침 방지 패딩 적용).
    - `KineticStatement.tsx`: 한화 반응형 텍스트 원리를 미래연 고유 '빛과 그림자' 철학으로 재해석한 GSAP `ScrollTrigger scrub` 어절별 명암 리빌 매니페스토 + 3컬럼 Mission/Vision/Ethos 헤어라인 그리드.
    - `Businesses.tsx`: 순백 인트로 + 웜 스톤 3사업 스위처 바 + 화면 좌우 끝까지 꽉 차는 Edge-to-Edge Zero-Gap Zero-Radius 3분할 확장 파노라마 (새 탭 하이퍼링크 연결).
    - `Values.tsx`: 순백 12컬럼 에디토리얼 스프레드 (3단계 가치 순환 · 지정 공신력 · 세리프 넘버링 `01~04` 공통 경쟁력 · 미드나잇 네이비 `FUTURE HORIZON` 블록).
    - `News.tsx`: 웜 스톤 뉴스룸 2×2 샤프 화이트 카드 그리드 + `#` 토픽 태그 + 필터 탭 + 인라인 에디토리얼 브리프 리더.
    - `Channels.tsx` & `Footer.tsx`: 순백 3사업 독립 홈페이지·SNS 디렉터리 + 접이식 그룹 일반 문의(마스킹 규칙 준수) + LVMH 결 인셋 미드나잇 네이비·Virgin 결 브랜드 선언 인용구 푸터.
  - 산하 3개 사업 하이퍼링크(`/v6/ip`, `/v6/biz`, `/v6/dream` 및 `/v6/en/...`)에 404 방지용 `BusinessPortalStub.tsx` 연결 및 시안 허브(`src/lib/drafts.ts`, `src/app/(hub)/page.tsx`)에 `v6` 등록.
  - `tsc --noEmit`, 클린 `npm run build`(26/26 정적 프리렌더링), 프로덕션 서버(`next start`) 브라우저 실검증(1440×900, 0 console/page errors) 완료.
- **수정/생성 파일**:
  - `src/app/(v6)/layout.tsx`, `src/app/(v6)/v6.css`
  - `src/app/(v6)/v6/page.tsx`, `src/app/(v6)/v6/en/page.tsx`, `src/app/(v6)/v6/{ip,biz,dream}/page.tsx`, `src/app/(v6)/v6/en/{ip,biz,dream}/page.tsx`
  - `src/drafts/v6/lib/motion.ts`
  - `src/drafts/v6/content/{businesses,group,news}.ts`
  - `src/drafts/v6/components/{GroupPage,Header,SectionRail,CompaniesDrawer,SmoothScroll,BusinessPortalStub}.tsx`
  - `src/drafts/v6/components/sections/{Hero,KineticStatement,Businesses,Values,News,Channels,Footer}.tsx`
  - `src/lib/drafts.ts`, `src/app/(hub)/page.tsx`
- **다음 에이전트 참고사항**:
  - 로컬 프로덕션 서버(`next start`, `http://localhost:3000`)가 백그라운드로 실행 중일 수 있음. 코드 수정 후 `next dev` 전환 시 기존 포트 3000 프로세스를 정리할 것.
  - Next.js 16 Turbopack dev에서 `@theme` CSS 토큰을 대폭 변경할 경우 구 CSS 청크가 캐시될 수 있으므로 `.next` 삭제 후 클린 빌드/재시작 권장.

### 2026-12-02 (Antigravity — V5 Hero 심리스 영상 루프 & Awwwards 스타일 UI/UX 개편)
- **작업 내용**:
  - 사용자가 `public/v5/`에 추가한 배경 영상(`mireyun-webpublicv5hero-bg.mp4` → `hero-bg.mp4`로 파일명 정리)과 3개 법인 실사 사진(`mirae-ip.jpg`, `mirae-biz.jpg`, `mirae-dream.jpg`) 반영.
  - **Hero 심리스 크로스페이드 루프 & 헤더 경계 개선**: 짧은 배경 영상이 끝날 때 뚝 끊기지 않도록 A/B 듀얼 `<video>` 교차 디졸브(1.6초 전환) + 재생/일시정지 컨트롤 적용 (우측 하단 3대 사업 도크는 사용자 피드백으로 제거). `Header.tsx` 최상단에서 박스형 그라데이션이 뒷 영상과 어색하게 끊기던 문제를 풀와이드 투명 헤더 + 화면 전체 상단 소프트 페이드 + 절제된 글래스 `그룹사` 버튼으로 수정.
  - **Awwwards 기업 그룹·건축·로펌 수상작 패턴 기반 전체 UI/UX 전면 개편**:
    - `Affiliates.tsx`: 정적 3열 카드 → 상단 3단계 밸류체인 탭 바 + 풀와이드 시네마틱 확장 아코디언(`flex-[2.15]` / `flex-[0.82]`) + 사진별 맞춤 포컬 포인트(`mirae-biz` 대비 보정, `mirae-dream` 해변 실루엣 보존).
    - `OneStop.tsx`: 정적 4열 텍스트 → 좌측 Sticky 요약/진행 게이지/법인 바로가기 + 우측 4단계 인터랙티브 액티브 스택.
    - `Stories.tsx`: 기본 `<details>` → 대표 3건 아키텍처 블록 + 카테고리 필터 탭이 있는 인터랙티브 수행실적 아카이브.
    - `Leadership.tsx`: 샴페인 골드 앰비언트 광원 + 대형 인용문 + 2×2 크리덴셜 매트릭스.
    - `Insights.tsx` & `content/insights.ts`: 리앤목특허법인 News & Insights 허브 레퍼런스를 반영해 지속 업데이트 가능한 통합 인사이트 데이터 모듈을 신설하고, 그룹 메인(`/v5`)에 법인별 필터 탭 + 우측 Sticky 핵심 요약 브리프 리더 섹션 및 상단 `인사이트` GNB 메뉴 추가.
    - `AffiliatePage.tsx`: `/v5/ip`, `/v5/biz`, `/v5/dream` 히어로 구도·대비 재조정(특히 `/v5/dream` 해변 실루엣 노출 최적화), 좌측 Sticky 서비스 레이아웃, 타 법인 실사 썸네일 이동 카드 적용. 특히 특허법인(`/v5/ip`) 전용 **6대 핵심 기술 분야 매트릭스**(`#aff-industries`) 및 3개 법인별 **관련 인사이트·소식**(`#aff-insights`) 섹션 연동.
  - `tsc --noEmit` 통과 및 `http://localhost:3000/v5`, `/v5/dream`, `/v5/ip` 브라우저 실검증 완료.
- **수정/생성 파일**:
  - `public/v5/hero-bg.mp4` (파일명 정리)
  - `src/app/(v5)/v5.css` (건축적 미세 그레인·아코디언 트랜지션 보강)
  - `src/drafts/v5/content/affiliates.ts` (3개 법인 이미지 경로 `mirae-*.jpg`로 교체)
  - `src/drafts/v5/content/group.ts` (상단 네비게이션 `인사이트` 메뉴 추가)
  - `src/drafts/v5/content/insights.ts` (지속 업데이트용 통합 인사이트 · 특허법인 6대 기술 분야 데이터 신설)
  - `src/drafts/v5/components/GroupPage.tsx` (`Insights` 섹션 연결)
  - `src/drafts/v5/components/Header.tsx` (최상단 풀와이드 투명 헤더 + 소프트 페이드 + 글래스 그룹사 버튼)
  - `src/drafts/v5/components/sections/Hero.tsx` (듀얼 비디오 크로스페이드 + 재생/일시정지 컨트롤)
  - `src/drafts/v5/components/sections/Affiliates.tsx` (풀와이드 시네마틱 아코디언)
  - `src/drafts/v5/components/sections/OneStop.tsx` (인터랙티브 Sticky 원스톱 보드)
  - `src/drafts/v5/components/sections/Stories.tsx` (에디토리얼 인덱스 + 카테고리 필터 아카이브)
  - `src/drafts/v5/components/sections/Insights.tsx` (필터형 News & Insights 브리프 리더 신설)
  - `src/drafts/v5/components/sections/Leadership.tsx` (2×2 크리덴셜 아키텍처 리더십)
  - `src/drafts/v5/components/AffiliatePage.tsx` (3개 법인 독립 페이지 히어로/서비스/기술분야 매트릭스/법인 인사이트/하단 카드 리파인)
- **다음 에이전트 참고사항**:
  - **중요**: `public/v5/hero-bg.mp4`가 38.3MB 원본 상태이므로, GitHub/Cloudflare Pages 배포 전에 반드시 3~8MB 수준(H.264, 1080p, 무음, `-movflags +faststart`)으로 압축할 것. (`mirae-ip.jpg` 2.78MB, `mirae-biz.jpg` 3.66MB도 500KB 이하 웹 최적화 권장)
  - 기존 미사용 구 이미지(`aff-ip.jpg`, `aff-biz.jpg`, `aff-dream.jpg`)는 백업 차원에서 아직 남겨두었음.
  - PowerShell 환경에서 스크립트 실행 정책 때문에 `npm` 대신 `npm.cmd`, `tsc` 대신 `node_modules\.bin\tsc.cmd` 사용 필요.

### 2026-12-02 (Antigravity)
- **작업 내용**:
  - 초린님 공유 메시지(11/20·11/28 클라이언트 미팅, 벤치마킹, `V5 Basic` Cloudflare Pages 배포, 협업 제안)와 로컬 `mireyun-web` 상태를 대조 분석.
  - 초린님이 `c198bee` 시점에서 분기하여 아벵님의 `V5 (Sol2 Horizon)` 작업물을 아직 모르고 있음을 파악하고, 3단계 협업 로드맵(2안 비교 제시 → 레포 통합·그룹 우선 오픈 → 3법인 병렬 확장) 및 회신 초안 정리.
  - 다른 AI 툴(Claude Code, Codex, Cursor 등)에서도 맥락을 이어받을 수 있도록 `mireyun-web/AGENTS.md`, `mireyun-web/CLAUDE.md`, 상위 워크스페이스 `AGENTS.md` 인수인계 체계 구축.
- **수정/생성 파일**:
  - `mireyun-web/AGENTS.md` (프로젝트 지침·요구사항·협업 현황·인수인계 로그 작성)
  - `mireyun-web/CLAUDE.md` (`AGENTS.md` 참조 포인터 생성)
  - `../AGENTS.md` (상위 워크스페이스 진입 포인터 생성)
- **다음 에이전트 참고사항**:
  - 코드 파일(`src/`)은 아직 변경하지 않았음.
  - 다음 요청이 들어오면 우선 `V5 (Sol2 Horizon)`의 클라이언트 체크리스트 점검 또는 `gh-pages` 최신 배포 점검으로 이어가면 됨.

