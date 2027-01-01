// 회사 기본 정보 — 기존 사이트(sol2mireyun.com)에서 옮겨 왔다. 연락처는 환경 변수에서 읽는다.

export const site = {
  name: "미래연 그룹",
  nameEn: "SOL2 MIREYUN",
  url: "https://sol2mireyun.com",
  tagline: "무기가 되는 특허, 돈이 되는 기술.",
  description:
    "특허를 설계하고 TIPS·정책자금·투자까지 연결하는 IP 금융 전문기관 미래연 그룹입니다. 지식재산 권리화, 기술이전·거래, 기술사업화 컨설팅, IP 기반 자금·경영 전략을 한 팀이 제공합니다.",
  copyright: "COPYRIGHT © 2026 SOL2MIREYUN. ALL RIGHTS RESERVED.",
} as const;

type Contact = {
  phone: string;
  phoneHref: string;
  fax: string;
  email: string;
  emailHref: string;
  address: string;
  addressEn: string;
  mapHref: string | null;
  masked: boolean;
};

/**
 * 저장소가 공개 상태라 실제 연락처는 코드에 적지 않고 환경 변수에서 읽는다(로컬은 `.env.local`, 이름은 `.env.example`).
 * 값이 하나라도 비어 있거나 공개 시안 빌드(NEXT_PUBLIC_MASK_CONTACT=1)면 가린 값을 쓴다.
 * NEXT_PUBLIC_ 값은 빌드 때 글자 그대로 바뀌므로 `process.env.이름`을 줄여 쓰거나 반복문으로 읽지 말 것.
 */
const real = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  fax: process.env.NEXT_PUBLIC_CONTACT_FAX || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
  addressEn: process.env.NEXT_PUBLIC_CONTACT_ADDRESS_EN || "",
  mapQuery: process.env.NEXT_PUBLIC_CONTACT_MAP_QUERY || "",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\D/g, "")}`;

export const contact: Contact =
  process.env.NEXT_PUBLIC_MASK_CONTACT === "1" || Object.values(real).some((v) => !v)
    ? {
        phone: "02-558-****",
        phoneHref: "#contact",
        fax: "0504-461-****",
        email: "ma********@gmail.com",
        emailHref: "#contact",
        address: "서울특별시 서초구 ○○동 ○○빌딩",
        addressEn: "Seocho-gu, Seoul, Korea",
        mapHref: null,
        masked: true,
      }
    : {
        phone: real.phone,
        phoneHref: telHref(real.phone),
        fax: real.fax,
        email: real.email,
        emailHref: `mailto:${real.email}`,
        address: real.address,
        addressEn: real.addressEn,
        mapHref: "https://map.naver.com/p/search/" + encodeURIComponent(real.mapQuery),
        masked: false,
      };

/** 검색엔진용(JSON-LD) 연락처 — 가린 상태에서는 넣지 않는다. 주소 형식: "(우편번호) 시도 시군구 나머지" */
const [, postalCode, addressRegion, addressLocality, streetAddress] = contact.address.match(/^\((\d{5})\)\s+(\S+)\s+(\S+)\s+(.+)$/) ?? [];
export const contactJsonLd = contact.masked
  ? {}
  : {
      telephone: `+82-${contact.phone.slice(1)}`,
      faxNumber: `+82-${contact.fax.slice(1)}`,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: streetAddress ?? contact.address,
        addressLocality,
        postalCode,
        addressRegion,
        addressCountry: "KR",
      },
    };

export const entities = [
  {
    code: "10",
    name: "국제특허법률사무소 미래연",
    role: "권리화",
    desc: "특허·실용신안·디자인 등 지식재산의 권리화와 국내외 출원·분쟁 대응을 전문으로 합니다.",
  },
  {
    code: "20",
    name: "㈜ 솔투미래연",
    role: "사업화 · 금융",
    desc: "기술의 정비로 기업 가치를 증대시키고, IP를 근거로 한 사업화·자금확보·투자 전략을 컨설팅합니다.",
  },
  {
    code: "30",
    name: "(사)꿈을 키우는 세상",
    role: "사회공헌",
    desc: "다음 세대의 꿈을 키우는 사회공헌 활동으로 그룹의 가치를 사회와 나눕니다.",
  },
] as const;

/** 지정 · 선정 이력 (기존 사이트 첫 화면) */
export const credentials = [
  { kind: "지정", text: "산업통상부 지정 기술거래기관" },
  { kind: "지정", text: "중소벤처기업부 · 기술보증기금 민간기술거래기관" },
  { kind: "선정", text: "KIAT IP사업화 컨설팅 협력업체" },
  { kind: "자문", text: "금융기관 기술이전 자문기관" },
] as const;

/** 섹션 목록 — 내비게이션과 헤더의 현재 위치 표시에 함께 쓴다 */
export const sections = [
  { id: "top", no: "0001", label: "Overview", nav: null },
  { id: "group", no: "0002", label: "미래연 그룹", nav: "그룹 소개" },
  { id: "expertise", no: "0002-2", label: "전문 인력", nav: null },
  { id: "services", no: "0003", label: "서비스", nav: "서비스" },
  { id: "value", no: "0004", label: "Invention to Value", nav: "가치 설계" },
  { id: "process", no: "0005", label: "사업화 로드맵", nav: "사업화 프로세스" },
  { id: "report", no: "0006", label: "전략 보고서", nav: "전략 보고서" },
  { id: "results", no: "0007", label: "수행 실적", nav: "실적" },
  { id: "ceo", no: "0008", label: "대표 변리사", nav: "대표 변리사" },
  { id: "contact", no: "0009", label: "상담 문의", nav: null },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const navItems = sections.filter((s) => s.nav !== null) as Array<{
  id: SectionId;
  no: string;
  label: string;
  nav: string;
}>;
