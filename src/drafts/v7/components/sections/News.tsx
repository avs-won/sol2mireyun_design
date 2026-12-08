"use client";

import { useState } from "react";
import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v7/content/businesses";
import { newsSectionContent } from "@/drafts/v7/content/group";
import { newsItems, type NewsScope } from "@/drafts/v7/content/news";

type Props = {
  locale: Locale;
};

/**
 * 섹션 5 — 초슬림 주요 소식 스트립 (순백 #FFFFFF)
 * - 기존 거대한 500px 섹션을 약 절반 높이의 초슬림 1줄 뉴스 바로 다이어트
 * - 행 클릭 시 인라인 브리프 아코디언이 펼쳐지며 해당 법인 홈페이지(새 탭)로 이동 가능
 */
export default function News({ locale }: Props) {
  const t = newsSectionContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const [openId, setOpenId] = useState<string | null>(null);

  const getScopeColor = (scope: NewsScope) => {
    if (scope === "group") return "#111315";
    return getBusiness(scope).theme.accent;
  };

  return (
    <section id="news" className="relative bg-paper py-12 text-ink sm:py-14">
      <div className="v7-container">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* 좌측 3컬럼: 초간결 라벨 */}
          <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block lg:pt-3.5">
            <h2 className="text-[20px] font-bold tracking-[-0.03em] text-ink">
              {t.title}
              <span className="text-dream" aria-hidden="true">
                .
              </span>
            </h2>
            <p className="text-[12px] font-medium text-ink-mute lg:mt-1">NEWSROOM</p>
          </div>

          {/* 우측 9컬럼: 초슬림 1줄 3행 아코디언 */}
          <div className="lg:col-span-9">
            <ul className="divide-y divide-line border-y border-line">
              {newsItems.map((item) => {
                const isBiz = item.scope !== "group";
                const isOpen = openId === item.id;
                const panelId = `v7-news-panel-${item.id}`;
                const accentColor = getScopeColor(item.scope);

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group grid w-full items-center gap-2 py-3.5 text-left transition-colors hover:bg-stone/60 sm:grid-cols-12 sm:gap-4"
                    >
                      <span
                        className="text-[12.5px] font-bold sm:col-span-3"
                        style={{ color: accentColor }}
                      >
                        {item.sourceLabel[locale]}
                      </span>

                      <span className="text-[15px] font-semibold leading-[1.4] tracking-[-0.018em] text-ink sm:col-span-7">
                        {item.title[locale]}
                      </span>

                      <span className="flex items-center justify-between gap-3 sm:col-span-2 sm:justify-end">
                        <span className="text-[12.5px] tabular-nums text-ink-mute">{item.date}</span>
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
                            <p className="max-w-[60ch] text-[14px] leading-[1.74] text-ink-soft">
                              {item.detail[locale]}
                            </p>
                            {isBiz && (
                              <div className="mt-3">
                                <a
                                  href={asset(`${basePrefix}/${item.scope}`)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={isOpen ? 0 : -1}
                                  className="v7-link-line text-[13px] font-bold"
                                  style={{ color: accentColor }}
                                >
                                  <span>
                                    {item.sourceLabel[locale]} · {t.visitSource}
                                  </span>
                                  <span aria-hidden="true">↗</span>
                                  <span className="sr-only">({t.newTabHint})</span>
                                </a>
                              </div>
                            )}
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
