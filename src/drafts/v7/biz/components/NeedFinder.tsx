"use client";

import { useState } from "react";
import { bizHref, type Locale } from "../i18n";
import { needCopy, needs, type Need } from "../content/home";
import { Icon, SectionHead } from "./ui";

function Panel({ need, locale }: { need: Need; locale: Locale }) {
  return (
    <div className="bz-swap">
      <p className="text-[16px] font-bold text-teal">{need.area[locale]}</p>
      <p className="mt-6 text-[14.5px] text-white/65">{needCopy.order[locale]}</p>
      <ol className="mt-3">
        {need.steps[locale].map((s) => (
          <li key={s} className="flex gap-3.5 border-t border-white/16 py-3.5 text-[17px] leading-[1.6] sm:text-[18px]">
            <Icon name="check" size={20} className="mt-1 text-teal" />
            {s}
          </li>
        ))}
      </ol>
      <p className="mt-5 text-[14.5px] text-white/65">{needCopy.prepare[locale]}</p>
      <p className="mt-1.5 text-[16px] leading-[1.7]">{need.prepare[locale].join(", ")}</p>
      <a href={bizHref(locale, need.page, need.hash)} className="bz-btn bz-btn-teal mt-8">
        {needCopy.more[locale]} <Icon name="arrow" size={18} />
      </a>
    </div>
  );
}

/** 지금 필요한 것 고르기 — 회사 말로 된 다섯 문장을 누르면 하는 일 · 준비 자료 · 갈 곳이 바로 나온다 */
export default function NeedFinder({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);

  return (
    <section id="needs" className="bz-container py-20 sm:py-28 lg:py-32">
      <div className="grid gap-x-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <SectionHead title={needCopy.title[locale]} className="pb-8 sm:pb-12" />
          <ul data-bz-reveal className="border-t border-line-strong">
            {needs.map((n, i) => {
              const on = i === active;
              return (
                <li key={n.id} className="border-b border-line-strong">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`need-${n.id} need-panel`}
                    onClick={() => setActive(i)}
                    className={`flex w-full items-center justify-between gap-5 py-5 text-left text-[clamp(20px,2.1vw,30px)] leading-[1.4] tracking-[-0.04em] transition-[color,padding] duration-300 sm:py-6 ${
                      on ? "font-bold text-ink lg:pl-1" : "font-light text-ink-soft hover:text-ink"
                    }`}
                  >
                    <span className={`bz-under ${on ? "is-on" : ""}`}>{n.label[locale]}</span>
                    <Icon name="arrow" size={24} className={`transition-[opacity,transform] duration-300 max-lg:rotate-90 ${on ? "text-teal-deep opacity-100" : "opacity-35 lg:-translate-x-2"}`} />
                  </button>
                  {/* 좁은 화면: 누른 문장 바로 아래에 펼친다 */}
                  <div id={`need-${n.id}`} className="bz-fold lg:hidden" data-open={on}>
                    <div>
                      <div className="mb-6 rounded-md bg-ink p-6 text-white">
                        <Panel need={n} locale={locale} />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div id="need-panel" aria-live="polite" className="hidden min-h-[560px] flex-col justify-end rounded-md bg-ink p-10 text-white lg:flex xl:p-12">
          <Panel key={needs[active].id} need={needs[active]} locale={locale} />
        </div>
      </div>
    </section>
  );
}
