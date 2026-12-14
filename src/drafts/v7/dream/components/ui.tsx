import type { ReactNode } from "react";

/** "{em}강조{/em}" 표기를 와인 컬러 영문 세리프/강조 span으로 바꾼다 */
export function Emph({ text, accentSerif = false }: { text: string; accentSerif?: boolean }) {
  const parts = text.split(/\{em\}|\{\/em\}/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className={`text-wine ${accentSerif ? "dr-accent font-normal" : ""}`}>
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** 줄바꿈(\n)마다 마스크 줄로 감싸 한 줄씩 올라오게 한다 (data-dr-line 은 DreamShell 모션이 잡는다) */
export function Lines({ text, accentSerif }: { text: string; accentSerif?: boolean }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="dr-line-mask">
          <span data-dr-line className="block">
            <Emph text={line} accentSerif={accentSerif} />
          </span>
        </span>
      ))}
    </>
  );
}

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
        <p data-dr-reveal className={`dr-kicker ${dark ? "text-rose!" : ""}`}>
          {kicker}
        </p>
        <h2 className={`dr-h2 mt-4 ${dark ? "text-white" : "text-ink"}`}>
          <Lines text={title} />
        </h2>
      </div>
      {(lead || aside) && (
        <div data-dr-reveal className="lg:col-span-5">
          {lead && (
            <p className={`max-w-[46ch] text-[16.5px] leading-[1.8] ${dark ? "text-white/72" : "text-ink-soft"}`}>
              {lead}
            </p>
          )}
          {aside}
        </div>
      )}
    </div>
  );
}

/**
 * 브랜드 마크 — 아치(꿈으로 들어가는 문) 안에서 돋아나는 두 잎 새싹.
 * 기존 dreamtogether.kr의 "함께 심는 새싹" 정체성(제미나이 시안의 새싹 마크)을 꿈의 원·아치 모티프와 합침.
 */
export function DreamMark({ size = 34, inverted = false }: { size?: number; inverted?: boolean }) {
  const bg = inverted ? "#ffffff" : "#862642";
  const door = inverted ? "#862642" : "#fbf7f3";
  const leafA = inverted ? "#ffffff" : "#862642";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <circle cx="20" cy="20" r="20" fill={bg} />
      <path d="M11 32V20.5a9 9 0 0 1 18 0V32z" fill={door} />
      <path d="M20 31v-8.6" stroke={leafA} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M20 23.6c0-3.7 2.9-6.3 6.4-6.3 0 3.6-2.7 6.3-6.4 6.3Z" fill={leafA} />
      <path d="M20 25.6c0-3-2.5-5.3-5.6-5.3 0 3 2.5 5.3 5.6 5.3Z" fill="#e8a0b2" />
    </svg>
  );
}

export function Arrow({ dir = "right" }: { dir?: "right" | "up-right" | "down" }) {
  const glyph = dir === "right" ? "→" : dir === "down" ? "↓" : "↗";
  return (
    <span aria-hidden="true" className="dr-arrow inline-block">
      {glyph}
    </span>
  );
}
