"use client";

import { useState } from "react";
import type { Locale } from "../i18n";
import { smk, type SmkPart } from "../content/technology";

/** 기술소개서(SMK) 한 장 — 항목을 누르면 종이 위 해당 자리가 채워진다. 글 대신 자리만 보여 주는 도식이다 */
export default function SmkSheet({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<SmkPart>("line");
  const zone = (id: SmkPart) =>
    `cursor-pointer rounded-[5px] p-3 transition-colors duration-300 sm:p-4 ${active === id ? "bg-teal-soft text-teal-deep" : "bg-fog text-line-strong hover:bg-sky"}`;
  const name = (id: SmkPart) => smk.parts.find((p) => p.id === id)!.name[locale];
  const tag = (id: SmkPart) => <p className={`text-[13px] font-bold leading-[1.4] sm:text-[14px] ${active === id ? "text-teal-deep" : "text-ink-mute"}`}>{name(id)}</p>;
  const bar = (w: string, h = "h-[7px]") => <span className={`mt-2 block rounded-full bg-current ${h}`} style={{ width: w }} />;

  return (
    <div data-bz-reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <ul className="order-2 border-t border-line-strong lg:order-1">
        {smk.parts.map((p) => {
          const on = active === p.id;
          return (
            <li key={p.id} className="border-b border-line-strong">
              <button type="button" aria-pressed={on} onClick={() => setActive(p.id)} className="group w-full py-4 text-left sm:py-5">
                <span className={`block text-[clamp(19px,1.7vw,24px)] leading-[1.4] tracking-[-0.035em] transition-colors ${on ? "font-bold text-ink" : "font-light text-ink-soft group-hover:text-ink"}`}>
                  <span className={`bz-under ${on ? "is-on" : ""}`}>{p.name[locale]}</span>
                </span>
                <span className="mt-1.5 block text-[16px] leading-[1.7] text-ink-soft">{p.body[locale]}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="order-1 bg-sky px-5 py-10 sm:px-14 sm:py-14 lg:order-2" aria-hidden="true">
        <div className="mx-auto max-w-[430px] rotate-[-1.4deg] bg-paper p-5 shadow-[0_30px_60px_-34px_rgba(21,30,72,0.5)] sm:p-7">
          <p className="mb-4 text-[15px] font-bold">{smk.sheet[locale]}</p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className={`col-span-2 ${zone("line")}`} onClick={() => setActive("line")}>
              {tag("line")}
              {bar("88%", "h-3")}
            </div>
            <div className={zone("problem")} onClick={() => setActive("problem")}>
              {tag("problem")}
              {bar("100%")}
              {bar("84%")}
              {bar("92%")}
              {bar("56%")}
            </div>
            <div className={`row-span-2 ${zone("diagram")}`} onClick={() => setActive("diagram")}>
              {tag("diagram")}
              <svg viewBox="0 0 120 150" className="mt-3 w-full" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
                <rect x="34" y="6" width="52" height="30" rx="5" />
                <path d="M60 36v24M60 60H27v18M60 60h33v18" />
                <circle cx="27" cy="94" r="16" />
                <circle cx="93" cy="94" r="16" />
                <path d="M27 110v20h66v-20M60 130v14" />
              </svg>
            </div>
            <div className={zone("use")} onClick={() => setActive("use")}>
              {tag("use")}
              <span className="mt-3 flex gap-2">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="block aspect-square flex-1 rounded-[4px] bg-current" />
                ))}
              </span>
            </div>
            <div className={`col-span-2 ${zone("rights")}`} onClick={() => setActive("rights")}>
              {tag("rights")}
              <span className="flex items-end gap-4">
                <span className="flex-1">
                  {bar("90%")}
                  {bar("68%")}
                </span>
                <span className="block h-9 w-9 rounded-full border-[5px] border-current" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
