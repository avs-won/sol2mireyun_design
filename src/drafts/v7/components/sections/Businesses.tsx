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
 * - 2026-12-14 시각화: "한눈에 파악" 피드백 → 사진을 패널 전체에 깔고 이름·역할 한 줄만 먼저 노출.
 *   패널 아래쪽은 법인 고유색으로 물들어 색만 봐도 법인이 구분됨. 데스크톱(마우스 사용)에서는
 *   올린 패널이 넓어지며 주요 업무 칩이 펼쳐지고, 모바일·터치에서는 항상 펼쳐진 상태(v7.css `.v7-ent`).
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

        {/* 풀하이트 사진 패널 3개 — 사진·이름·역할 한 줄만 먼저 보이고,
            데스크톱에서 올리면(또는 키보드 포커스) 그 패널이 넓어지며 주요 업무가 펼쳐짐 */}
        <div className="flex flex-col gap-2 lg:h-[clamp(540px,72vh,700px)] lg:flex-row">
          {businesses.map((biz, idx) => {
            const hl = entityHighlights[biz.slug];
            const pageHref = asset(`${basePrefix}/${biz.slug}`);
            const isLast = idx === businesses.length - 1;
            return (
              <article
                key={biz.slug}
                data-v7-entity-col
                style={{ "--accent-color": biz.theme.accent } as CSSProperties}
                className="v7-ent group relative isolate flex min-h-[500px] flex-col overflow-hidden bg-obsidian text-white sm:min-h-[460px] lg:min-h-0"
              >
                <div data-v7-entity-media className="absolute inset-0 -z-10">
                  <div data-v7-entity-img className="absolute inset-0">
                    <Image
                      src={asset(biz.theme.image)}
                      alt={biz.theme.imageAlt[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={biz.slug === "ip"}
                      className={`v7-photo-zoom object-cover group-hover:scale-[1.04] ${photoFocus[biz.slug]}`}
                    />
                  </div>
                  {/* 위는 살짝 어둡게(라벨 가독성), 아래는 법인 고유색으로 물듦 */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, rgba(9,11,14,0.5) 0%, rgba(9,11,14,0.08) 26%, rgba(9,11,14,0.28) 50%, ${biz.theme.accent}f2 100%)`,
                    }}
                  />
                </div>

                {/* 상단: 선순환 단계 / 법인격 */}
                <div className="flex items-start justify-between gap-3 p-6 sm:p-7">
                  <span className="inline-flex items-center gap-2 border border-white/30 bg-black/20 px-3 py-1.5 text-[13px] font-bold tracking-[-0.01em] backdrop-blur-sm">
                    {hl.cycleTitle[locale]}
                    <span aria-hidden="true" className="text-white/70">
                      {isLast ? "↺" : "→"}
                    </span>
                    <span className="sr-only">({isLast ? t.loopHint : t.nextHint})</span>
                  </span>
                  <span className="pt-1.5 text-right text-[12.5px] font-medium text-white/80">{biz.entityType[locale]}</span>
                </div>

                {/* 하단: 이름 · 역할 한 줄 → (펼침) 주요 업무 · 바로가기 */}
                <div className="mt-auto p-6 sm:p-7 lg:p-8">
                  <h3 className="text-[clamp(26px,2.3vw,36px)] font-bold leading-[1.18] tracking-[-0.035em]">
                    <a
                      href={pageHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
                    >
                      {biz.name[locale]}
                      <span className="sr-only"> ({t.newTabHint})</span>
                    </a>
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[16px] font-medium leading-[1.55] tracking-[-0.02em] text-white/88 sm:text-[17px]">
                    {hl.headline[locale]}
                  </p>

                  <div className="v7-ent-reveal grid">
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-6 text-[12px] font-bold tracking-[0.06em] text-white/65">{t.servicesLabel}</p>
                      <ul className="relative z-10 mt-2.5 flex flex-wrap gap-2">
                        {hl.services[locale].map((svc) => (
                          <li key={svc.label}>
                            {svc.anchor ? (
                              <a
                                href={`${pageHref}${svc.path ?? ""}#${svc.anchor}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 border border-white/35 bg-black/15 px-3 py-1.5 text-[13.5px] font-semibold backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-ink"
                              >
                                {svc.label}
                                <span aria-hidden="true" className="text-[11px]">
                                  ↗
                                </span>
                              </a>
                            ) : (
                              <span className="inline-flex border border-white/35 bg-black/15 px-3 py-1.5 text-[13.5px] font-semibold backdrop-blur-sm">
                                {svc.label}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/25 pt-5">
                    <span className="text-[14px] font-bold">
                      <span className="v7-roll">
                        <span className="v7-roll-track">
                          <span className="v7-roll-copy">{t.openSiteShort}</span>
                          <span aria-hidden="true" className="v7-roll-clone">
                            {t.openSiteShort}
                          </span>
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-[14px] font-bold transition-[background-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-[var(--accent-color)]"
                    >
                      ↗
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
