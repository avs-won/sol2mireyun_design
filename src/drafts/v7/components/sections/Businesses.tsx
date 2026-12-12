"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, entityHighlights, type BusinessSlug, type Locale } from "@/drafts/v7/content/businesses";
import { businessesSectionContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

const photoFocus: Record<BusinessSlug, string> = {
  ip: "object-[50%_46%]",
  biz: "object-[46%_45%]",
  dream: "object-[50%_42%]",
};

/**
 * 섹션 2 — 미래연 그룹을 이루는 3개 독립 법인 (v7)
 * - 2026-12-12 고도화: Philosophy의 선순환 다이어그램을 제거하고 그 역할을 이 섹션으로 통합
 *   (선순환 단계 라벨 → 다음 단계 화살표, 역할 한 줄, 상세 페이지 섹션으로 가는 "주요 업무" 링크,
 *    데스크톱에서 한 법인에 올리면 나머지가 물러나는 포커스 효과)
 * - Richemont(직각 3단 풀블리드 메종 타일) × Investor AB(1px 건축 헤어라인 분할 · 법인격 명시)
 *   × 한화(대형 비주얼) × BLT(원형 컬러 화살표 ↗)
 * - 파스텔 SaaS 카드 · 장식 번호 · 뷰 스위처를 배제하고, 순백(#FFFFFF) 단일 캔버스 위에
 *   3개 독립 법인의 실체(특허법률사무소 · 주식회사 · 사단법인)와 시그니처 딥톤을 명확히 대조합니다.
 */
export default function Businesses({ locale }: Props) {
  const t = businessesSectionContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v7-biz-title]",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          ease: "power4.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 88%",
            once: true,
          },
        },
      );

      const cols = gsap.utils.toArray<HTMLElement>("[data-v7-entity-col]");
      cols.forEach((col, i) => {
        const media = col.querySelector<HTMLElement>("[data-v7-entity-media]");
        const img = col.querySelector<HTMLElement>("[data-v7-entity-img]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: col,
            start: "top 95%",
            once: true,
          },
          delay: i * 0.06,
        });

        if (media) {
          tl.fromTo(
            media,
            { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.75 },
            { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.75, ease: "power4.out" },
          );
        }
        if (img) {
          tl.fromTo(img, { scale: 1.07 }, { scale: 1, duration: 0.95, ease: "power3.out" }, "<");
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={rootRef} id="businesses" className="relative bg-paper py-20 text-ink sm:py-28">
      <div className="v7-container">
        {/* BLT × Richemont 결 정갈한 섹션 헤더 */}
        <div className="grid gap-5 pb-12 lg:grid-cols-12 lg:items-end lg:pb-14">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-bold tracking-[0.14em] text-ink-mute">{t.kicker}</p>
            <h2 className="v7-heading mt-3 text-ink">
              <span className="v7-line-mask">
                <span data-v7-biz-title className="block">
                  {t.title}
                  <span className="text-biz" aria-hidden="true">
                    .
                  </span>
                </span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <p className="max-w-[50ch] text-[15.5px] leading-[1.76] text-ink-soft">{t.lead}</p>
          </div>
        </div>

        {/* 1px 헤어라인 3등분 법인 그리드 — 한 법인에 올리면 나머지는 한 톤 물러남(데스크톱) */}
        <div className="group/grid grid border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-line lg:border-x">
          {businesses.map((biz, idx) => {
            const hl = entityHighlights[biz.slug];
            const pageHref = asset(`${basePrefix}/${biz.slug}`);
            const isLast = idx === businesses.length - 1;
            return (
              <article
                key={biz.slug}
                data-v7-entity-col
                style={{ "--accent-color": biz.theme.accent } as CSSProperties}
                className="group relative flex flex-col border-b border-line py-9 transition-[opacity,background-color] duration-500 last:border-b-0 hover:bg-stone/55 lg:border-b-0 lg:px-7 lg:py-10 lg:group-hover/grid:opacity-60 lg:hover:opacity-100!"
              >
                {/* 상단: 선순환 단계 + 다음 단계 화살표 / 법인격 */}
                <div className="flex items-center justify-between gap-3 pb-4">
                  <span className="inline-flex items-center gap-2 text-[13px] font-bold tracking-[-0.01em]" style={{ color: biz.theme.accent }}>
                    {hl.cycleTitle[locale]}
                    <span aria-hidden="true" className="text-ink-mute transition-transform duration-500 group-hover:translate-x-1">
                      {isLast ? "↺" : "→"}
                    </span>
                    <span className="sr-only">({isLast ? t.loopHint : t.nextHint})</span>
                  </span>
                  <span className="text-[12px] font-medium text-ink-mute">{biz.entityType[locale]}</span>
                </div>

                {/* 실사 프레임 + 이름 = 법인 페이지 링크 (새 탭) */}
                <a href={pageHref} target="_blank" rel="noopener noreferrer" className="block">
                  <div
                    data-v7-entity-media
                    className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian lg:aspect-[4/3.2]"
                  >
                    <div data-v7-entity-img className="absolute inset-0">
                      <Image
                        src={asset(biz.theme.image)}
                        alt={biz.theme.imageAlt[locale]}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        priority={biz.slug === "ip"}
                        className={`v7-photo-zoom object-cover group-hover:scale-[1.04] ${photoFocus[biz.slug]}`}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 z-10 h-[3px] origin-left scale-x-[0.22] transition-transform duration-500 ease-out group-hover:scale-x-100"
                      style={{ backgroundColor: biz.theme.accent }}
                    />
                  </div>
                  <h3 className="mt-7 text-[clamp(21px,1.8vw,26px)] font-bold leading-[1.24] tracking-[-0.03em] text-ink">
                    {biz.name[locale]}
                  </h3>
                  <span className="sr-only">({t.newTabHint})</span>
                </a>

                {/* 본문: 역할 한 줄 + 설명 */}
                <p className="mt-3 text-[16px] font-semibold leading-[1.5] tracking-[-0.02em] text-ink">{hl.headline[locale]}</p>
                <p className="mt-2.5 text-[14.5px] leading-[1.72] text-ink-soft">{hl.body[locale]}</p>

                {/* 주요 업무 — 상세 페이지 섹션으로 바로 이동 */}
                <div className="mt-6">
                  <p className="text-[12px] font-bold tracking-[0.04em] text-ink-mute">{t.servicesLabel}</p>
                  <ul className="mt-2 border-t border-line">
                    {hl.services[locale].map((svc) => (
                      <li key={svc.label} className="border-b border-line">
                        {svc.anchor ? (
                          <a
                            href={`${pageHref}#${svc.anchor}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/svc flex items-center justify-between gap-3 py-2.5 text-[14px] font-medium text-ink-soft transition-colors hover:text-[var(--accent-color)]"
                          >
                            <span>{svc.label}</span>
                            <span
                              aria-hidden="true"
                              className="text-[12px] opacity-0 transition-all duration-300 group-hover/svc:translate-x-0.5 group-hover/svc:opacity-100"
                            >
                              ↗
                            </span>
                          </a>
                        ) : (
                          <span className="block py-2.5 text-[14px] font-medium text-ink-soft">{svc.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 하단 CTA */}
                <div className="mt-auto pt-7">
                  <a
                    href={pageHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between pt-1"
                  >
                    <span className="text-[14px] font-bold text-ink transition-colors group-hover:text-[var(--accent-color)]">
                      <span className="v7-roll">
                        <span className="v7-roll-track">
                          <span className="v7-roll-copy">{t.openSiteShort}</span>
                          <span aria-hidden="true" className="v7-roll-clone">
                            {t.openSiteShort}
                          </span>
                        </span>
                      </span>
                      <span className="sr-only">
                        {" "}
                        — {biz.name[locale]} ({t.newTabHint})
                      </span>
                    </span>
                    <span aria-hidden="true" className="v7-circle-arrow text-[14px] font-bold">
                      ↗
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
