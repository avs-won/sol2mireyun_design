import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v6/content/businesses";
import { newsSectionContent } from "@/drafts/v6/content/group";
import { newsItems, type NewsScope } from "@/drafts/v6/content/news";

type Props = {
  locale: Locale;
};

/**
 * 섹션 5 — 주요 소식 (Pure White · 초간결 3행 리스트)
 * - 영문 라벨·리드 문단·배경 전환을 덜어내고 Values 섹션과 같은 흰 바탕에서 이어지도록 정제 (2026-12-08)
 */
export default function News({ locale }: Props) {
  const t = newsSectionContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";

  const getScopeColor = (scope: NewsScope) => {
    if (scope === "group") return "#8a6932";
    return getBusiness(scope).theme.accent;
  };

  return (
    <section id="news" data-rail-theme="light" className="relative bg-paper py-20 text-ink sm:py-24">
      <div className="v6-wrap">
        <h2 className="pb-8 text-[clamp(26px,2.6vw,38px)] font-bold leading-[1.2] tracking-[-0.032em] text-ink">
          {t.title}
        </h2>

        <ul className="divide-y divide-hairline border-y border-hairline">
          {newsItems.map((item) => {
            const color = getScopeColor(item.scope);
            const isBiz = item.scope !== "group";
            const rowContent = (
              <div className="grid items-center gap-3 py-5 transition-colors group-hover:bg-stone/50 lg:grid-cols-12 lg:gap-6">
                <div className="flex items-center gap-2.5 lg:col-span-3">
                  <span className="size-2 shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span className="text-[13px] font-bold text-ink">{item.sourceLabel[locale]}</span>
                </div>

                <div className="min-w-0 lg:col-span-7">
                  <h3 className="text-[16.5px] font-bold leading-[1.4] tracking-[-0.02em] text-ink group-hover:text-bronze">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-1 truncate text-[14px] text-ink-mute">{item.summary[locale]}</p>
                </div>

                <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                  <span className="text-[13px] font-medium tabular-nums text-ink-mute">{item.date}</span>
                  {isBiz && (
                    <span
                      aria-hidden="true"
                      className="text-[14px] font-bold text-ink-mute transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-ink"
                    >
                      ↗
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <li key={item.id}>
                {isBiz ? (
                  <a
                    href={asset(`${basePrefix}/${item.scope}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    {rowContent}
                  </a>
                ) : (
                  <div className="group">{rowContent}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
