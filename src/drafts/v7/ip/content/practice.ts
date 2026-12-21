/**
 * 업무 분야 콘텐츠 — 메뉴 이름 = 업무 이름 (특허·실용신안 / 상표·디자인 / 해외출원 / 심판·분쟁 / 선행기술조사·특허맵 / 포트폴리오 관리 / 대학·연구기관)
 *
 * 출처
 *  - 「미래연 Group 회사 소개서.pptx」(선행조사, 명세서, 등급별 관리, 심사 기준, 대학 서비스), 기존 사이트 sol2mireyun.com(특허맵 4가지 분석, 분쟁 대응)
 *  - 「통합 사업계획서 확장본.pptx」 07 특허 출원 신청 흐름
 *  - 존속기간·우선권·심판 기간은 특허법·실용신안법·디자인보호법·상표법의 법정 기간 (개정되면 함께 고칠 것)
 * 등급별 관리 내용(S/A/B/C)은 그룹 자료 원본(`drafts/v7/content/details.ts`)을 그대로 쓴다.
 */
import { businessDetails, type DetailBlock } from "@/drafts/v7/content/details";
import type { Locale } from "../i18n";

type Row = { head: string; body: string };
type Section = { title: string; lead: string };

/* ------------------------------------------------------------------ 특허·실용신안 */

export const patents: Record<
  Locale,
  Section & { work: Row[]; checkTitle: string; checks: string[]; techTitle: string; tech: Row[]; chipsTitle: string; chips: string[] }
> = {
  ko: {
    title: "특허·실용신안",
    lead: "발명 상담부터 명세서 작성, 심사 대응, 등록과 연차료 관리까지 수행합니다.",
    work: [
      { head: "발명 상담", body: "발명의 내용과 사업 계획, 논문 발표 여부를 확인하고 출원 방향을 정합니다." },
      { head: "명세서·청구항 작성", body: "실시예를 충분히 기재하고, 제품과 경쟁사 특허를 함께 검토해 청구범위를 작성합니다." },
      { head: "심사 대응", body: "거절이유통지를 검토해 의견서와 보정서를 제출합니다. 요건에 맞으면 우선심사를 신청합니다." },
      { head: "등록·연차료 관리", body: "등록료와 연차료 납부 기한, 후속 출원 일정을 관리하고 미리 안내합니다." },
    ],
    checkTitle: "출원 전 확인 사항",
    checks: [
      "논문·전시·판매로 공개한 기술은 공개일부터 12개월 안에 공지예외를 주장해 출원해야 합니다.",
      "정부 연구개발 과제의 성과는 협약상 출원 기한과 지원기관 표기를 확인해야 합니다.",
      "같은 발명자의 기존 출원과 내용이 겹치지 않는지 점검합니다.",
    ],
    techTitle: "전기·전자·AI 분야 출원",
    tech: [
      { head: "해외 심사 기준 반영", body: "미국과 유럽의 심사 기준, AI 발명의 특허 적격성 기준을 명세서와 청구항에 반영합니다." },
      { head: "첨단기술 우선심사", body: "반도체, 이차전지, AI 등 우선심사 대상 기술은 우선심사로 심사 기간을 줄입니다." },
      { head: "AI·하드웨어 결합 발명", body: "하드웨어의 제어·구동과 알고리즘의 결합 관계를 구체적으로 기재합니다." },
    ],
    chipsTitle: "12대 국가전략기술",
    chips: businessDetails.ip.ko.blocks.flatMap((b) => (b.type === "cards" && b.chips ? b.chips.items : [])),
  },
  en: {
    title: "Patents and utility models",
    lead: "From inventor interviews and drafting to prosecution, registration and annuities.",
    work: [
      { head: "Inventor interview", body: "We review the invention, business plan and any publications, then set the filing direction." },
      { head: "Drafting", body: "We describe embodiments in detail and draft claims against your product and competitors’ patents." },
      { head: "Prosecution", body: "We respond to office actions with arguments and amendments, and request accelerated examination where eligible." },
      { head: "Registration and annuities", body: "We track registration fees, annuities and follow-up filings, and notify you in advance." },
    ],
    checkTitle: "Before you file",
    checks: [
      "Technology disclosed in a paper, exhibition or sale must be filed within 12 months with a grace-period claim.",
      "For government R&D results, check the filing deadline and funding acknowledgement in the agreement.",
      "Check for overlap with earlier filings by the same inventor.",
    ],
    techTitle: "Electronics and AI",
    tech: [
      { head: "US and European standards", body: "Specifications and claims reflect US and European practice, including AI subject-matter eligibility." },
      { head: "Accelerated examination", body: "We use accelerated examination for eligible fields such as semiconductors, batteries and AI." },
      { head: "AI combined with hardware", body: "We describe in detail how the algorithm works together with hardware control." },
    ],
    chipsTitle: "Korea’s 12 national strategic technologies",
    chips: businessDetails.ip.en.blocks.flatMap((b) => (b.type === "cards" && b.chips ? b.chips.items : [])),
  },
};

/* ------------------------------------------------------------------ 상표·디자인 */

export const marks: Record<
  Locale,
  Section & { groups: Array<{ name: string; items: string[] }>; termTitle: string; termNote: string; terms: Array<{ k: string; v: string }> }
> = {
  ko: {
    title: "상표·디자인",
    lead: "브랜드 이름과 로고, 제품 디자인의 조사와 출원, 등록 후 관리를 맡습니다.",
    groups: [
      { name: "상표", items: ["선행상표 조사와 등록 가능성 검토", "지정상품·서비스 분류 선정", "출원과 거절이유 대응", "존속기간 갱신"] },
      { name: "디자인", items: ["선행디자인 조사", "도면 작성과 출원", "부분디자인·관련디자인 검토", "특허·상표와의 중복 보호 검토"] },
    ],
    termTitle: "권리별 존속기간",
    termNote: "존속기간 동안 권리를 유지하려면 등록료를 납부해야 합니다.",
    terms: [
      { k: "특허", v: "출원일부터 20년" },
      { k: "실용신안", v: "출원일부터 10년" },
      { k: "디자인", v: "출원일부터 20년" },
      { k: "상표", v: "등록일부터 10년, 10년씩 갱신" },
    ],
  },
  en: {
    title: "Trademarks and designs",
    lead: "Searches, filings and post-registration care for brand names, logos and product designs.",
    groups: [
      { name: "Trademarks", items: ["Prior mark search and registrability review", "Selecting goods and services classes", "Filing and responses to refusals", "Renewals"] },
      { name: "Designs", items: ["Prior design search", "Drawings and filing", "Partial and related designs", "Overlap with patents and trademarks"] },
    ],
    termTitle: "Term of protection in Korea",
    termNote: "Fees must be paid to keep a right in force during its term.",
    terms: [
      { k: "Patent", v: "20 years from filing" },
      { k: "Utility model", v: "10 years from filing" },
      { k: "Design", v: "20 years from filing" },
      { k: "Trademark", v: "10 years from registration, renewable" },
    ],
  },
};

/* ------------------------------------------------------------------ 해외출원 */

export const overseas: Record<Locale, Section & { cols: [string, string, string]; rows: Array<[string, string, string]>; note: string }> = {
  ko: {
    title: "해외출원",
    lead: "진출 국가와 일정, 예산에 맞는 출원 경로를 정하고 현지 대리인과 함께 심사에 대응합니다.",
    cols: ["출원 경로", "대상", "기한"],
    rows: [
      ["개별국 직접 출원", "진출 국가가 정해진 특허·상표·디자인", "국내 출원일부터 특허 12개월, 상표·디자인 6개월"],
      ["PCT 국제출원", "여러 나라를 검토 중인 특허", "우선일부터 12개월 안에 출원, 30개월 안팎에 국가별 진입"],
      ["마드리드 국제출원", "여러 나라에 등록할 상표", "국내 출원 또는 등록을 기초로 출원"],
      ["헤이그 국제출원", "여러 나라에 등록할 디자인", "국내 출원일부터 6개월 안에 우선권 주장"],
    ],
    note: "기한과 요건은 국가별로 다르므로 출원 전에 확인합니다.",
  },
  en: {
    title: "International filing",
    lead: "We choose the route that fits your target countries, schedule and budget, and prosecute with local counsel.",
    cols: ["Route", "Suited to", "Deadline"],
    rows: [
      ["Direct national filing", "Patents, trademarks and designs with fixed target countries", "12 months for patents, 6 months for marks and designs, from the Korean filing date"],
      ["PCT application", "Patents still weighing several countries", "File within 12 months of priority; enter national phase around 30 months"],
      ["Madrid system", "Trademarks in several countries", "Based on a Korean application or registration"],
      ["Hague system", "Designs in several countries", "Claim priority within 6 months of the Korean filing"],
    ],
    note: "Deadlines and requirements differ by country and are confirmed before filing.",
  },
};

/* ------------------------------------------------------------------ 심판·분쟁 */

export const disputes: Record<Locale, Section & { items: Row[] }> = {
  ko: {
    title: "심판·분쟁",
    lead: "거절결정에 대한 불복부터 무효·침해 분쟁까지, 청구항과 증거를 검토해 대응합니다.",
    items: [
      { head: "거절결정 불복심판", body: "거절결정의 이유를 검토해 심판 청구나 재심사 청구를 진행합니다." },
      { head: "무효심판", body: "상대 특허의 무효 자료를 조사해 심판을 청구하거나, 보유 특허에 대한 청구를 방어합니다." },
      { head: "권리범위확인심판", body: "실시 중인 제품이 특허의 권리범위에 속하는지 확인을 구합니다." },
      { head: "침해 검토·경고장 대응", body: "침해 여부를 분석하고 경고장 발송과 답변, 협상 자료를 준비합니다." },
      { head: "사전 침해 분석·회피 설계", body: "제품 출시 전에 경쟁사 특허를 조사해 침해 위험을 확인하고 설계 변경안을 제안합니다." },
      { head: "특허 양수·실시권 취득", body: "필요한 특허가 없을 때 등록 특허의 양수나 실시권 취득을 검토합니다." },
    ],
  },
  en: {
    title: "Trials and disputes",
    lead: "From appeals against refusals to invalidity and infringement, we review the claims and evidence and respond.",
    items: [
      { head: "Appeals against refusal", body: "We review the grounds and file an appeal or a request for re-examination." },
      { head: "Invalidation trials", body: "We search for invalidating prior art, or defend your patent against a challenge." },
      { head: "Scope confirmation trials", body: "We seek a ruling on whether a product falls within the scope of a patent." },
      { head: "Infringement and warning letters", body: "We analyse infringement and prepare warning letters, replies and negotiation material." },
      { head: "Clearance and design-around", body: "Before launch, we check competitors’ patents for risk and propose design changes." },
      { head: "Acquiring rights", body: "Where you lack a patent, we consider buying a registered patent or taking a licence." },
    ],
  },
};

/* ------------------------------------------------------------------ 선행기술조사·특허맵 */

export const research: Record<Locale, Section & { work: Row[] }> = {
  ko: {
    title: "선행기술조사·특허맵",
    lead: "102개국 특허 원문을 기준으로 선행기술을 조사하고, 연구개발과 사업 전략에 쓸 수 있는 보고서를 제공합니다.",
    work: [
      { head: "선행기술조사", body: "요약·청구범위·상세한 설명에서 핵심 키워드를 뽑아 관련 특허를 찾고, 신규성과 진보성을 검토합니다." },
      { head: "핵심 특허 분석", body: "연구 주제와 직접 관련된 특허를 선별해 회피 방안과 권리 확보 방안을 정리합니다." },
      { head: "기술·시장 분석", body: "경쟁 출원인의 출원·인용 현황과 매출·소송 현황을 함께 분석합니다." },
      { head: "공개 특허 모니터링", body: "출원 후 18개월이 지나 공개되는 경쟁사 특허를 정기적으로 확인해 보고합니다." },
    ],
  },
  en: {
    title: "Prior art and patent maps",
    lead: "We search full patent texts from 102 countries and deliver reports for R&D and business planning.",
    work: [
      { head: "Prior art search", body: "We extract key terms from abstracts, claims and descriptions, and review novelty and inventive step." },
      { head: "Core patent analysis", body: "We select the patents closest to your research and set out design-around and acquisition options." },
      { head: "Technology and market", body: "We compare competitors’ filings and citations with their revenue and litigation." },
      { head: "Publication watch", body: "Applications are published after 18 months. We check competitors’ publications regularly and report." },
    ],
  },
};

export type LensKey = "macro" | "micro" | "tower" | "patrol";

export const mapIntro: Record<Locale, { title: string; body: string; usesLabel: string; uses: string[] }> = {
  ko: {
    title: "특허맵 분석 방식",
    body: "특정 분야의 국내외 특허와 출원 현황을 도표로 정리한 보고서입니다. 목적에 따라 네 가지 방식으로 분석합니다.",
    usesLabel: "활용 분야",
    uses: ["연구개발 주제 선정", "신제품 개발 전략", "시장 진입 전 분쟁 예방", "경쟁사 현황 분석"],
  },
  en: {
    title: "Types of patent map",
    body: "A report that charts domestic and foreign patents in a field. We use four types of analysis depending on the purpose.",
    usesLabel: "Used for",
    uses: ["Choosing R&D themes", "New product strategy", "Dispute prevention before market entry", "Competitor analysis"],
  },
};

export const lenses: Record<Locale, Array<{ key: LensKey; name: string; short: string; desc: string }>> = {
  ko: [
    { key: "macro", name: "Macro 분석", short: "출원 동향", desc: "출원인별·연도별 통계로 기술 분야 전체의 출원 동향을 파악합니다." },
    { key: "micro", name: "Micro 분석", short: "공백 기술", desc: "OS Matrix와 IP History로 기술 개발 단계와 아직 출원이 없는 영역을 확인합니다." },
    { key: "tower", name: "Tower 분석", short: "기술과 매출", desc: "자체 개발한 분석 방식으로 기술과 매출의 관계, 경쟁사 현황을 비교하고 회피 설계 방향을 정합니다." },
    { key: "patrol", name: "Patrol 서비스", short: "공개 특허 감시", desc: "경쟁사와 자사 사업에 관련된 공개 특허를 계속 확인하고 대응 방안을 제안합니다." },
  ],
  en: [
    { key: "macro", name: "Macro analysis", short: "Filing trends", desc: "Statistics by applicant and year show filing trends across a field." },
    { key: "micro", name: "Micro analysis", short: "Open areas", desc: "OS Matrix and IP History show development stages and areas with no filings yet." },
    { key: "tower", name: "Tower analysis", short: "Technology and revenue", desc: "Our in-house method relates technology to revenue, compares competitors and sets design-around options." },
    { key: "patrol", name: "Patrol service", short: "Publication watch", desc: "We keep checking published applications relevant to you and your competitors, and suggest responses." },
  ],
};

/* ------------------------------------------------------------------ 포트폴리오 관리 */

type GradesBlock = Extract<DetailBlock, { type: "grades" }>;

const gradesBlock = (locale: Locale): GradesBlock => {
  const found = businessDetails.ip[locale].blocks.find((b) => b.type === "grades");
  if (!found) throw new Error("ip grades block not found");
  return found as GradesBlock;
};

export const grades: Record<Locale, Section & { block: GradesBlock }> = {
  ko: {
    title: "특허 포트폴리오 관리",
    lead: "보유 특허를 기술 가치와 사업화 가능성에 따라 네 등급으로 나누고, 등급별로 출원과 유지 방침을 정합니다.",
    block: gradesBlock("ko"),
  },
  en: {
    title: "Portfolio management",
    lead: "We sort your patents into four grades by value and commercial potential, and set a filing and maintenance policy for each.",
    block: gradesBlock("en"),
  },
};

/* ------------------------------------------------------------------ 대학·연구기관 */

export const university: Record<Locale, Section & { items: Row[] }> = {
  ko: {
    title: "대학·연구기관",
    lead: "산학협력단과 연구자를 위한 출원·관리 전담 서비스입니다.",
    items: [
      { head: "기한 알림", body: "법정 마감일 1개월 전에 산학협력단 담당자에게 안내합니다." },
      { head: "방문 상담·교육", body: "변리사가 연구 현장을 찾아 출원 상담을 하고, 연구자 대상 교육을 진행합니다." },
      { head: "행정 지원", body: "전담 행정 인력을 배치하고 산학협력단 ERP 연동, 현황 보고, 비용 정산을 지원합니다." },
      { head: "IP-R&D 컨설팅", body: "발명 인터뷰로 보완할 기술 영역을 찾아 권리범위를 넓힐 방안을 제시합니다." },
      { head: "미활용 특허 정리", body: "5년 이상 활용하지 않은 특허의 유지 여부를 검토하고, 매각이나 포기로 유지 비용을 줄입니다." },
      { head: "정부 사업 대응", body: "RISE, 교원 기술개발 과제, 기술닥터 등 정부 지원사업의 신청과 수행을 지원합니다." },
    ],
  },
  en: {
    title: "Universities and institutes",
    lead: "A dedicated filing and management service for technology transfer offices and researchers.",
    items: [
      { head: "Deadline notices", body: "We notify the responsible staff one month before each statutory deadline." },
      { head: "On-site consultation", body: "Attorneys visit researchers for filing consultations and run training sessions." },
      { head: "Administrative support", body: "Dedicated staff, ERP integration, status reports and cost settlement." },
      { head: "IP-R&D consulting", body: "Inventor interviews identify gaps and ways to broaden the scope of protection." },
      { head: "Unused patents", body: "We review patents unused for five years or more, and cut costs through sale or abandonment." },
      { head: "Government programs", body: "Support for RISE, faculty R&D and technology doctor programs." },
    ],
  },
};

/* ------------------------------------------------------------------ 출원 절차 */

export type FlowIcon = "inbox" | "search" | "pen" | "stamp" | "graph";

export const filingFlow: Record<Locale, Array<{ title: string; body: string; icon: FlowIcon }>> = {
  ko: [
    { title: "기술 개요 접수", body: "발명의 개요와 공개 여부, 희망 일정을 확인합니다.", icon: "inbox" },
    { title: "선행기술조사", body: "관련 특허를 조사해 신규성과 진보성을 검토합니다.", icon: "search" },
    { title: "명세서 작성·출원", body: "발명자 상담 후 명세서와 청구항을 작성해 출원합니다.", icon: "pen" },
    { title: "심사 대응·등록", body: "의견서와 보정서로 심사에 대응하고 등록 절차를 진행합니다.", icon: "stamp" },
    { title: "사후 관리", body: "연차료와 기한을 관리하고 기술이전, IP금융을 연계합니다.", icon: "graph" },
  ],
  en: [
    { title: "Intake", body: "We confirm the outline, any disclosure and your timeline.", icon: "inbox" },
    { title: "Prior art search", body: "We search related patents and review novelty and inventive step.", icon: "search" },
    { title: "Drafting and filing", body: "After an inventor interview, we draft and file the application.", icon: "pen" },
    { title: "Prosecution and grant", body: "We answer office actions and complete registration.", icon: "stamp" },
    { title: "Maintenance", body: "We manage annuities and deadlines, and link to licensing and IP finance.", icon: "graph" },
  ],
};
