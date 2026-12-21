"use client";

import { useState } from "react";
import { bizHref, type Locale } from "../i18n";
import { faq } from "../content/home";
import { Icon, MoreLink } from "./ui";

/** 자주 묻는 질문 — `content/home.ts`의 faq.items에 추가하면 그대로 늘어난다. limit: 앞에서 몇 개만 */
export default function Faq({ locale, limit }: { locale: Locale; limit?: number }) {
  const [open, setOpen] = useState(-1);
  return (
    <ul data-bz-reveal className="border-t-2 border-ink">
      {faq.items.slice(0, limit).map((n, i) => {
        const on = open === i;
        return (
          <li key={n.q.ko} className="border-b border-line-strong">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-bold leading-[1.5] tracking-[-0.03em] hover:text-teal-deep sm:text-[19px]"
              >
                {n.q[locale]}
                <Icon name="plus" size={22} className={`transition-transform duration-300 ${on ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <div id={`faq-${i}`} className="bz-fold" data-open={on}>
              <div>
                <p className="max-w-[62ch] text-[16.5px] leading-[1.85] text-ink-soft">{n.a[locale]}</p>
                <div className="pb-7 pt-4">
                  <MoreLink href={bizHref(locale, n.page, n.hash)}>{faq.more[locale]}</MoreLink>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
