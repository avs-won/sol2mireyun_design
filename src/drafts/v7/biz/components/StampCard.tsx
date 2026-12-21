"use client";

import { useState } from "react";
import type { Locale } from "../i18n";
import { certCopy, certs, type Cert } from "../content/growth";
import { Icon } from "./ui";

const TONE: Record<Cert["tone"], string> = { 1: "#0a7685", 2: "#157cab", 3: "#2168b4", 4: "#2349a0", 5: "#1e2a5e" };

/**
 * 인증 도장 카드 — 갖춘 인증을 누르면 카드에 도장이 찍히고, 다음에 검토할 인증을 알려 준다.
 * detailed: 기업성장 페이지에서는 인증마다 한 줄 설명을 함께 보여 준다.
 */
export default function StampCard({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const [owned, setOwned] = useState<string[]>([]);
  const toggle = (id: string) => setOwned((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const next = certs.find((c) => !owned.includes(c.id));

  return (
    <div data-bz-reveal className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <ul className={detailed ? "" : "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:content-start"}>
        {certs.map((c) => {
          const on = owned.includes(c.id);
          return (
            <li key={c.id} className={detailed ? "border-b border-line-strong first:border-t" : ""}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(c.id)}
                className={`flex h-full w-full items-center gap-3.5 text-left transition-colors ${
                  detailed ? "py-4 hover:text-teal-deep" : `min-h-[58px] rounded-md px-4 py-3 ${on ? "bg-ink text-white" : "bg-paper hover:bg-sky"}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[5px] border-[1.5px] ${
                    on ? "border-teal bg-teal text-night" : "border-line-strong bg-paper text-transparent"
                  }`}
                >
                  <Icon name="check" size={16} />
                </span>
                <span>
                  <span className="block text-[16.5px] font-bold leading-[1.4]">{c.name[locale]}</span>
                  {detailed && <span className="mt-0.5 block text-[15px] leading-[1.6] text-ink-soft">{c.what[locale]}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col rounded-md bg-paper p-6 shadow-[0_30px_60px_-44px_rgba(21,30,72,0.55)] sm:p-9 lg:self-start">
        <p className="border-b border-line pb-5 text-[19px] font-bold tracking-[-0.03em]">{certCopy.card[locale]}</p>
        <ul aria-hidden="true" className="my-7 grid flex-1 grid-cols-4 content-center justify-items-center gap-x-2 gap-y-4 sm:gap-y-6">
          {certs.map((c) => {
            const on = owned.includes(c.id);
            return (
              <li key={c.id} className="relative grid aspect-square w-full max-w-[124px] place-items-center rounded-full border border-dashed border-line-strong">
                <span className="whitespace-pre-line text-center text-[12.5px] leading-[1.35] text-ink-mute sm:text-[14px]">{on ? "" : c.short[locale]}</span>
                {on && (
                  <span
                    className="bz-stamp absolute inset-[-3px] grid place-items-center rounded-full border-[3px] sm:border-4"
                    style={{ ["--r" as string]: `${c.tilt}deg`, borderColor: TONE[c.tone], color: TONE[c.tone], boxShadow: `inset 0 0 0 3px #ffffff, inset 0 0 0 4px ${TONE[c.tone]}` }}
                  >
                    <span className="whitespace-pre-line text-center text-[14px] font-extrabold leading-[1.2] tracking-[-0.04em] sm:text-[19px]">{c.short[locale]}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <div aria-live="polite" className="rounded-md bg-sky p-5 sm:p-6">
          <p className="text-[14.5px] text-ink-soft">{certCopy.next[locale]}</p>
          <div key={next?.id ?? "all"} className="bz-swap">
            <p className="mt-0.5 text-[21px] font-bold tracking-[-0.03em]">{next ? next.name[locale] : certCopy.allName[locale]}</p>
            <p className="mt-1.5 text-[16px] leading-[1.7] text-ink-soft">{next ? next.next[locale] : certCopy.all[locale]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
