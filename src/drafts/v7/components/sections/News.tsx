"use client";

import { useState } from "react";
import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v7/content/businesses";
import { newsSectionContent } from "@/drafts/v7/content/group";
import { newsItems, newsKindLabel } from "@/drafts/v7/content/news";

type Props = {
  locale: Locale;
};

/**
 * 소식·자료 — 한 줄 목록. 행을 누르면 요약이 펼쳐지고 계열사 홈페이지(새 탭)의 해당 위치로 갈 수 있다.
 */
export default function News({ locale }: Props) {
  const t = newsSectionContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="news" className="relative bg-paper py-16 text-ink sm:py-20">
      <div className="v7-container">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block lg:pt-4">
            <h2 className="text-[clamp(22px,2vw,28px)] font-bold tracking-[-0.03em] text-ink">{t.title}</h2>
          </div>

          <div className="lg:col-span-9">
            <ul className="divide-y divide-line border-y border-line">
              {newsItems.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `v7-news-panel-${item.id}`;
                const accentColor = getBusiness(item.scope).theme.accent;

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group grid w-full items-center gap-2 py-5 text-left transition-colors hover:bg-stone/60 sm:grid-cols-12 sm:gap-4"
                    >
                      <span className="flex items-baseline gap-2.5 sm:col-span-3">
                        <span className="text-[13px] font-medium text-ink-mute">{newsKindLabel[item.kind][locale]}</span>
                        <span className="text-[13.5px] font-bold" style={{ color: accentColor }}>
                          {item.sourceLabel[locale]}
                        </span>
                      </span>

                      <span className="text-[16px] font-semibold leading-[1.45] tracking-[-0.02em] text-ink sm:col-span-7">
                        {item.title[locale]}
                      </span>

                      <span className="flex items-center justify-between gap-3 sm:col-span-2 sm:justify-end">
                        <span className="text-[13px] tabular-nums text-ink-mute">{item.date}</span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex size-5 items-center justify-center text-[15px] leading-none text-ink-mute transition-transform duration-300 group-hover:text-ink ${
                            isOpen ? "rotate-45 text-ink" : "rotate-0"
                          }`}
                        >
                          +
                        </span>
                      </span>
                      <span className="sr-only">{isOpen ? t.collapseLabel : t.expandLabel}</span>
                    </button>

                    <div id={panelId} data-open={isOpen} className="v7-accordion" aria-hidden={!isOpen}>
                      <div>
                        <div className="bg-stone px-4 py-4 sm:grid sm:grid-cols-12 sm:gap-4 sm:px-5">
                          <div className="hidden sm:col-span-3 sm:block" aria-hidden="true" />
                          <div className="sm:col-span-9">
                            <p className="max-w-[60ch] text-[15px] leading-[1.74] text-ink-soft">
                              {item.detail[locale]}
                            </p>
                            <div className="mt-3">
                              <a
                                href={asset(`${basePrefix}/${item.scope}${item.path}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isOpen ? 0 : -1}
                                className="v7-link-line text-[14px] font-bold"
                                style={{ color: accentColor }}
                              >
                                <span>{t.visitSource}</span>
                                <span aria-hidden="true">↗</span>
                                <span className="sr-only">({t.newTabHint})</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
