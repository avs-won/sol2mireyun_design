import type { ReactNode } from "react";

/** "{em}강조{/em}" → 딥그린(어두운 면에서는 민트) 강조 */
export function Emph({ text, dark = false }: { text: string; dark?: boolean }) {
  const parts = text.split(/\{em\}|\{\/em\}/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className={dark ? "text-mint" : "text-forest"}>
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** 줄바꿈마다 마스크 줄 — [data-ip-line]은 IpShell 모션이 잡는다 */
export function Lines({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="ip-line-mask">
          <span data-ip-line className="block">
            <Emph text={line} dark={dark} />
          </span>
        </span>
      ))}
    </>
  );
}

/** 섹션 머리 — 제목은 메뉴·업무 이름 그대로. 설명은 제목 바로 아래, 링크는 오른쪽 끝 */
export function SectionHead({
  title,
  lead,
  aside,
  tone = "light",
}: {
  title: string;
  lead?: string;
  aside?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pb-9 sm:pb-11">
      <div>
        <h2 className={`ip-h2 ${dark ? "text-white" : "text-ink"}`}>
          <Lines text={title} dark={dark} />
        </h2>
        {lead && (
          <p data-ip-reveal className={`mt-4 max-w-[62ch] text-[17px] leading-[1.8] ${dark ? "text-white/70" : "text-ink-soft"}`}>
            {lead}
          </p>
        )}
      </div>
      {aside && <div data-ip-reveal>{aside}</div>}
    </div>
  );
}

/** 업무 내용 판 — 둥근 판 하나에 '업무 이름 + 설명'을 두 줄로 나눠 싣는다 */
export function WorkPanel({ rows, tone = "light" }: { rows: Array<{ head: string; body: string }>; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul data-ip-reveal className={`grid gap-x-14 rounded-[28px] px-6 sm:px-10 md:grid-cols-2 ${dark ? "bg-white/[0.05]" : "border border-line bg-paper"}`}>
      {rows.map((r) => (
        <li key={r.head} className={`border-t py-6 first:border-t-0 sm:py-7 md:[&:nth-child(2)]:border-t-0 ${dark ? "border-white/14" : "border-line"}`}>
          <h3 className={`text-[19px] font-extrabold leading-snug tracking-[-0.035em] ${dark ? "text-white" : "text-ink"}`}>{r.head}</h3>
          <p className={`mt-2 text-[16px] leading-[1.75] ${dark ? "text-white/70" : "text-ink-soft"}`}>{r.body}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * 임시 브랜드 마크 — 도면 용지 모서리(재단 표식) 안의 'M'자 청구항 선.
 * 정식 로고(명판로고.ai / mireyunlogo.ai) 확정 전 자리 표시. 받으면 이 컴포넌트만 바꾸면 된다.
 */
export function IpMark({ size = 36, inverted = false }: { size?: number; inverted?: boolean }) {
  const bg = inverted ? "#ffffff" : "#12543f";
  const fg = inverted ? "#12543f" : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect width="40" height="40" rx="3" fill={bg} />
      <path d="M6 12V6h6M28 6h6v6M34 28v6h-6M12 34H6v-6" stroke="#7fd6b3" strokeWidth="1.6" fill="none" />
      <path d="M12 27V14l8 9 8-9v13" stroke={fg} strokeWidth="2.6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function Arrow({ dir = "right" }: { dir?: "right" | "up-right" | "down" }) {
  const glyph = dir === "right" ? "→" : dir === "down" ? "↓" : "↗";
  return (
    <span aria-hidden="true" className="ip-arrow">
      {glyph}
    </span>
  );
}

/**
 * 사진 자리 표시 — 실제 사진을 받기 전, 어디에 어떤 사진이 들어갈지 보여 준다.
 * 찾기: 코드에서 `PhotoSlot` / 화면에서 [data-photo-slot] / 목록은 AGENTS.md "사진 자리" 표.
 */
export function PhotoSlot({
  label,
  desc,
  ratio,
  className = "",
  dark = false,
  locale,
}: {
  /** 무엇을 찍은 사진인지 */
  label: string;
  /** 촬영 · 선택 가이드 */
  desc?: string;
  /** 권장 비율 (예: "4:5") */
  ratio: string;
  className?: string;
  dark?: boolean;
  locale: "ko" | "en";
}) {
  return (
    <div
      data-photo-slot={label}
      role="img"
      aria-label={`${locale === "ko" ? "사진 자리" : "Photo placeholder"}: ${label}`}
      className={`ip-photo-slot ${dark ? "ip-photo-slot-dark" : ""} flex flex-col items-center justify-center gap-2 p-5 text-center ${className}`}
    >
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border ${
          dark ? "border-mint/50 text-mint" : "border-forest/40 text-forest"
        }`}
      >
        <Picto name="camera" size={20} />
      </span>
      <span className={`tabular-nums text-[11px] font-medium uppercase ${dark ? "text-mint" : "text-forest"}`}>
        {locale === "ko" ? "사진 필요" : "Photo needed"} · {ratio}
      </span>
      <span className={`max-w-[26ch] text-[14px] font-bold leading-snug ${dark ? "text-white" : "text-ink"}`}>
        {label}
      </span>
      {desc && (
        <span className={`max-w-[32ch] text-[12.5px] leading-[1.6] ${dark ? "text-white/55" : "text-ink-mute"}`}>{desc}</span>
      )}
    </div>
  );
}

export type PictoName =
  | "examiner"
  | "data"
  | "relay"
  | "badge"
  | "clock"
  | "atom"
  | "network"
  | "shield"
  | "globe"
  | "scale"
  | "eye"
  | "inbox"
  | "search"
  | "pen"
  | "stamp"
  | "graph"
  | "camera"
  | "check"
  | "school"
  | "layers"
  | "doc"
  | "pin"
  | "phone"
  | "mail";

/** 1.6px 선 픽토그램 — `draw`면 각 선에 pathLength=1을 줘서 [data-ip-draw]로 그려지게 한다 */
export function Picto({ name, size = 24, draw = false, className = "" }: { name: PictoName; size?: number; draw?: boolean; className?: string }) {
  const p = draw ? { pathLength: 1, "data-ip-stroke": "" } : {};
  const paths: Record<PictoName, ReactNode> = {
    examiner: (
      <>
        <circle cx="10" cy="10" r="6" {...p} />
        <path d="M14.5 14.5 20 20M7.5 10l2 2 3.5-4" {...p} />
      </>
    ),
    data: (
      <>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" {...p} />
        <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" {...p} />
      </>
    ),
    relay: (
      <>
        <circle cx="5" cy="12" r="2.5" {...p} />
        <circle cx="19" cy="6" r="2.5" {...p} />
        <circle cx="19" cy="18" r="2.5" {...p} />
        <path d="M7.3 11 16.7 7M7.3 13l9.4 4" {...p} />
      </>
    ),
    badge: (
      <>
        <circle cx="12" cy="9" r="5.5" {...p} />
        <path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7M10 9l1.5 1.5L14.5 7.5" {...p} />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" {...p} />
        <path d="M12 7v5l3.5 2" {...p} />
      </>
    ),
    atom: (
      <>
        <circle cx="12" cy="12" r="1.6" {...p} />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" {...p} />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" {...p} />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(-60 12 12)" {...p} />
      </>
    ),
    network: (
      <>
        <circle cx="12" cy="5" r="2.2" {...p} />
        <circle cx="5" cy="18" r="2.2" {...p} />
        <circle cx="19" cy="18" r="2.2" {...p} />
        <path d="M11 7 6 16M13 7l5 9M7.2 18h9.6" {...p} />
      </>
    ),
    shield: <path d="M12 3 4.5 6v6c0 4.4 3.2 7.6 7.5 9 4.3-1.4 7.5-4.6 7.5-9V6zM8.5 12l2.5 2.5 4.5-5" {...p} />,
    globe: (
      <>
        <circle cx="12" cy="12" r="8.5" {...p} />
        <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5" {...p} />
      </>
    ),
    scale: <path d="M12 4v16M7 20h10M5 7h14M5 7l-3 6.5a3.2 3.2 0 0 0 6 0zM19 7l-3 6.5a3.2 3.2 0 0 0 6 0z" {...p} />,
    eye: (
      <>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12" {...p} />
        <circle cx="12" cy="12" r="3" {...p} />
      </>
    ),
    inbox: <path d="M3.5 13.5 6 5h12l2.5 8.5V19h-17zM3.5 13.5h5l1.5 2.5h4l1.5-2.5h5" {...p} />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" {...p} />
        <path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5" {...p} />
      </>
    ),
    pen: <path d="M4 20l1.2-4.6L16 4.6a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8zM14 6.6l3.4 3.4M4 20h7" {...p} />,
    stamp: <path d="M9 3.5h6v5l2 3H7l2-3zM5 11.5h14v4H5zM4 20h16" {...p} />,
    graph: <path d="M3.5 20.5h17M6 17v-4M10.5 17V9M15 17v-6M19.5 17V5M6 10l4.5-4 4.5 3 4.5-5" {...p} />,
    camera: (
      <>
        <path d="M4 7.5h3.5L9 5h6l1.5 2.5H20V19H4z" {...p} />
        <circle cx="12" cy="13" r="3.5" {...p} />
      </>
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5" {...p} />,
    school: <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6 11v5c1.7 1.6 3.8 2.5 6 2.5s4.3-.9 6-2.5v-5M21.5 9v6" {...p} />,
    layers: <path d="M12 3.5 21 8l-9 4.5L3 8zM3 12l9 4.5 9-4.5M3 16l9 4.5 9-4.5" {...p} />,
    doc: <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14.5h7M9 18h4.5" {...p} />,
    pin: (
      <>
        <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11" {...p} />
        <circle cx="12" cy="10" r="2.4" {...p} />
      </>
    ),
    phone: <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4" {...p} />,
    mail: <path d="M3.5 5.5h17v13h-17zM3.5 6l8.5 7 8.5-7" {...p} />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      data-ip-draw={draw ? "" : undefined}
    >
      {paths[name]}
    </svg>
  );
}
