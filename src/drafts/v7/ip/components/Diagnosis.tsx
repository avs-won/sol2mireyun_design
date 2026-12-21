"use client";

import { useMemo, useState } from "react";
import { ipHref, type Locale } from "../i18n";
import { diagnosis } from "../content/home";
import { Arrow, Picto } from "./ui";

/**
 * 특허 사전진단 — 「통합 사업계획서」 09 "온라인 기업 자가진단 · 특허 진단"을 특허 사이트용으로 옮김.
 * 등록 가능성을 판정하지 않는다(사업계획서 17: "AI 진단은 사전검토로 한정"). 답변은 서버로 보내지 않고,
 * "상담 신청하기"를 누를 때만 sessionStorage에 요약을 담아 상담 폼(본문에 첨부)으로 넘긴다.
 */
export const DIAG_STORAGE_KEY = "ip-diagnosis";
/** 진단 결과를 저장했다는 알림 — 같은 페이지에 있는 상담 폼이 받아 첨부한다 */
export const DIAG_EVENT = "ip-diagnosis-saved";

export default function Diagnosis({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = diagnosis[locale];
  const total = t.questions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const done = step >= total;

  const result = useMemo(() => {
    if (!done) return null;
    const tips = Object.entries(answers)
      .map(([k, v]) => t.tips[`${k}:${v}`])
      .filter(Boolean);
    const level: "ready" | "check" | "urgent" =
      answers.disclosed === "old" || answers.disclosed === "recent"
        ? "urgent"
        : answers.novelty !== "clear" || answers.detail === "idea"
          ? "check"
          : "ready";
    return { tips, level };
  }, [done, answers, t]);

  const choose = (id: string, value: string) => {
    setAnswers((a) => ({ ...a, [id]: value }));
    setStep((s) => s + 1);
  };

  const toForm = () => {
    if (!result) return;
    const summary = t.questions.map((q) => `${q.q} → ${q.answers.find((a) => a.value === answers[q.id])?.label ?? "-"}`).join("\n");
    try {
      sessionStorage.setItem(DIAG_STORAGE_KEY, summary);
      window.dispatchEvent(new Event(DIAG_EVENT));
    } catch {
      /* 저장소를 못 쓰면 결과 없이 이동 */
    }
  };

  const q = t.questions[Math.min(step, total - 1)];
  const pct = Math.round((Math.min(step, total) / total) * 100);

  return (
    <div className={`overflow-hidden rounded-[28px] border border-line bg-paper ${compact ? "" : "shadow-[0_30px_60px_-40px_rgba(7,28,21,0.35)]"}`}>
      {/* 진행 막대 */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 sm:px-7">
        <span className="tabular-nums text-[12px] font-medium text-forest" aria-live="polite">
          {done ? "✓ " + t.resultKicker : t.progress(step + 1, total)}
        </span>
        <span aria-hidden="true" className="relative h-[3px] w-28 overflow-hidden bg-mist-deep sm:w-44">
          <span className="absolute inset-y-0 left-0 bg-forest transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </span>
      </div>

      <div className="min-h-[340px] px-5 py-7 sm:px-7 sm:py-9">
        {!done ? (
          <div key={step} className="ip-fade-in">
            <p className="text-[clamp(20px,2vw,26px)] font-extrabold leading-snug tracking-[-0.035em] text-ink">{q.q}</p>
            <p className="mt-2.5 text-[14.5px] leading-[1.7] text-ink-mute">{q.hint}</p>
            <div role="radiogroup" aria-label={q.q} className="mt-7 grid gap-2.5">
              {q.answers.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  role="radio"
                  aria-checked={answers[q.id] === a.value}
                  onClick={() => choose(q.id, a.value)}
                  className="ip-chip group flex items-center justify-between gap-4 rounded-2xl border border-line-strong px-5 py-4 text-left text-[15.5px] font-bold text-ink transition-colors hover:border-forest hover:bg-mist"
                >
                  {a.label}
                  <span className="text-forest opacity-0 transition-opacity group-hover:opacity-100 group-aria-checked:text-white group-aria-checked:opacity-100">
                    <Arrow />
                  </span>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" onClick={() => setStep((s) => s - 1)} className="ip-link mt-6 text-[14px] text-ink-soft">
                ← {t.back}
              </button>
            )}
          </div>
        ) : (
          result && (
            <div className="ip-fade-in">
              <div className="flex items-start gap-4">
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center ${
                    result.level === "ready" ? "bg-forest text-white" : result.level === "check" ? "bg-mint-soft text-forest" : "bg-brass text-white"
                  }`}
                >
                  <Picto name={result.level === "urgent" ? "clock" : "check"} size={22} />
                </span>
                <div>
                  <p className="text-[clamp(20px,2vw,26px)] font-extrabold leading-snug tracking-[-0.035em] text-ink">
                    {t.levels[result.level].title}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.7] text-ink-soft">{t.levels[result.level].body}</p>
                </div>
              </div>
              <ol className="mt-7 space-y-3">
                {result.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 border-t border-line pt-3 text-[14.5px] leading-[1.75] text-ink-soft">
                    <span className="tabular-nums mt-[3px] text-[12px] font-medium text-forest">{String(i + 1).padStart(2, "0")}</span>
                    {tip}
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={ipHref(locale, "contact", "form")} onClick={toForm} className="ip-btn ip-btn-forest">
                  {t.cta} <Arrow />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setStep(0);
                  }}
                  className="ip-link text-[14px] text-ink-soft"
                >
                  ↺ {t.restart}
                </button>
              </div>
            </div>
          )
        )}
      </div>
      <p className="border-t border-line bg-mist px-5 py-3 text-[12.5px] leading-[1.6] text-ink-mute sm:px-7">{t.disclaimer}</p>
    </div>
  );
}
