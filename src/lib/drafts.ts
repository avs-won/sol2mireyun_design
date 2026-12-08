// 시안 목록 — 첫 화면(/)의 시안 카드와 모든 시안 하단의 전환 버튼이 함께 쓴다.
// 새 시안을 추가할 때는 여기 한 줄 + src/app/(vN)/ 폴더 하나만 만들면 된다.

export type DraftId = "v2" | "v3" | "v4" | "v5" | "v6" | "v7";

export type Draft = {
  id: DraftId;
  name: string;
  concept: string;
  summary: string;
  keywords: string[];
  motion: "강함" | "보통" | "약함";
  isNew?: boolean;
};

export const drafts: Draft[] = [
  {
    id: "v7",
    name: "Sovereign Group",
    concept: "글로벌 지주사 × 기흥·한화·BLT 대표 그룹 게이트웨이",
    summary:
      "클라이언트 지정 3대 레퍼런스(기흥·한화·BLT)와 글로벌 지주사(Exor·Kering·Richemont·Investor AB)를 융합해 AI 장식·파스텔 카드를 걷어낸 시안입니다. 첫 화면 3초 안에 그룹 본사와 3개 독립 법인(특허법률사무소·주식회사·사단법인)을 직관적으로 인식할 수 있습니다.",
    keywords: ["풀블리드 WebM · 3법인 엔트리", "순백 1px 직각 3단 타일", "딥그린·프로이센블루·버건디", "AE 모션 · KR/EN"],
    motion: "강함",
    isNew: true,
  },
  {
    id: "v6",
    name: "Architectural Gateway",
    concept: "글로벌 그룹사 에디토리얼 게이트웨이",
    summary:
      "기흥·한화·코오롱·LVMH·Kering·Virgin 6대 그룹사 분석을 반영해 V5와 완전히 다른 고명도 화이트·웜스톤·0px 샤프 아키텍처로 재설계한 시안입니다. 스크롤 반응형 '빛과 그림자' 문구 애니메이션, Edge-to-Edge 3사업 확장 파노라마, 3개 독립 서브도메인 링크를 담았습니다.",
    keywords: ["에디토리얼 화이트", "스크롤 키네틱 타이포", "Edge-to-Edge 3사업", "KR · EN"],
    motion: "보통",
  },
  {
    id: "v5",
    name: "Sol2 Horizon",
    concept: "시네마틱 다크 그룹 게이트웨이",
    summary:
      "한화그룹·BLT 레퍼런스를 반영한 현대적 다크 그룹 홈페이지(KR/EN) + 3개 법인 독립 새 탭 구조. 풀스크린 비주얼, 스크롤 연동 GSAP 모션, 딥그린·딥네이비·딥버건디 인터랙티브 아코디언 패널로 구성했습니다.",
    keywords: ["다크 시네마틱", "KR · EN", "3법인 아코디언", "GSAP 모션"],
    motion: "강함",
  },
  {
    id: "v4",
    name: "Seal",
    concept: "권리가 되는 순간",
    summary:
      "어두운 무대 위에서 빛 입자가 발명 → 권리 → 거래 → 자금으로 모양을 바꿉니다. 첫 화면 한 줄로 '특허 출원부터 자금까지'를 전달하고, 스크롤에 맞춰 장면이 이어지는 시네마틱 시안.",
    keywords: ["입자 모핑", "키네틱 타이포", "고정 장면", "다크 · 골드"],
    motion: "강함",
  },
  {
    id: "v3",
    name: "Editorial Swiss",
    concept: "신뢰와 권위",
    summary:
      "밝은 바탕 · 12단 그리드 · 큰 세리프 제목. 대표 변리사와 실적 수치를 먼저 보여 주는 정통 법률사무소형 시안. 움직임은 최소한으로.",
    keywords: ["세리프", "헤어라인", "실적 우선", "라이트"],
    motion: "약함",
  },
  {
    id: "v2",
    name: "명세서",
    concept: "FROM INVENTION TO VALUE",
    summary:
      "특허 도면의 문법(분해도 · 참조번호 · 치수선)을 사이트 전체 언어로 쓴 시안. 스크롤하면 도면이 조립되고 변형됩니다.",
    keywords: ["특허 도면", "등각 분해도", "섹션 스냅", "네이비 · 브론즈"],
    motion: "보통",
  },
];

/** 하단 전환 버튼에 보일 순서 (오래된 것 → 새것) */
export const switcherOrder: DraftId[] = ["v2", "v3", "v4", "v5", "v6", "v7"];
