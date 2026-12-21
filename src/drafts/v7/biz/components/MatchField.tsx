"use client";

import { useState } from "react";
import type { Locale } from "../i18n";
import { matchBuyers, matchCopy, matchTechs } from "../content/technology";

const curve = (from: number, to: number) => {
  const a = ((from + 0.5) / matchTechs.length) * 100;
  const b = ((to + 0.5) / matchBuyers.length) * 100;
  return `M0 ${a}C45 ${a} 55 ${b} 100 ${b}`;
};

const COLS = "grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.7fr)_minmax(0,1.15fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)]";

/** 기술 ↔ 수요 기업 잇기 — 기술을 고르면 그 기술을 필요로 할 회사로 획이 뻗는다 */
export default function MatchField({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const tech = matchTechs[active];

  return (
    <div data-bz-reveal>
      <div className={`mb-3 text-[15px] text-ink-mute ${COLS}`}>
        <p>{matchCopy.tech[locale]}</p>
        <p className="col-start-3">{matchCopy.buyer[locale]}</p>
      </div>
      <div className={`h-[430px] sm:h-[480px] ${COLS}`}>
        <div role="group" aria-label={matchCopy.tech[locale]} className="grid grid-rows-4 gap-2.5">
          {matchTechs.map((t, i) => (
            <button
              key={t.name.ko}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={`rounded-md px-3.5 text-left text-[clamp(15.5px,1.75vw,24px)] font-bold leading-[1.35] tracking-[-0.035em] transition-colors duration-300 sm:px-7 ${
                i === active ? "bg-ink text-white" : "bg-fog text-ink hover:bg-sky"
              }`}
            >
              {t.name[locale]}
            </button>
          ))}
        </div>

        <div aria-hidden="true" className="relative">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            {matchTechs.flatMap((t, i) =>
              t.to.map((b) => <path key={`${i}-${b}`} d={curve(i, b)} fill="none" stroke="#dae2ef" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />),
            )}
          </svg>
          <svg key={active} viewBox="0 0 100 100" preserveAspectRatio="none" className="bz-stretch absolute inset-0 h-full w-full overflow-visible">
            {tech.to.map((b) => (
              <path key={b} d={curve(active, b)} fill="none" stroke="#12aebf" strokeWidth={5} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        </div>

        <ul className="grid grid-rows-6 gap-2">
          {matchBuyers.map((b, i) => {
            const on = tech.to.includes(i);
            return (
              <li
                key={b.ko}
                className={`flex items-center rounded-md px-3.5 text-[clamp(14.5px,1.45vw,20px)] leading-[1.35] tracking-[-0.03em] transition-colors duration-500 sm:px-6 ${
                  on ? "bg-teal font-bold text-night delay-200" : "bg-fog text-ink-soft"
                }`}
              >
                {b[locale]}
              </li>
            );
          })}
        </ul>
      </div>
      <p aria-live="polite" className="mt-6 text-[17px] leading-[1.7] sm:text-[19px]">
        <span className="sr-only">
          {tech.name[locale]}: {tech.to.map((b) => matchBuyers[b][locale]).join(", ")}.{" "}
        </span>
        <span key={active} className="bz-swap block font-bold">
          {tech.why[locale]}
        </span>
        <span className="mt-1 block text-[14.5px] text-ink-mute">{matchCopy.example[locale]}</span>
      </p>
    </div>
  );
}
