"use client";

import { useState } from "react";
import { bizHref, type Locale } from "../i18n";
import { areas, diagCopy, goalRoute, questionCount, questions, type Goal } from "../content/diagnosis";
import { Icon } from "./ui";

/** 결과 요약을 상담 신청서로 넘길 때 쓰는 sessionStorage 키 — 버튼을 눌렀을 때만 저장한다 */
export const DIAG_KEY = "biz-diagnosis";
export const DIAG_EVENT = "biz-diagnosis";

const BAR = ["bg-step-1", "bg-step-2", "bg-step-3", "bg-step-4"];

/**
 * 기업 사전진단 — 여섯 문항. 답할 때마다 네 영역의 막대가 올라가고, 끝나면 먼저 볼 분야와 채울 부분을 알려 준다.
 * 점수나 등급은 매기지 않으며 서버로 보내지 않는다.
 */
export default function Diagnosis({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const total = questions.length;
  const done = step >= total;
  const q = questions[Math.min(step, total - 1)];

  const levels = areas.map((a) => ({ ...a, level: Number(answers[a.id] ?? 0) }));
  const answered = levels.filter((l) => l.level > 0);
  const lowest = [...answered].sort((a, b) => a.level - b.level)[0];
  const highest = [...answered].sort((a, b) => b.level - a.level)[0];
  const route = goalRoute[(answers.goal as Goal) ?? "unsure"];

  const choose = (value: string) => {
    setAnswers((a) => ({ ...a, [q.id]: value }));
    setStep((s) => s + 1);
  };

  const attach = () => {
    const summary = questions.map((item) => `${item.q[locale]} ${item.answers.find((a) => a.value === answers[item.id])?.label[locale] ?? "-"}`).join("\n");
    try {
      sessionStorage.setItem(DIAG_KEY, JSON.stringify({ summary, topic: route.topic }));
      window.dispatchEvent(new Event(DIAG_EVENT));
    } catch {
      /* 저장소를 쓸 수 없으면 결과 없이 이동한다 */
    }
  };

  return (
    <div data-bz-reveal className="grid overflow-hidden rounded-md bg-paper shadow-[0_30px_70px_-50px_rgba(21,30,72,0.6)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="order-2 bg-ink p-6 text-white sm:p-10 lg:order-1">
        <p className="text-[16px] font-bold">{diagCopy.chart[locale]}</p>
        <ul className="mt-6 grid h-[180px] grid-cols-4 items-end gap-2 sm:h-[250px] lg:h-[330px]">
          {levels.map((a, i) => (
            <li key={a.id} className="relative flex h-full flex-col justify-end">
              {/* 다 갖추면 닿는 높이 */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[82%] rounded-t-[4px] bg-white/[0.055]" />
              <span className="relative mb-2 px-2 text-[13px] leading-[1.4] text-white/80 sm:text-[14.5px]">{a.level ? diagCopy.levels[a.level - 1][locale] : diagCopy.pending[locale]}</span>
              <span
                aria-hidden="true"
                className={`relative block rounded-t-[4px] transition-[height,background-color] duration-700 ease-stroke ${a.level ? BAR[i] : "bg-white/16"}`}
                style={{ height: `${[4, 28, 54, 82][a.level]}%` }}
              />
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-4 gap-2 border-t border-white/40 pt-3" aria-hidden="true">
          {levels.map((a) => (
            <li key={a.id} className="text-[13.5px] font-bold leading-[1.4] sm:text-[16px]">
              {a.name[locale]}
            </li>
          ))}
        </ul>
      </div>

      <div className="order-1 flex min-h-[470px] flex-col p-6 sm:min-h-[520px] sm:p-10 lg:order-2" aria-live="polite">
        {!done ? (
          <>
            <div className="flex min-h-[44px] items-center justify-between gap-4 text-[15px] text-ink-mute">
              <p className="tabular-nums">{questionCount[locale](step + 1, total)}</p>
              {step > 0 && (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-1.5 py-2 font-bold text-ink hover:text-teal-deep">
                  <Icon name="back" size={16} /> {diagCopy.back[locale]}
                </button>
              )}
            </div>
            <div key={q.id} className="bz-swap mt-3 flex flex-1 flex-col">
              <h3 className="text-[clamp(23px,2.3vw,32px)] font-bold leading-[1.4] tracking-[-0.04em]">{q.q[locale]}</h3>
              <ul className="mt-auto space-y-2 pt-8">
                {q.answers.map((a) => (
                  <li key={a.value}>
                    <button
                      type="button"
                      onClick={() => choose(a.value)}
                      className={`flex min-h-[60px] w-full items-center justify-between gap-4 rounded-md px-5 py-3.5 text-left text-[17px] font-medium transition-colors hover:bg-ink hover:text-white ${
                        answers[q.id] === a.value ? "bg-sky" : "bg-fog"
                      }`}
                    >
                      {a.label[locale]}
                      <Icon name="arrow" size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="bz-swap flex flex-1 flex-col">
            <p className="text-[15.5px] text-ink-mute">{diagCopy.resultLead[locale]}</p>
            <h3 className="mt-1 text-[clamp(30px,3.2vw,44px)] font-bold leading-[1.3] tracking-[-0.045em]">{route.name[locale]}</h3>
            <dl className="mt-7">
              {highest && highest.level > 1 && (
                <div className="border-t border-line-strong py-4">
                  <dt className="text-[15px] font-bold text-teal-deep">
                    {diagCopy.strongest[locale]}: {highest.name[locale]}
                  </dt>
                  <dd className="mt-1 text-[16.5px] leading-[1.7]">{highest.tips[highest.level - 1][locale]}</dd>
                </div>
              )}
              {lowest && lowest.level < 3 && lowest.id !== highest?.id && (
                <div className="border-t border-line-strong py-4">
                  <dt className="text-[15px] font-bold text-teal-deep">
                    {diagCopy.weakest[locale]}: {lowest.name[locale]}
                  </dt>
                  <dd className="mt-1 text-[16.5px] leading-[1.7]">{lowest.tips[lowest.level - 1][locale]}</dd>
                </div>
              )}
            </dl>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <a href={bizHref(locale, "contact", "form")} onClick={attach} className="bz-btn bz-btn-ink">
                {diagCopy.attach[locale]}
              </a>
              {route.page !== "contact" && (
                <a href={bizHref(locale, route.page, route.hash)} className="bz-btn bz-btn-line">
                  {diagCopy.seeArea[locale]}
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
                className="px-2 py-3 text-[15.5px] font-bold text-ink-soft hover:text-ink"
              >
                {diagCopy.restart[locale]}
              </button>
            </div>
            <p className="mt-5 text-[14px] leading-[1.65] text-ink-mute">{diagCopy.disclaimer[locale]}</p>
          </div>
        )}
      </div>
    </div>
  );
}
