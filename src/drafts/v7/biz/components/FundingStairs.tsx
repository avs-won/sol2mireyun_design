"use client";

import { useState } from "react";
import { bizHref, type Locale } from "../i18n";
import { fundFilters, fundingCopy, funds, type Fund, type FundKind } from "../content/funding";
import { Icon, Lines, MoreLink } from "./ui";

/** 계단 색 · 높이 — 왼쪽(갚는 자금)에서 오른쪽(투자)으로 오르며 로고 청록에서 로고 남색이 된다 */
const STEPS = [
  { bg: "bg-step-1", text: "text-night", sub: "text-night/80", rule: "border-night/25", h: 316, w: "66%" },
  { bg: "bg-step-2", text: "text-white", sub: "text-white/85", rule: "border-white/28", h: 384, w: "74.5%" },
  { bg: "bg-step-3", text: "text-white", sub: "text-white/85", rule: "border-white/28", h: 496, w: "83%" },
  { bg: "bg-step-4", text: "text-white", sub: "text-white/85", rule: "border-white/28", h: 608, w: "91.5%" },
  { bg: "bg-step-5", text: "text-white", sub: "text-white/85", rule: "border-white/28", h: 720, w: "100%" },
] as const;

function Detail({ fund, locale, i }: { fund: Fund; locale: Locale; i: number }) {
  const s = STEPS[i];
  const rows: Array<[string, string]> = [
    [fundingCopy.from[locale], fund.from[locale].join(", ")],
    [fundingCopy.fit[locale], fund.fit[locale]],
    [fundingCopy.prepare[locale], fund.prepare[locale]],
  ];
  return (
    <>
      <p className="text-[16px] leading-[1.65]">{fund.summary[locale]}</p>
      <dl className="mt-4 text-[14.5px] leading-[1.6]">
        {rows.map(([k, v]) => (
          <div key={k} className={`grid grid-cols-[84px_1fr] gap-2 border-t py-2 ${s.rule}`}>
            <dt className={s.sub}>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** 자금 계단 — 다섯 가지 자금을 오르는 계단으로 세우고, 누른 칸이 넓어지며 조건이 나온다 */
export default function FundingStairs({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const [kind, setKind] = useState<FundKind | "all">("all");
  const match = (f: Fund) => kind === "all" || f.kinds.includes(kind);

  const pickKind = (k: FundKind | "all") => {
    setKind(k);
    if (k === "all" || funds[active].kinds.includes(k)) return;
    setActive(funds.findIndex((f) => f.kinds.includes(k)));
  };

  return (
    <section id="funding-stairs" className="overflow-hidden bg-fog pt-20 sm:pt-28">
      <div className="bz-container relative lg:min-h-[840px]">
        <div className="relative z-10 max-w-[440px] pb-10 lg:pb-0">
          <p className="mb-3 text-[16px] font-bold text-teal-deep">{locale === "ko" ? "IP금융" : "IP finance"}</p>
          <h2 className="bz-h2">
            <Lines text={fundingCopy.homeTitle[locale]} />
          </h2>
          <p data-bz-reveal className="mt-5 text-[16.5px] leading-[1.75] text-ink-soft">
            {fundingCopy.homeLead[locale]}
          </p>
          <div data-bz-reveal role="group" aria-label={fundingCopy.filterLabel[locale]} className="mt-6 flex flex-wrap gap-x-5">
            {fundFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={kind === f.id}
                onClick={() => pickKind(f.id)}
                className={`border-b-2 py-2 text-[15.5px] font-bold transition-colors ${
                  kind === f.id ? "border-teal text-ink" : "border-transparent text-ink-mute hover:text-ink"
                }`}
              >
                {f.label[locale]}
              </button>
            ))}
          </div>
        </div>

        {/* 넓은 화면: 섹션 바닥을 딛고 오르는 계단 */}
        <div className="bz-stairs pointer-events-none absolute inset-x-[var(--gutter)] bottom-0 hidden lg:flex">
          {funds.map((f, i) => {
            const s = STEPS[i];
            return (
              <div
                key={f.id}
                className={`bz-stair pointer-events-auto ${s.bg} ${s.text}`}
                data-active={i === active}
                data-dim={!match(f)}
                style={{ height: i === 0 && locale !== "ko" ? s.h + 48 : s.h }}
              >
                <div className="p-5 xl:p-6">
                  <button
                    type="button"
                    aria-expanded={i === active}
                    aria-controls={`stair-${f.id}`}
                    onClick={() => setActive(i)}
                    className={`block w-full text-left after:absolute after:inset-0 ${locale === "ko" ? "whitespace-nowrap" : ""}`}
                  >
                    <span className="block text-[23px] font-bold leading-[1.3] tracking-[-0.04em]">{f.name[locale]}</span>
                    <span className={`mt-1 block text-[14.5px] ${s.sub}`}>{f.nature[locale]}</span>
                  </button>
                  <div id={`stair-${f.id}`} className="bz-stair-detail pt-3.5">
                    <Detail fund={f} locale={locale} i={i} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 좁은 화면: 아래로 갈수록 넓어지는 계단 */}
        <ul className="-mr-[var(--gutter)] space-y-1.5 lg:hidden">
          {funds.map((f, i) => {
            const s = STEPS[i];
            const on = i === active;
            return (
              <li
                key={f.id}
                className={`ml-auto rounded-l-md transition-[width,opacity] duration-500 ease-stroke ${s.bg} ${s.text} ${match(f) ? "" : "opacity-25"}`}
                style={{ width: on ? "100%" : s.w }}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`stair-m-${f.id}`}
                  onClick={() => setActive(i)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span>
                    <span className="block text-[19px] font-bold leading-[1.35] tracking-[-0.03em]">{f.name[locale]}</span>
                    <span className={`block text-[14px] ${s.sub}`}>{f.nature[locale]}</span>
                  </span>
                  <Icon name="down" size={20} className={`transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
                </button>
                <div id={`stair-m-${f.id}`} className="bz-fold" data-open={on}>
                  <div>
                    <div className="px-5 pb-6">
                      <Detail fund={f} locale={locale} i={i} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="bg-paper">
        <div className="bz-container flex justify-end pt-7">
          <MoreLink href={bizHref(locale, "finance")}>{fundingCopy.more[locale]}</MoreLink>
        </div>
      </div>
    </section>
  );
}
