"use client";

import { useState } from "react";
import { bizHref, type Locale } from "../i18n";
import { checklist, readyCount } from "../content/funding";
import { Icon } from "./ui";

/** 준비 자료 점검 — 가진 자료를 누르면 아래 획이 그만큼 이어진다 */
export default function Checklist({ locale }: { locale: Locale }) {
  const [have, setHave] = useState<number[]>([]);
  const toggle = (i: number) => setHave((h) => (h.includes(i) ? h.filter((x) => x !== i) : [...h, i]));
  const total = checklist.items.length;

  return (
    <div data-bz-reveal>
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {checklist.items.map((item, i) => {
          const on = have.includes(i);
          return (
            <li key={item.name.ko}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(i)}
                className={`flex h-full w-full items-start gap-4 rounded-md p-5 text-left transition-colors duration-300 sm:p-6 ${on ? "bg-ink text-white" : "bg-paper hover:bg-sky"}`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[5px] border-[1.5px] ${on ? "border-teal bg-teal text-night" : "border-line-strong text-transparent"}`}
                >
                  <Icon name="check" size={17} />
                </span>
                <span>
                  <span className="block text-[18px] font-bold leading-[1.45] tracking-[-0.03em]">{item.name[locale]}</span>
                  <span className={`mt-1 block text-[15.5px] leading-[1.65] ${on ? "text-white/75" : "text-ink-soft"}`}>{item.why[locale]}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
        <div className="min-w-[220px] flex-1">
          <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-line">
            <div className="h-full origin-left rounded-full bg-gradient-to-r from-step-4 to-teal transition-transform duration-700 ease-stroke" style={{ transform: `scaleX(${have.length / total})` }} />
          </div>
          <p aria-live="polite" className="mt-3 text-[16px] font-bold tabular-nums">
            {readyCount[locale](have.length, total)}
          </p>
        </div>
        <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-ink">
          {checklist.cta[locale]}
        </a>
      </div>
    </div>
  );
}
