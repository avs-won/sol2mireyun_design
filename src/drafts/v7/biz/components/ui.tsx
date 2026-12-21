import type { ReactNode } from "react";

/** "{b}강조{/b}" → 가는 글씨 사이의 굵은 글씨. 이 사이트의 제목은 굵기 대비로만 강조한다 */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\{b\}|\{\/b\}/).map((part, i) =>
        i % 2 === 1 ? (
          <b key={i} className="font-bold">
            {part}
          </b>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** 줄마다 왼쪽에서 오른쪽으로 써지는 제목 — hero면 CSS로, 아니면 BizShell이 스크롤에 맞춰 움직인다 */
export function Lines({ text, hero = false }: { text: string; hero?: boolean }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span
          key={i}
          className={`block ${hero ? "bz-write" : ""}`}
          style={hero ? { ["--i" as string]: i } : undefined}
          {...(hero ? {} : { "data-bz-line": i })}
        >
          <Rich text={line} />
        </span>
      ))}
    </>
  );
}

export function SectionHead({
  title,
  lead,
  label,
  dark = false,
  aside,
  className = "pb-10 sm:pb-14",
}: {
  title: string;
  lead?: string;
  /** 세 사업(IP 금융 · 기술사업화 · 기업성장)처럼 위치를 알려야 할 때만 쓴다 */
  label?: string;
  dark?: boolean;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-12 gap-y-6 ${className}`}>
      <div className="max-w-[760px]">
        {label && <p className={`mb-3 text-[16px] font-bold ${dark ? "text-teal" : "text-teal-deep"}`}>{label}</p>}
        <h2 className={`bz-h2 ${dark ? "text-white" : "text-ink"}`}>
          <Lines text={title} />
        </h2>
        {lead && (
          <p data-bz-reveal className={`bz-lead mt-5 max-w-[54ch] ${dark ? "text-white/75" : "text-ink-soft"}`}>
            {lead}
          </p>
        )}
      </div>
      {aside && <div data-bz-reveal>{aside}</div>}
    </div>
  );
}

export type IconName = "arrow" | "out" | "down" | "plus" | "check" | "pin" | "phone" | "mail" | "doc" | "back" | "pause" | "play";

const PATHS: Record<IconName, string> = {
  arrow: "M4 12h15M13 6l6 6-6 6",
  out: "M7 17 17 7M8 7h9v9",
  down: "m6 9 6 6 6-6",
  plus: "M12 5v14M5 12h14",
  check: "m5 12.5 4.5 4.5L19 7.5",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z",
  phone: "M6.6 4h3l1.5 4-2 1.5a11 11 0 0 0 5.4 5.4l1.5-2 4 1.5v3a1.9 1.9 0 0 1-2 1.9A15.9 15.9 0 0 1 4.7 6a1.9 1.9 0 0 1 1.9-2Z",
  mail: "M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6",
  doc: "M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 12.5h5M10 16h5",
  back: "M20 12H5M11 6l-6 6 6 6",
  pause: "M9 6v12M15 6v12",
  play: "M8 5.5v13l10.5-6.5z",
};

export function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

/** 글 끝 화살표가 붙는 이동 링크 */
export function MoreLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <a href={href} className={`bz-link text-[16px] ${dark ? "text-white" : "text-ink"}`}>
      {children}
      <Icon name="arrow" size={18} className="bz-arrow-x" />
    </a>
  );
}
