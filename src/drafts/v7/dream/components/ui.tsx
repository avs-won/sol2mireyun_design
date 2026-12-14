import type { ReactNode } from "react";

/** 줄바꿈(\n) 기준으로 마스크 줄을 만들어 부드럽게 떠오르게 한다 */
export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="dr-line-mask">
          <span data-dr-line className="block">
            {line}
          </span>
        </span>
      ))}
    </>
  );
}

/** 섹션 공통 머리 — 절제된 22px 가로선 아이브로우 + 명조 에디토리얼 헤딩 + 우측 리드 */
export function SectionHead({
  kicker,
  title,
  lead,
  aside,
  tone = "light",
}: {
  kicker: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-6 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-7">
        <p data-dr-reveal className={`dr-eyebrow ${dark ? "text-rose" : "text-burgundy"}`}>
          {kicker}
        </p>
        <h2 className={`dr-section-title mt-4 ${dark ? "text-white" : "text-ink"}`}>
          <Lines text={title} />
        </h2>
      </div>
      {(lead || aside) && (
        <div data-dr-reveal className="lg:col-span-5 lg:pb-1">
          {lead && (
            <p className={`max-w-[48ch] text-[15.5px] leading-[1.8] ${dark ? "text-white/74" : "text-ink-soft"}`}>
              {lead}
            </p>
          )}
          {aside && <div className={lead ? "mt-5" : ""}>{aside}</div>}
        </div>
      )}
    </div>
  );
}

/**
 * (사)꿈을 키우는 세상 미니멀 새싹 마크
 * - 기존 dreamtogether.kr의 '함께 심는 새싹·나무' 정체성을 두 잎 선으로 절제해 표현
 * - 버건디(무대·온기)와 세이지(새싹·성장) 2색의 조화
 */
export function SproutMark({ size = 24, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M14 24V12.5"
        stroke={onDark ? "#d991a3" : "#862642"}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 14.5C14 9.2 18.2 5.5 23.2 5.5C23.2 10.6 19.3 14.5 14 14.5Z"
        fill={onDark ? "#d991a3" : "#862642"}
      />
      <path
        d="M14 17.5C14 13.1 10.4 9.8 5.8 9.8C5.8 14.2 9.4 17.5 14 17.5Z"
        fill={onDark ? "#8fb08f" : "#496649"}
      />
      <path
        d="M8.5 24H19.5"
        stroke={onDark ? "rgba(255,255,255,0.38)" : "#ccc2b6"}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Arrow({ dir = "right" }: { dir?: "right" | "up-right" | "down" }) {
  const glyph = dir === "right" ? "→" : dir === "down" ? "↓" : "↗";
  return (
    <span aria-hidden="true" className="dr-arrow">
      {glyph}
    </span>
  );
}
