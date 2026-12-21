import type { Locale } from "./businesses";

/**
 * 산하 법인 상세 콘텐츠 원본 (v7). ip 블록은 drafts/v7/ip/content/practice.ts가 그대로 재사용하고, biz 블록은 독립 사이트 drafts/v7/biz/content/*로 옮겨 다시 썼다(화면에서는 쓰지 않는 참고본)
 *
 * 출처: 클라이언트 제공 자료 (2026-12 미팅 후 수령)
 * - 「미래연 Group 회사 소개서.pptx」 — 업무·서비스, 선행기술조사, 기술등급별 관리, 심사 트렌드,
 *   대학 전담 서비스, 기술마케팅, 연구소기업·기술이전 자금
 * - 「IP금융컨설팅의 자금 종류 202608.pptx」 — IP 금융 자금 5종
 *
 * 공개 사이트용으로 정리하면서 다음은 의도적으로 제외했다.
 * - 빈 양식(일반 개요·연혁·인력 현황 표), 특정 대학(호서대) 전용 협업안·사례
 * - "Confidential" 표기가 있는 내부 이미지, R&D 사업계획서 멘토링 평가표
 * - 수행 건수 등 대형 수치 강조(요구사항 3-3 수치 강조 지양)
 */

export type DetailCardItem = {
  title: string;
  body?: string;
  points?: string[];
};

export type DetailBlock =
  | {
      type: "cards";
      id: string;
      nav: string;
      kicker: string;
      title: string;
      lead?: string;
      columns?: 2 | 3;
      items: DetailCardItem[];
      chips?: { label: string; items: string[] };
      note?: string;
    }
  | {
      type: "steps";
      id: string;
      nav: string;
      kicker: string;
      title: string;
      lead?: string;
      items: Array<{ step: string; title: string; body?: string; points?: string[] }>;
      note?: string;
    }
  | {
      type: "grades";
      id: string;
      nav: string;
      kicker: string;
      title: string;
      lead?: string;
      items: Array<{
        grade: string;
        name: string;
        tag: string;
        points: Array<{ label: string; body: string }>;
      }>;
      note?: string;
    }
  | {
      type: "spotlight";
      id: string;
      nav: string;
      kicker: string;
      title: string;
      lead?: string;
      requirementsLabel: string;
      requirements: string[];
      benefits: Array<{ title: string; points: string[] }>;
      note?: string;
    };

export type BusinessDetail = {
  headline: string;
  lead: string;
  highlights: string[];
  blocks: DetailBlock[];
  cta: { title: string; body: string; button: string };
};

export type DetailSlug = "ip" | "biz";

export const detailUi: Record<
  Locale,
  {
    backGroup: string;
    consult: string;
    explore: string;
    otherTitle: string;
    groupHome: string;
    onThisPage: string;
  }
> = {
  ko: {
    backGroup: "미래연 그룹 홈",
    consult: "상담 문의하기",
    explore: "주요 업무 보기",
    otherTitle: "미래연 그룹의 다른 법인",
    groupHome: "그룹 홈으로",
    onThisPage: "페이지 목차",
  },
  en: {
    backGroup: "Mireyun Group",
    consult: "Request a Consultation",
    explore: "Explore Our Services",
    otherTitle: "Other Mireyun Group Entities",
    groupHome: "Group Home",
    onThisPage: "On this page",
  },
};

export const businessDetails: Record<DetailSlug, Record<Locale, BusinessDetail>> = {
  /* =====================================================================
     국제특허법률사무소 미래연
     ===================================================================== */
  ip: {
    ko: {
      headline: "사업을 지키는 권리, 사업화까지 내다보는 출원",
      lead: "특허는 안정된 사업을 위한 배타적 권리입니다. 국제특허법률사무소 미래연은 선행기술조사부터 명세서 작성, 등록 이후의 관리까지 기술이전과 사업화를 염두에 두고 설계합니다.",
      highlights: ["102개국 특허 데이터 기반 선행조사", "기술 등급별 맞춤 관리", "대학·연구기관 전담 서비스"],
      blocks: [
        {
          type: "cards",
          id: "research",
          nav: "선행기술조사",
          kicker: "PRIOR ART SEARCH",
          title: "출원 전, 데이터로 먼저 확인합니다",
          lead: "신규성과 진보성은 전 세계 공개 자료와 비교해 판단됩니다. 통계 수치만 보여 주는 조사가 아니라, 실제 출원 전략에 쓰이는 분석을 제공합니다.",
          columns: 3,
          items: [
            {
              title: "102개국 특허를 원문 기준으로",
              body: "요약·청구범위·상세한 설명에서 핵심 키워드를 도출해 유효 데이터를 추출합니다. 엑셀 데이터를 수작업으로 거를 때 생기는 부정확성을 줄여 원천 데이터의 정확도를 높입니다.",
            },
            {
              title: "핵심 특허 전략 분석",
              body: "기술 분야의 통계적 경향에 그치지 않고, 해당 연구와 직접 관련된 핵심 특허를 골라 회피·확보 전략을 세웁니다.",
            },
            {
              title: "기술·시장 매칭 분석",
              body: "경쟁 출원인의 특허 기술력(출원 건수·분류·인용)과 기업 규모(매출·소송 등)를 함께 놓고, 기술과 시장이 만나는 지점을 찾습니다. 기업 매출을 포함한 Revenue 분석까지 제공합니다.",
            },
          ],
        },
        {
          type: "cards",
          id: "filing",
          nav: "출원·명세서",
          kicker: "FILING & SPECIFICATION",
          title: "명세서의 품질은 출원 전 검토에서 정해집니다",
          lead: "출원명세서·보정서·의견서 작성은 물론 발명자 상담과 기술 평가, 사건 관리까지 한 팀이 책임집니다.",
          columns: 2,
          items: [
            {
              title: "발명자 상담과 사전 작업",
              points: [
                "발명자의 사업 의도·목적과 관련 기업 네트워크 확인",
                "논문 발표 현황 확인",
                "기술적 방향을 정한 뒤 명세서 작성",
              ],
            },
            {
              title: "출원 전 체크리스트",
              points: [
                "논문 발표 후 1년 이내라면 공지예외(신규성 의제) 주장",
                "정부 과제 성과물은 출원 기한과 사사(지원기관 표기) 확인",
                "동일 발명자의 기존 특허와 중복 여부 점검",
              ],
            },
            {
              title: "사업화를 고려한 명세서",
              points: [
                "기업이 바로 실시할 수 있도록 실시예를 충분히 보강",
                "자금 확보에 유리하도록 국가전략기술 용어를 발명의 명칭에 반영",
                "영문 요약·키워드를 다듬어 해외 기업·투자자 검색에 대응",
              ],
            },
            {
              title: "등록 이후까지",
              points: ["사건 관리와 법정 기한 관리", "IP-R&D 및 연구실(랩) 컨설팅", "기술이전·사업화 준비와 연계"],
            },
          ],
          chips: {
            label: "발명의 명칭에 반영하는 12대 국가전략기술",
            items: [
              "반도체·디스플레이",
              "이차전지",
              "첨단 모빌리티",
              "차세대 원자력",
              "첨단 바이오",
              "우주항공·해양",
              "수소",
              "사이버보안",
              "인공지능(AI)",
              "차세대 통신",
              "첨단 로봇",
              "양자기술",
            ],
          },
        },
        {
          type: "grades",
          id: "grades",
          nav: "등급별 관리",
          kicker: "PORTFOLIO MANAGEMENT",
          title: "모든 특허를 같은 방식으로 관리하지 않습니다",
          lead: "기술의 가치와 사업화 가능성에 따라 네 등급으로 나누어, 출원 전략과 유지 비용을 다르게 설계합니다.",
          items: [
            {
              grade: "S",
              name: "글로벌 수익 창출형",
              tag: "Strategic Asset",
              points: [
                { label: "출원 전략", body: "국내 출원과 동시에 미국·유럽·중국 등 PCT 및 개별국 진입을 권고합니다." },
                { label: "집중 관리", body: "개량 발명을 계속 엮어 가는 에버그리닝(Evergreening) 전략을 세웁니다." },
                { label: "수익화", body: "기술가치 평가 보고서를 작성하고 해외 기업 대상 라이선스 아웃을 추진합니다." },
              ],
            },
            {
              grade: "A",
              name: "조기 기술이전형",
              tag: "Commercial Asset",
              points: [
                { label: "출원 전략", body: "기업이 바로 활용할 수 있도록 실시예를 풍부하게 보강해 명세서를 작성합니다." },
                { label: "마케팅", body: "등록 전이라도 기술소개서(SMK)를 만들어 수요 기업과 매칭합니다." },
                { label: "권리화", body: "우선심사로 권리를 빠르게 확정하고 기술료 협상에 들어갑니다." },
              ],
            },
            {
              grade: "B",
              name: "기술 축적·방어형",
              tag: "Defensive Asset",
              points: [
                { label: "출원 전략", body: "국내 위주로 권리를 확보하고, 시장 변화에 따라 해외 진입을 결정합니다(Wait & See)." },
                { label: "유지 관리", body: "3~5년 주기로 기술 동향을 다시 검토하고, 실익이 없으면 권리를 정리해 관납료를 줄입니다." },
              ],
            },
            {
              grade: "C",
              name: "효율화 대상",
              tag: "Low-priority Asset",
              points: [
                { label: "출원 전략", body: "등록 가능성을 확인하는 수준으로 비용을 최소화합니다." },
                { label: "조치", body: "일정 기간(예: 3년) 안에 이전 성과가 없으면 연구자 양도나 소멸로 유지비 부담을 덜어 냅니다." },
              ],
            },
          ],
          note: "등급 판정과 함께 해외 출원 여부 검토, 유지·포기(Drop) 컨설팅을 제공합니다.",
        },
        {
          type: "cards",
          id: "trends",
          nav: "심사 트렌드",
          kicker: "EXAMINATION TRENDS",
          title: "달라진 심사 기준에 맞춰 설계합니다",
          lead: "해외 진출이 잦은 전기·전자·AI 분야를 중심으로, 최신 심사 기준을 명세서와 청구항에 반영합니다.",
          columns: 3,
          items: [
            {
              title: "글로벌 분쟁에 대비한 청구항 설계",
              body: "미국(USPTO)·유럽(EPO)의 최신 심사 가이드라인과 AI 특허 적격성 기준을 반영한 패밀리 특허와 다중 청구항으로 해외 거절 위험을 줄이고 방어력을 높입니다.",
            },
            {
              title: "첨단기술 우선심사 활용",
              body: "AI·반도체·이차전지 등 국가 첨단전략산업은 우선심사 대상이 넓어졌습니다. 제도를 적극 활용해 심사 대기 기간을 크게 줄이고 핵심 IP를 조기에 권리화합니다.",
            },
            {
              title: "피지컬 AI의 기술적 수단성 입증",
              body: "AI와 하드웨어가 결합된 발명은 심사가 엄격해졌습니다. 하드웨어 제어·구동과 알고리즘의 결합을 분명히 기재해 '추상적 아이디어'라는 거절 사유를 미리 막습니다.",
            },
          ],
        },
        {
          type: "cards",
          id: "university",
          nav: "대학·연구기관",
          kicker: "FOR UNIVERSITIES & INSTITUTES",
          title: "산학협력단의 행정 부담까지 함께 덜어 드립니다",
          lead: "저희는 '대리인'이 아닌 '사업 파트너'입니다. 출원부터 기술이전·사업화까지 대학과 연구기관의 성과를 함께 만듭니다.",
          columns: 3,
          items: [
            {
              title: "Early-Bird 기한 알림",
              body: "법정 마감일 1개월 전에 미리 알려 드려 산학협력단 담당자의 기한 관리 부담을 줄입니다.",
            },
            {
              title: "찾아가는 변리사",
              body: "Office Hour를 운영해 연구자의 출원 상담과 민원을 현장에서 해결하고, 연구자 대상 교육으로 우수 발명을 일찍 발굴합니다.",
            },
            {
              title: "행정 협조 체계",
              body: "전담 행정 인력 배치, 산학협력단 ERP 연동과 데이터 관리, 스마트 리포팅, 유연한 비용 정산을 지원합니다.",
            },
            {
              title: "IP-R&D 밀착 컨설팅",
              body: "발명 인터뷰로 기술의 빈 영역을 분석해, 권리 범위를 넓힐 수 있는 보완 방향을 제시합니다.",
            },
            {
              title: "미활용 특허 Exit 컨설팅",
              body: "5년 이상 활용되지 않은 특허 가운데 유지 가치가 낮은 특허를 골라 공동 마켓 등으로 기술 판매를 추진하고 유지 비용을 줄입니다.",
            },
            {
              title: "정책·국책사업 대응",
              body: "RISE(지역혁신중심 대학지원체계) 등 대형 정부 사업과 교원 기술개발 과제, 기술닥터, All-Set 사업 대응을 지원합니다.",
            },
          ],
        },
      ],
      cta: {
        title: "출원·특허 상담",
        body: "기술 내용과 일정을 알려 주시면 담당 변리사가 검토한 뒤 연락드립니다.",
        button: "상담 문의하기",
      },
    },
    en: {
      headline: "Rights that protect the business, filings built for commercialization",
      lead: "A patent is an exclusive right that keeps a business secure. From prior art search to drafting and post-grant management, Mireyun International Patent & Law Firm designs every filing with licensing and commercialization in mind.",
      highlights: ["Prior art search across 102 countries", "Grade-based portfolio management", "Dedicated service for universities & institutes"],
      blocks: [
        {
          type: "cards",
          id: "research",
          nav: "Prior Art",
          kicker: "PRIOR ART SEARCH",
          title: "Check the data before you file",
          lead: "Novelty and inventive step are judged against public disclosures worldwide. We deliver analysis you can build a filing strategy on — not just statistics.",
          columns: 3,
          items: [
            {
              title: "102 countries, read at the source",
              body: "Key terms are drawn from abstracts, claims, and detailed descriptions to extract valid records, removing the inaccuracy of manually filtering spreadsheet exports.",
            },
            {
              title: "Core patent strategy",
              body: "Beyond field-level trends, we single out the core patents most relevant to your research and plan design-around and acquisition strategies.",
            },
            {
              title: "Technology–market matching",
              body: "Competitors’ technical strength (filings, classes, citations) is mapped against company scale (revenue, litigation) to locate where technology meets market — including revenue analysis.",
            },
          ],
        },
        {
          type: "cards",
          id: "filing",
          nav: "Filing",
          kicker: "FILING & SPECIFICATION",
          title: "Specification quality is decided before filing",
          lead: "One team handles specifications, amendments, and responses, together with inventor interviews, technical assessment, and docket management.",
          columns: 2,
          items: [
            {
              title: "Inventor interview & groundwork",
              points: [
                "Confirm the inventor’s business intent and industry network",
                "Review publication history",
                "Set the technical direction before drafting",
              ],
            },
            {
              title: "Pre-filing checklist",
              points: [
                "Claim the grace period if published within the past year",
                "Confirm deadlines and funding acknowledgements for government projects",
                "Check overlap with the same inventor’s existing patents",
              ],
            },
            {
              title: "Drafted for commercialization",
              points: [
                "Rich embodiments so companies can practice the invention right away",
                "National strategic technology terms reflected in the title",
                "Refined English abstracts and keywords for global search",
              ],
            },
            {
              title: "Beyond registration",
              points: ["Docket and statutory deadline management", "IP-R&D and lab consulting", "Linked preparation for licensing and commercialization"],
            },
          ],
          chips: {
            label: "Korea’s 12 national strategic technologies reflected in titles",
            items: [
              "Semiconductors & Displays",
              "Secondary Batteries",
              "Advanced Mobility",
              "Next-gen Nuclear",
              "Advanced Bio",
              "Aerospace & Ocean",
              "Hydrogen",
              "Cybersecurity",
              "Artificial Intelligence",
              "Next-gen Communications",
              "Advanced Robotics",
              "Quantum",
            ],
          },
        },
        {
          type: "grades",
          id: "grades",
          nav: "Portfolio",
          kicker: "PORTFOLIO MANAGEMENT",
          title: "Not every patent should be managed the same way",
          lead: "We sort technologies into four grades by value and commercial potential, tailoring filing strategy and maintenance cost to each.",
          items: [
            {
              grade: "S",
              name: "Global revenue generator",
              tag: "Strategic Asset",
              points: [
                { label: "Filing", body: "File domestically and enter the US, Europe, China and others via PCT or direct filings." },
                { label: "Care", body: "Build an evergreening strategy that keeps adding improvement inventions." },
                { label: "Monetization", body: "Prepare a technology valuation report and pursue out-licensing to global companies." },
              ],
            },
            {
              grade: "A",
              name: "Early technology transfer",
              tag: "Commercial Asset",
              points: [
                { label: "Filing", body: "Draft with rich embodiments so companies can adopt the technology immediately." },
                { label: "Marketing", body: "Prepare a technology summary (SMK) before grant and match target companies." },
                { label: "Prosecution", body: "Use accelerated examination to secure rights quickly and negotiate royalties." },
              ],
            },
            {
              grade: "B",
              name: "Accumulation & defense",
              tag: "Defensive Asset",
              points: [
                { label: "Filing", body: "Secure domestic rights first and decide on foreign entry as markets change (wait & see)." },
                { label: "Maintenance", body: "Review technology trends every 3–5 years and drop rights with no practical value to save fees." },
              ],
            },
            {
              grade: "C",
              name: "Efficiency review",
              tag: "Low-priority Asset",
              points: [
                { label: "Filing", body: "Keep costs minimal, at the level of confirming registrability." },
                { label: "Action", body: "If no transfer results within a set period (e.g. 3 years), assign to the researcher or let lapse." },
              ],
            },
          ],
          note: "Grading comes with a review of foreign filing and maintain-or-drop consulting.",
        },
        {
          type: "cards",
          id: "trends",
          nav: "Trends",
          kicker: "EXAMINATION TRENDS",
          title: "Drafted for today’s examination standards",
          lead: "Especially in export-heavy electrical, electronics, and AI fields, we build the latest examination standards into specifications and claims.",
          columns: 3,
          items: [
            {
              title: "Claims ready for global disputes",
              body: "Patent families and multi-tier claims reflecting current USPTO and EPO guidelines — including AI eligibility — reduce foreign rejection risk and strengthen defense.",
            },
            {
              title: "Accelerated examination for advanced tech",
              body: "Priority examination now covers more national strategic industries such as AI, semiconductors, and batteries. We use it to cut waiting time and secure core IP early.",
            },
            {
              title: "Technical character for physical AI",
              body: "Inventions combining AI with hardware face stricter review. We clearly describe hardware control and its link to the algorithm to pre-empt ‘abstract idea’ rejections.",
            },
          ],
        },
        {
          type: "cards",
          id: "university",
          nav: "Universities",
          kicker: "FOR UNIVERSITIES & INSTITUTES",
          title: "Easing the administrative load of tech transfer offices",
          lead: "We are a business partner, not just an agent — building outcomes with universities and institutes from filing to licensing and commercialization.",
          columns: 3,
          items: [
            {
              title: "Early-bird deadline alerts",
              body: "Reminders one month before statutory deadlines reduce the burden on tech transfer office staff.",
            },
            {
              title: "On-site patent attorney",
              body: "Regular office hours resolve researchers’ filing questions on site, and researcher training surfaces promising inventions early.",
            },
            {
              title: "Administrative support",
              body: "Dedicated administrative staff, ERP integration and data management, smart reporting, and flexible cost settlement.",
            },
            {
              title: "IP-R&D consulting",
              body: "Inventor interviews map the gaps around a technology and suggest how to broaden the scope of protection.",
            },
            {
              title: "Exit consulting for idle patents",
              body: "Patents unused for five years or more with low maintenance value are selected for sale through joint technology markets, cutting maintenance costs.",
            },
            {
              title: "Policy & national programs",
              body: "Support for large government programs such as RISE, faculty technology development projects, Tech Doctor, and All-Set.",
            },
          ],
        },
      ],
      cta: {
        title: "Patent consultation",
        body: "Share your technology and timeline, and the responsible patent attorney will review and get back to you.",
        button: "Request a Consultation",
      },
    },
  },

  /* =====================================================================
     ㈜솔투미래연
     ===================================================================== */
  biz: {
    ko: {
      headline: "권리가 자금이 되도록",
      lead: "㈜솔투미래연은 특허를 근거로 사업화 자금과 절세 혜택을 연결합니다. 사업화 방향 설정부터 연구소기업 설립, 정부·금융 자금 확보, 수요 기업 발굴까지 함께합니다.",
      highlights: ["IP 금융 · 정부 자금 연계", "연구소기업 설립 지원", "기술마케팅 · 수요 기업 발굴"],
      blocks: [
        {
          type: "steps",
          id: "funding",
          nav: "IP 금융",
          kicker: "IP FINANCE",
          title: "기업 단계에 맞는 다섯 가지 자금",
          lead: "기술과 특허를 근거로 받을 수 있는 자금은 성격과 요건이 모두 다릅니다. 기업의 회계·신용·기술 현황을 먼저 확인하고, 맞는 순서로 연결합니다.",
          items: [
            {
              step: "01",
              title: "정부기관 대출·보증",
              body: "기술·신용 보증과 정책자금을 활용한 융자입니다.",
              points: ["기술보증기금 · 신용보증기금", "신용보증재단 · 농림수산업자신용보증기금", "중소벤처기업진흥공단 · 금융권"],
            },
            {
              step: "02",
              title: "일반 투자 (국내외)",
              body: "회계 건전성과 기술력을 근거로 국내외 투자를 유치합니다.",
            },
            {
              step: "03",
              title: "보조금",
              body: "지방정부·대학 등 주관기관을 통해 지원되는 자금으로, 일반 출연자금보다 절차가 간단합니다. 보통 1억 원 미만 규모입니다.",
            },
            {
              step: "04",
              title: "투자연계 사업",
              body: "매칭 펀드(Matching Fund) 방식으로 투자를 먼저 받고, 이를 근거로 정부 자금을 신청합니다.",
            },
            {
              step: "05",
              title: "출연자금",
              body: "산업통상부·중소벤처기업부·농림축산식품부·해양수산부·환경부·과학기술정보통신부 등 중앙정부의 R&D 자금입니다. 전액 출연과 매칭 출연(기술료) 방식이 있습니다.",
            },
          ],
        },
        {
          type: "steps",
          id: "transfer",
          nav: "기술이전 자금",
          kicker: "TECH TRANSFER FINANCE",
          title: "기술이전으로 여는 자금 로드맵",
          lead: "기술이전을 전제로 하는 정부 자금이 있습니다. 수요를 기다리지 않고, 사업화 자금과 연계해 기술이전이 일어나도록 설계합니다.",
          items: [
            {
              step: "A",
              title: "시드 머니 (운영자금)",
              points: ["기술보증기금 기술혁신센터의 기술이전 사업화 자금", "부채비율 등 회계·신용·이력·기술 요건 사전 확인"],
            },
            {
              step: "B",
              title: "인증",
              points: ["연구소기업", "기업부설연구소 · 연구개발전담부서", "벤처 · 이노비즈 · 메인비즈"],
            },
            {
              step: "C",
              title: "정부 출연자금",
              points: ["R&BD (Research & Business Development)", "R&D 과제"],
            },
            {
              step: "D",
              title: "시설자금 · 투자",
              points: ["시설자금 (출연·협동화 자금 등)", "국내외 투자 (TIPS, 크라우드펀딩 등)"],
            },
          ],
          note: "기술보증기금 기술혁신센터(경기·서울동부·서울서부·인천·대덕)와 협력해, 이전받은 기술을 사업화하는 데 필요한 자금(융자)을 연결합니다.",
        },
        {
          type: "spotlight",
          id: "research-company",
          nav: "연구소기업",
          kicker: "RESEARCH INSTITUTE COMPANY",
          title: "자금과 절세를 함께 해결하는 연구소기업",
          lead: "연구소기업은 과학기술정보통신부의 인증 제도입니다. 대학이나 정부출연연구기관의 기술을 이전받아 설립하며, 학교와 기술이전으로 맺어지는 자회사형 산학협력의 기회가 됩니다.",
          requirementsLabel: "설립 요건",
          requirements: [
            "연구기관(대학·정부출연연구기관)으로부터 기술 이전",
            "연구기관이 지분 10% 이상 보유",
            "본사를 연구개발특구(5대 특구 또는 강소특구)에 둘 것",
          ],
          benefits: [
            {
              title: "절세",
              points: ["법인세 3년 100% · 이후 2년 50% 감면", "재산세 7년 100% · 이후 3년 50% 감면", "본사 지역 토지 등록세·취득세 면제"],
            },
            {
              title: "안정된 연구진",
              points: ["기술이전에 참여한 교수와 실험실 석·박사 연구 인력 지원"],
            },
            {
              title: "기업가치 증대",
              points: ["연구기관의 지분 참여가 투자의 의미를 가져 기업가치가 높아짐"],
            },
            {
              title: "자금 확보",
              points: ["일반 R&D보다 경쟁률이 낮은 연구소기업 전용 자금", "특구 지역 자금 · 액셀러레이터 지원", "출자기관(대학·연구소)의 지원"],
            },
          ],
          note: "벤처기업의 7년 기한과 관계없이 절세 혜택을 유지할 수 있고, 정부 출연 과제의 높은 경쟁률·제안서 협의·결과물 협업 부담을 줄일 수 있습니다.",
        },
        {
          type: "cards",
          id: "marketing",
          nav: "기술마케팅",
          kicker: "TECHNOLOGY MARKETING",
          title: "기술이 필요한 기업을 먼저 찾아갑니다",
          lead: "특허 한 건을 알리는 데서 그치지 않고, 기업이 바로 사업화할 수 있는 형태로 기술을 묶어 제안합니다.",
          columns: 3,
          items: [
            {
              title: "수요자 중심 기술 패키징",
              body: "유사·보완 기술을 묶어 기업이 곧바로 사업화할 수 있는 기술 포트폴리오를 구성합니다.",
            },
            {
              title: "먼저 찾아가는 제안",
              body: "문의를 기다리지 않고, 특허 빅데이터 분석으로 그 기술이 가장 필요한 경쟁사·전방산업 기업을 찾아 먼저 제안합니다.",
            },
            {
              title: "기업 맞춤형 가치 제안",
              body: "어려운 기술 원리보다 '비용을 얼마나 줄이는가', '어떤 시장을 여는가'를 중심으로 설명합니다.",
            },
            {
              title: "발명자 인터뷰 · 기술소개서(SMK)",
              body: "논문 수준의 기술을 산업계 언어로 옮기고, 인포그래픽과 적용 분야가 담긴 마케팅용 기술소개서를 제작합니다.",
            },
            {
              title: "인용·공급망 분석",
              body: "특허를 인용하거나 유사 기술을 출원 중인 기업, 완제품 업체의 협력사·경쟁사를 분석해 잠재 수요처를 넓힙니다.",
            },
            {
              title: "온·오프라인 하이브리드",
              body: "기술을 분류별로 정리해 기업 데이터와 매칭하고, 국가기술은행(NTB)·연구산업 지원포털 등에 등록합니다.",
            },
          ],
        },
        {
          type: "cards",
          id: "programs",
          nav: "산학 과제",
          kicker: "INDUSTRY–ACADEMIA PROGRAMS",
          title: "산학협력 과제와 함께 진행합니다",
          lead: "산학협력단과 협력해 기술 개발에서 기술이전·창업까지 이어지는 정부 과제를 연계합니다.",
          columns: 3,
          items: [
            { title: "교원 기술개발 과제", body: "개발 후 대학이 특허를 출원하고 관련 기업으로 기술을 이전합니다." },
            { title: "기술닥터", body: "교원이 기업에 기술 자문을 한 뒤 공동 개발로 이어 갑니다." },
            { title: "캡스톤 디자인", body: "학생들과의 기술 개발을 기업 과제와 연계합니다." },
            { title: "All-Set 사업", body: "대학 기술 기반의 사업화 지원 사업에 함께 대응합니다." },
            { title: "교원 창업 (Spin-off)", body: "교수의 연구 성과를 기반으로 한 창업을 지원합니다." },
            { title: "사업화 컨설팅", body: "사업화 방향 설정, 기술·시장 조사, 연구소기업 설립까지 이어서 지원합니다." },
          ],
        },
      ],
      cta: {
        title: "사업화·자금 상담",
        body: "보유 기술과 기업 현황을 알려 주시면 맞는 자금과 사업화 경로를 함께 검토합니다.",
        button: "상담 문의하기",
      },
    },
    en: {
      headline: "Turning rights into capital",
      lead: "Sol2 Mireyun connects patents to commercialization funding and tax benefits — from setting the commercialization direction to founding research institute companies, securing public and financial capital, and finding buyers.",
      highlights: ["IP finance & public funding", "Research institute company setup", "Technology marketing & buyer discovery"],
      blocks: [
        {
          type: "steps",
          id: "funding",
          nav: "IP Finance",
          kicker: "IP FINANCE",
          title: "Five types of capital for every stage",
          lead: "Funding backed by technology and patents varies widely in nature and requirements. We review your accounts, credit, and technology first, then connect them in the right order.",
          items: [
            {
              step: "01",
              title: "Public loans & guarantees",
              body: "Loans using technology and credit guarantees and policy funds.",
              points: ["KOTEC · KODIT", "Regional Credit Guarantee Foundations · Agricultural Credit Guarantee Fund", "KOSMES · commercial banks"],
            },
            {
              step: "02",
              title: "Private investment",
              body: "Domestic and international investment based on sound accounts and technology.",
            },
            {
              step: "03",
              title: "Grants",
              body: "Funds delivered through local governments or universities, with simpler procedures than central R&D funding — typically under KRW 100 million.",
            },
            {
              step: "04",
              title: "Investment-linked programs",
              body: "Raise investment first on a matching-fund basis, then apply for government funding on that basis.",
            },
            {
              step: "05",
              title: "Government R&D funding",
              body: "R&D funding from central ministries including trade & industry, SMEs, agriculture, oceans, environment, and science & ICT — as full or matching (royalty-based) contributions.",
            },
          ],
        },
        {
          type: "steps",
          id: "transfer",
          nav: "Transfer Finance",
          kicker: "TECH TRANSFER FINANCE",
          title: "A funding roadmap opened by technology transfer",
          lead: "Some public funds require technology transfer as a precondition. Rather than waiting for demand, we design transfers tied to commercialization funding.",
          items: [
            {
              step: "A",
              title: "Seed money (operating funds)",
              points: ["Tech transfer commercialization funds from KOTEC Technology Innovation Centers", "Advance check of accounting, credit, history, and technology requirements"],
            },
            {
              step: "B",
              title: "Certifications",
              points: ["Research institute company", "Corporate R&D center · dedicated R&D unit", "Venture · Inno-Biz · Main-Biz"],
            },
            {
              step: "C",
              title: "Government R&D funding",
              points: ["R&BD (Research & Business Development)", "R&D projects"],
            },
            {
              step: "D",
              title: "Facilities & investment",
              points: ["Facility funds (contribution and cooperative funds)", "Domestic and global investment (TIPS, crowdfunding)"],
            },
          ],
          note: "Working with KOTEC Technology Innovation Centers (Gyeonggi, Seoul East, Seoul West, Incheon, Daedeok), we connect the loans needed to commercialize transferred technology.",
        },
        {
          type: "spotlight",
          id: "research-company",
          nav: "Research Company",
          kicker: "RESEARCH INSTITUTE COMPANY",
          title: "Funding and tax savings, solved together",
          lead: "A research institute company is a certification by the Ministry of Science and ICT. Founded on technology transferred from a university or government research institute, it opens a subsidiary-style path for industry–academia collaboration.",
          requirementsLabel: "Requirements",
          requirements: [
            "Technology transferred from a university or government research institute",
            "The institute holds at least 10% of shares",
            "Headquarters located in an R&D Special Zone",
          ],
          benefits: [
            {
              title: "Tax savings",
              points: ["Corporate tax: 100% for 3 years, then 50% for 2 years", "Property tax: 100% for 7 years, then 50% for 3 years", "Registration and acquisition tax exemptions"],
            },
            {
              title: "Stable research team",
              points: ["Support from participating professors and graduate researchers"],
            },
            {
              title: "Higher enterprise value",
              points: ["Institutional equity signals investment and raises company value"],
            },
            {
              title: "Easier funding",
              points: ["Dedicated R&D funds with lower competition", "Special zone funds and accelerator support", "Support from the investing institution"],
            },
          ],
          note: "Tax benefits continue regardless of the 7-year venture limit, while easing the competition, proposal, and deliverable burdens of government R&D projects.",
        },
        {
          type: "cards",
          id: "marketing",
          nav: "Marketing",
          kicker: "TECHNOLOGY MARKETING",
          title: "We find the companies that need the technology",
          lead: "Instead of promoting a single patent, we package technologies so companies can commercialize them right away.",
          columns: 3,
          items: [
            {
              title: "Demand-driven packaging",
              body: "Similar and complementary technologies are bundled into a portfolio ready for immediate commercialization.",
            },
            {
              title: "Active outreach",
              body: "Using patent big data, we identify competitors and downstream companies that need the technology most and approach them first.",
            },
            {
              title: "Tailored value proposals",
              body: "We focus on how much cost a technology saves and which market it opens — not on its complex principles.",
            },
            {
              title: "Inventor interviews & SMK",
              body: "Research-level technology is translated into industry language, with marketing summaries featuring infographics and use cases.",
            },
            {
              title: "Citation & supply-chain analysis",
              body: "Companies citing the patent or filing similar technology, plus suppliers and rivals of end-product makers, widen the pool of potential buyers.",
            },
            {
              title: "Hybrid marketing",
              body: "Technologies are classified and matched with company data, then listed on the National Technology Bank (NTB) and research support portals.",
            },
          ],
        },
        {
          type: "cards",
          id: "programs",
          nav: "Programs",
          kicker: "INDUSTRY–ACADEMIA PROGRAMS",
          title: "Delivered alongside industry–academia programs",
          lead: "Together with university tech transfer offices, we link government programs that run from development through transfer and startups.",
          columns: 3,
          items: [
            { title: "Faculty R&D projects", body: "Universities file patents after development and transfer them to related companies." },
            { title: "Tech Doctor", body: "Faculty advise companies, leading to joint development." },
            { title: "Capstone design", body: "Student technology development linked to company projects." },
            { title: "All-Set program", body: "Joint response to commercialization programs based on university technology." },
            { title: "Faculty spin-offs", body: "Support for startups built on professors’ research outcomes." },
            { title: "Commercialization consulting", body: "From setting direction and market research to founding a research institute company." },
          ],
        },
      ],
      cta: {
        title: "Commercialization & funding consultation",
        body: "Tell us about your technology and company, and we will review the right funding and commercialization path with you.",
        button: "Request a Consultation",
      },
    },
  },
};
