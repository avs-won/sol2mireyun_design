"use client";

import { useMemo, useState } from "react";
import type { Locale } from "../i18n";
import { fields, resultCats, results, type FieldKey, type ResultCat } from "../content/results";

/**
 * 수행 실적 탐색 — 분류(IP 컨설팅 · 기술설계 · 특허맵) × 기술 분야 필터.
 * 건수는 필터 옆 작은 숫자로만 보여 준다(요구사항 3-3 수치 강조 지양).
 */
export default function ResultsBrowser({ locale }: { locale: Locale }) {
  const [cat, setCat] = useState<ResultCat | "all">("all");
  const [field, setField] = useState<FieldKey | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const inCat = useMemo(() => results.filter((r) => cat === "all" || r.cat === cat), [cat]);
  const list = useMemo(() => inCat.filter((r) => field === "all" || r.field === field), [inCat, field]);
  const fieldKeys = useMemo(
    () => (Object.keys(fields) as FieldKey[]).filter((f) => inCat.some((r) => r.field === f)),
    [inCat],
  );
  const LIMIT = 12;
  const shown = expanded ? list : list.slice(0, LIMIT);
  const all = locale === "ko" ? "전체" : "All";

  return (
    <div>
      {/* 분류 탭 */}
      <div role="group" aria-label={locale === "ko" ? "실적 분류" : "Category"} className="grid gap-3 sm:grid-cols-4">
        {(["all", "ip", "design", "map"] as const).map((c) => {
          const n = c === "all" ? results.length : results.filter((r) => r.cat === c).length;
          const on = cat === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setCat(c);
                setField("all");
                setExpanded(false);
              }}
              className={`flex flex-col items-start gap-1 rounded-[18px] border px-5 py-4 text-left transition-colors ${on ? "border-forest bg-forest text-white" : "border-line bg-paper text-ink hover:bg-mist"}`}
            >
              <span className="flex w-full items-baseline justify-between gap-3">
                <span className="text-[16px] font-extrabold tracking-[-0.03em]">{c === "all" ? all : resultCats[c][locale].title}</span>
                <span className={`tabular-nums text-[12px] ${on ? "text-mint" : "text-ink-mute"}`}>{n}</span>
              </span>
              <span className={`text-[12.5px] leading-snug ${on ? "text-white/65" : "text-ink-mute"}`}>
                {c === "all" ? (locale === "ko" ? "모든 분류" : "Every category") : resultCats[c][locale].desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* 기술 분야 칩 */}
      <div role="group" aria-label={locale === "ko" ? "기술 분야" : "Technology field"} className="mt-5 flex flex-wrap gap-1.5">
        {(["all", ...fieldKeys] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={field === f}
            onClick={() => {
              setField(f);
              setExpanded(false);
            }}
            className="ip-chip rounded-full border border-line-strong px-3.5 py-2 text-[13.5px] font-bold text-ink-soft transition-colors hover:border-forest hover:text-forest"
          >
            {f === "all" ? all : fields[f][locale]}
          </button>
        ))}
      </div>

      {/* 목록 */}
      <ul key={`${cat}-${field}`} className="mt-8 grid border-t border-ink md:grid-cols-2 md:gap-x-10" aria-live="polite">
        {shown.map((r, i) => (
          <li
            key={r.ko}
            className="ip-fade-in group flex items-start gap-4 border-b border-line py-4"
            style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[15.5px] font-bold leading-[1.55] text-ink transition-colors group-hover:text-forest">{r[locale]}</span>
              <span className="mt-1.5 flex flex-wrap gap-x-3 text-[12.5px] text-ink-mute">
                <span>{resultCats[r.cat][locale].title}</span>
                <span aria-hidden="true">·</span>
                <span className="text-forest">{fields[r.field][locale]}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
      {list.length > LIMIT && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setExpanded((v) => !v)} className="ip-btn ip-btn-ghost" aria-expanded={expanded}>
            {expanded
              ? locale === "ko"
                ? "접기"
                : "Show less"
              : locale === "ko"
                ? `나머지 ${list.length - LIMIT}건 더 보기`
                : `Show ${list.length - LIMIT} more`}
            <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
