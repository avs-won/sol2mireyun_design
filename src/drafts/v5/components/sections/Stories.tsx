"use client";

import { useEffect, useState } from "react";
import { getAffiliate, type Locale } from "@/drafts/v5/content/affiliates";
import { caseStories, storiesSectionContent } from "@/drafts/v5/content/group";
import { resultGroups } from "@/content/results";

type Props = {
  locale: Locale;
};

/** 한화 뉴스룸 스타일의 정돈된 다크 에디토리얼 사례·소식 섹션 */
export default function Stories({ locale }: Props) {
  const t = storiesSectionContent[locale];
  const [filter, setFilter] = useState<"all" | "ip" | "biz" | "update">("all");
  const [archiveOpen, setArchiveOpen] = useState(false);

  const visible = filter === "all" ? caseStories : caseStories.filter((c) => c.category === filter);

  useEffect(() => {
    if (!archiveOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setArchiveOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [archiveOpen]);

  return (
    <section id="stories" className="relative border-t border-line bg-bg py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 text-fg">{t.title}</h2>
          </div>
          <p className="text-[16px] leading-[1.78] text-fg-mute lg:col-span-5">{t.lead}</p>
        </div>

        {/* 필터 & 아카이브 버튼 */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <div role="tablist" aria-label={locale === "ko" ? "분류" : "Filter"} className="flex flex-wrap gap-2">
            {t.filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`min-h-10 rounded-full px-4 text-[14px] font-semibold transition-all ${
                    active
                      ? "bg-fg text-bg"
                      : "text-fg-mute hover:bg-white/[0.06] hover:text-fg"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="inline-flex min-h-10 items-center gap-2 text-[14px] font-semibold text-fg-soft transition-colors hover:text-accent-soft"
          >
            <span>{t.archiveBtn}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* 2열 미니멀 에디토리얼 사례 그리드 */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((item) => {
            const aff = getAffiliate(item.affiliate);
            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-8 transition-all duration-400 hover:-translate-y-1 hover:border-line-strong"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] opacity-75 transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: aff.theme.glow }}
                />

                <div>
                  <span className="text-[13px] font-semibold" style={{ color: aff.theme.text }}>
                    {item.tag[locale]}
                  </span>
                  <h3 className="mt-3.5 text-[21px] font-bold leading-[1.4] tracking-[-0.025em] text-fg">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.75] text-fg-mute">{item.summary[locale]}</p>
                </div>

                <p className="mt-7 border-t border-line pt-5 text-[14.5px] font-semibold" style={{ color: aff.theme.text }}>
                  {item.result[locale]}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* 보조 전체 수행실적 아카이브 모달 */}
      {archiveOpen && (
        <div
          className="fixed inset-0 z-[190] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t.archiveTitle}
        >
          <button
            type="button"
            aria-label={t.close}
            onClick={() => setArchiveOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />
          <div
            data-lenis-prevent
            className="relative z-10 flex max-h-[84vh] w-full max-w-[820px] flex-col overflow-hidden rounded-3xl border border-line bg-[#0d111a] text-fg shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-line px-7 py-6">
              <div>
                <h3 className="text-[22px] font-bold text-fg">{t.archiveTitle}</h3>
                <p className="mt-1.5 text-[14px] text-fg-mute">{t.archiveSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg hover:bg-fg hover:text-bg"
                aria-label={t.close}
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto px-7 py-6">
              <div className="space-y-8">
                {resultGroups.map((g) => (
                  <div key={g.key}>
                    <h4 className="sticky top-0 bg-[#0d111a]/95 py-2 text-[15.5px] font-bold text-accent-soft backdrop-blur-sm">
                      {g.short} ({g.items.length})
                    </h4>
                    <ul className="mt-2 divide-y divide-line border-t border-line text-[14px] text-fg-soft">
                      {g.items.map((item, idx) => (
                        <li key={idx} className="py-3 leading-[1.6]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
