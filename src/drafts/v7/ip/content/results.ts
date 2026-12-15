/**
 * 수행 실적 — 기존 사이트(sol2mireyun.com) "Result Table" 72건 (`src/content/results.source.json`과 같은 목록)
 *
 * - 원본은 그룹(특허법률사무소 · 솔투미래연) 공동 실적으로 법인별 구분이 없다 → 클라이언트 확인 필요.
 * - `field`(기술 분야)는 이 사이트에서 분류한 값. 원문 오탈자 2건("치원격" → "원격", "PCV" → "PVC")만 바로잡음.
 * - 새 실적은 해당 분류 배열 **맨 위**에 추가하면 페이지에 자동 반영된다.
 * - 요구사항 3-3: 건수는 크게 강조하지 않는다(필터 옆 작은 숫자로만).
 */
import type { Locale } from "../i18n";

export type ResultCat = "ip" | "design" | "map";
export type FieldKey =
  | "semi"
  | "photonics"
  | "ict"
  | "software"
  | "mobility"
  | "bio"
  | "material"
  | "machine"
  | "energy"
  | "living"
  | "multi";

export const resultCats: Record<ResultCat, Record<Locale, { title: string; desc: string }>> = {
  ip: {
    ko: { title: "IP 컨설팅", desc: "국가 R&D 과제와 기업 기술의 권리화 · IP 전략" },
    en: { title: "IP consulting", desc: "IP strategy for national R&D projects and corporate technologies" },
  },
  design: {
    ko: { title: "기술설계 · 사업화 컨설팅", desc: "제품 기술의 권리 설계와 사업화 방향" },
    en: { title: "Tech design & commercialization", desc: "Rights design and commercialization paths for products" },
  },
  map: {
    ko: { title: "특허맵 · 기술조사", desc: "특허맵, 수요조사, 기술 동향 · 신사업 분석" },
    en: { title: "Patent maps & research", desc: "Patent maps, demand surveys, trend and new-business analysis" },
  },
};

export const fields: Record<FieldKey, Record<Locale, string>> = {
  semi: { ko: "반도체 · 전자부품", en: "Semiconductors & components" },
  photonics: { ko: "디스플레이 · 광", en: "Displays & photonics" },
  ict: { ko: "ICT · 통신 · IoT", en: "ICT, telecom & IoT" },
  software: { ko: "소프트웨어 · 데이터", en: "Software & data" },
  mobility: { ko: "모빌리티", en: "Mobility" },
  bio: { ko: "바이오 · 의료 · 식품", en: "Bio, medical & food" },
  material: { ko: "소재 · 화학", en: "Materials & chemistry" },
  machine: { ko: "기계 · 장비", en: "Machinery & equipment" },
  energy: { ko: "에너지 · 환경", en: "Energy & environment" },
  living: { ko: "생활 · 문화", en: "Lifestyle & culture" },
  multi: { ko: "복합 · 전략", en: "Cross-sector strategy" },
};

export type ResultItem = { cat: ResultCat; field: FieldKey; ko: string; en: string };

export const results: ResultItem[] = [
  /* ---------- IP 컨설팅 (37) ---------- */
  { cat: "ip", field: "ict", ko: "IoT 기반 스마트 연근해 상 종합 감시 시스템 개발", en: "IoT-based integrated surveillance system for coastal waters" },
  { cat: "ip", field: "software", ko: "클라우드 기반 전자문서의 장기보존을 위한 시스템 개발", en: "Cloud system for long-term preservation of electronic documents" },
  { cat: "ip", field: "bio", ko: "원격 치료를 위한 빅 데이터 플랫폼", en: "Big-data platform for remote treatment" },
  { cat: "ip", field: "software", ko: "아시아어와 유럽어 임베디드 음성번역기", en: "Embedded speech translator for Asian and European languages" },
  { cat: "ip", field: "semi", ko: "위성통신용 고출력 GaN SSPA 개발", en: "High-power GaN SSPA for satellite communications" },
  { cat: "ip", field: "software", ko: "컨테이너 터미널 운영 시스템을 위한 시뮬레이션 기반 온라인 평가 엔진 개발", en: "Simulation-based online evaluation engine for container terminal operations" },
  { cat: "ip", field: "ict", ko: "웨어러블 디바이스의 UI 한계 극복을 위한 UI/UX 기술 개발", en: "UI/UX technology overcoming the limits of wearable devices" },
  { cat: "ip", field: "mobility", ko: "철도안전시스템용 ADORAS 플랫폼 구축을 위한 HD 해상도 · 60fps 기차용 ADRU 시스템 개발", en: "HD 60fps on-train ADRU system for the ADORAS railway safety platform" },
  { cat: "ip", field: "mobility", ko: "단안카메라 기반 자동차 AEB 시스템 개발", en: "Monocular-camera automotive AEB system" },
  { cat: "ip", field: "photonics", ko: "실리콘 포토닉스 기반 SDN용 12채널 4x8 광스위치 모듈 개발", en: "Silicon-photonics 12-channel 4x8 optical switch module for SDN" },
  { cat: "ip", field: "energy", ko: "홍수위험 평가 및 완화 기술 개발", en: "Flood risk assessment and mitigation technology" },
  { cat: "ip", field: "software", ko: "BDaaS를 위한 협업분석 플랫폼 개발", en: "Collaborative analytics platform for BDaaS" },
  { cat: "ip", field: "ict", ko: "도시의 삶의 질 향상을 위한 센서 기반 시민 관측 커뮤니티 개발", en: "Sensor-based citizen observation community for urban quality of life" },
  { cat: "ip", field: "software", ko: "빅데이터 매니지먼트 시스템 내 데이터베이스 보안 및 감사", en: "Database security and auditing within big-data management systems" },
  { cat: "ip", field: "ict", ko: "Smart City 구축을 위한 멀티 디바이스 관리 · 클라우드 지원 무선 네트워크 미들웨어 및 애플리케이션 개발", en: "Wireless network middleware and apps for multi-device, cloud-enabled smart cities" },
  { cat: "ip", field: "software", ko: "스마트카드 가상화", en: "Smart card virtualization" },
  { cat: "ip", field: "mobility", ko: "자동차 산업 물류 네트워크의 RFID 기술", en: "RFID in automotive logistics networks" },
  { cat: "ip", field: "mobility", ko: "단말 · 통신환경 변화에 유연한 차량 정보단말기 및 서비스 개발", en: "Adaptive in-vehicle information terminal and services" },
  { cat: "ip", field: "photonics", ko: "20기가비트급 광원소자 일체형 SoC 및 광전모듈 개발", en: "20-Gbps SoC with integrated light source and optoelectronic module" },
  { cat: "ip", field: "semi", ko: "저가형 HDR을 위한 ASIC 및 시스템 개발", en: "ASIC and system for low-cost HDR" },
  { cat: "ip", field: "bio", ko: "인체 삽입 의료기기용 초음파 무선전력전송 기반 지속가능 전원모듈 개발", en: "Ultrasonic wireless power module for implantable medical devices" },
  { cat: "ip", field: "photonics", ko: "Stainless Steel 기반 roll-to-roll OLED 조명 생산기술 개발", en: "Roll-to-roll OLED lighting production on stainless steel" },
  { cat: "ip", field: "semi", ko: "차세대 스마트폰용 Glass Interposer 기반 RF FEM 모듈 개발", en: "Glass-interposer RF FEM module for next-generation smartphones" },
  { cat: "ip", field: "photonics", ko: "10,000회 이상 Bending 가능한 Flexible Display용 고연성 TFT 소재 및 공정기술 개발", en: "High-ductility TFT materials and process for flexible displays (10,000+ bends)" },
  { cat: "ip", field: "photonics", ko: "폴리머 하이브리드 코히어런트 고속변조용 C-band 파장가변 레이저 모듈 개발", en: "C-band tunable laser module for polymer-hybrid coherent modulation" },
  { cat: "ip", field: "photonics", ko: "차세대 무안경 3D LCD TV(홀로그래픽 TV)용 narrow-band RGB compact laser 모듈 개발", en: "Narrow-band RGB compact laser module for glasses-free 3D (holographic) TV" },
  { cat: "ip", field: "semi", ko: "IPD Si-기판을 이용한 이종시스템 IC 집적화 공정기술 개발", en: "Heterogeneous IC integration process on IPD silicon substrates" },
  { cat: "ip", field: "software", ko: "극도의 안정성 및 신뢰성 보장을 위한 핵심 소프트웨어 기술 개발", en: "Core software technology for extreme stability and reliability" },
  { cat: "ip", field: "ict", ko: "위성용 채널필터 국제 공동연구", en: "International joint research on satellite channel filters" },
  { cat: "ip", field: "semi", ko: "차세대 STT-MRAM Etcher 장비 개발", en: "Next-generation STT-MRAM etcher" },
  { cat: "ip", field: "machine", ko: "유연기판용 저온 고밀도 박막증착을 위한 대면적 초고주파 PECVD 장비 개발", en: "Large-area VHF PECVD for low-temperature, high-density deposition on flexible substrates" },
  { cat: "ip", field: "ict", ko: "DVB-T2 기반 고정 · 이동TV 융합형 고화질 3DTV 다중화 및 수신시스템 기술 개발", en: "DVB-T2 multiplexing and reception for converged fixed/mobile HD 3DTV" },
  { cat: "ip", field: "material", ko: "용액공정 적용이 가능하고 수명이 향상된 OLED RGB 형광 발광층 소재 신규 개발 및 양산기술 개발", en: "Solution-processable, longer-life RGB fluorescent emitter materials for OLED" },
  { cat: "ip", field: "ict", ko: "다중 센서 융합 및 영상 기반 보안 위협 통제 기술 개발", en: "Multi-sensor fusion and vision-based security threat control" },
  { cat: "ip", field: "ict", ko: "홈 정보 원격수집 및 상황추론 예측 기술 개발", en: "Remote home data collection and context-inference prediction" },
  { cat: "ip", field: "photonics", ko: "산업 및 의료용 Deep UV LED 기술 개발", en: "Deep-UV LEDs for industrial and medical use" },
  { cat: "ip", field: "photonics", ko: "의료 및 정밀 가공 기기용 자외선(Deep UV) 반도체 레이저 개발", en: "Deep-UV semiconductor lasers for medical and precision machining" },

  /* ---------- 기술설계 · 사업화 컨설팅 (27) ---------- */
  { cat: "design", field: "software", ko: "인테리어에 사용되는 시뮬레이션", en: "Simulation for interior design" },
  { cat: "design", field: "ict", ko: "메모판과 사물인터넷과의 연결", en: "Connecting memo boards to the Internet of Things" },
  { cat: "design", field: "bio", ko: "자연 추출물을 이용한 건강기능식품", en: "Health functional food from natural extracts" },
  { cat: "design", field: "material", ko: "스마트 의류 및 섬유 소재", en: "Smart clothing and textile materials" },
  { cat: "design", field: "machine", ko: "건조 기기", en: "Drying equipment" },
  { cat: "design", field: "living", ko: "친환경 냉온용기", en: "Eco-friendly hot/cold containers" },
  { cat: "design", field: "living", ko: "아트 콜라보레이션", en: "Art collaboration" },
  { cat: "design", field: "ict", ko: "영상 보안", en: "Video security" },
  { cat: "design", field: "mobility", ko: "오토바이 관련 부품", en: "Motorcycle components" },
  { cat: "design", field: "bio", ko: "피부미용 패치 및 시트", en: "Cosmetic skin patches and sheets" },
  { cat: "design", field: "software", ko: "스마트 TV 관련 게임 소프트웨어", en: "Game software for smart TVs" },
  { cat: "design", field: "living", ko: "반영구화장 장비 및 교육기기", en: "Semi-permanent makeup equipment and training devices" },
  { cat: "design", field: "machine", ko: "직화 조리장치", en: "Direct-flame cooking device" },
  { cat: "design", field: "semi", ko: "Pb Free 압전 Power & Sheet Solution", en: "Lead-free piezoelectric power & sheet solution" },
  { cat: "design", field: "bio", ko: "전기방사 방식을 이용한 의료용 피부 패치", en: "Electrospun medical skin patch" },
  { cat: "design", field: "ict", ko: "촉감 등을 이용한 외국어 발음 학습기", en: "Tactile foreign-language pronunciation trainer" },
  { cat: "design", field: "semi", ko: "Pose free RFID Tag", en: "Pose-free RFID tag" },
  { cat: "design", field: "material", ko: "PVC · HDPE 코팅층이 추가된 지오 그리드", en: "Geogrid with PVC and HDPE coating layers" },
  { cat: "design", field: "material", ko: "친환경 자재를 이용한 목제품 제조 · 분진 방지", en: "Wood products from eco-friendly materials with dust prevention" },
  { cat: "design", field: "material", ko: "초경량 다공질 폼 단열재 제조기술", en: "Ultra-light porous foam insulation" },
  { cat: "design", field: "semi", ko: "반도체 · 디스플레이용 특수가스 용기 및 부품", en: "Specialty gas cylinders and parts for semiconductors and displays" },
  { cat: "design", field: "software", ko: "드론을 이용한 웹드라마 플랫폼 서비스", en: "Drone-based web-drama platform service" },
  { cat: "design", field: "software", ko: "디지털 모바일 콘텐츠 저작툴", en: "Digital mobile content authoring tool" },
  { cat: "design", field: "software", ko: "경영컨설팅 시스템 구축 — 빅데이터", en: "Big-data management consulting system" },
  { cat: "design", field: "energy", ko: "상하수도 슬러지를 이용한 친환경 제품 제조", en: "Eco-friendly products from water and sewage sludge" },
  { cat: "design", field: "bio", ko: "소스 기술 및 이를 이용한 식품 개발", en: "Sauce technology and food development" },
  { cat: "design", field: "mobility", ko: "첨단부품 개발 및 IP 융합 지능형 자전거 개발", en: "Advanced parts and IP-converged smart bicycle" },

  /* ---------- 특허맵 · 기술조사 · 기타 (8) ---------- */
  { cat: "map", field: "multi", ko: "기술사업화 서비스 지원사업 (전자 · 기계 · 화학 등 12개사)", en: "Commercialization support programme (12 companies in electronics, machinery, chemicals)" },
  { cat: "map", field: "material", ko: "소규모 특허맵 — 섬유의 경화현상 개선기술", en: "Patent map — reducing fibre hardening" },
  { cat: "map", field: "living", ko: "소규모 특허맵 — 낚시용 봉돌", en: "Patent map — fishing sinkers" },
  { cat: "map", field: "machine", ko: "소규모 특허맵 — 유압 브레이커용 치즐", en: "Patent map — hydraulic breaker chisels" },
  { cat: "map", field: "material", ko: "공동TLO 운영사업 보유기술 수요조사 — 엔지니어링 세라믹스", en: "Joint-TLO technology demand survey — engineering ceramics" },
  { cat: "map", field: "energy", ko: "미래 에너지저장 기술 연구동향 분석 (에너지기술연구원)", en: "Research trends in future energy storage (Korea Institute of Energy Research)" },
  { cat: "map", field: "multi", ko: "신사업 타당성 검토 및 기술컨설팅 — 3D프린팅 · 사물인터넷 · 플렉서블 전지", en: "New-business feasibility — 3D printing, IoT, flexible batteries" },
  { cat: "map", field: "multi", ko: "신사업 Screen Item 전략서", en: "New-business screening strategy report" },
];

/**
 * 대표 사례 자리 — 공개 가능한 사례를 클라이언트에게 받으면 채운다.
 * (지금은 '이런 형식으로 들어간다'를 보여 주는 빈 틀. 실제 고객명 · 성과 수치는 넣지 않는다.)
 */
export const caseSlots: Record<Locale, Array<{ label: string; sections: string[] }>> = {
  ko: [
    { label: "대학 · 연구기관 사례", sections: ["과제 배경", "선행조사 · 등급 판정", "출원 · 권리화", "기술이전 연계"] },
    { label: "중소 · 벤처기업 사례", sections: ["사업 목표", "특허 포트폴리오 설계", "인증 · 자금 연계", "후속 출원"] },
    { label: "해외 출원 · 분쟁 대응 사례", sections: ["분쟁 · 거절 이유", "청구항 재설계", "대응 결과", "재발 방지"] },
  ],
  en: [
    { label: "University / institute case", sections: ["Background", "Search & grading", "Filing & prosecution", "Licensing"] },
    { label: "SME / venture case", sections: ["Business goal", "Portfolio design", "Certification & funding", "Follow-up filings"] },
    { label: "Foreign filing / dispute case", sections: ["Issue", "Claim redesign", "Outcome", "Prevention"] },
  ],
};
