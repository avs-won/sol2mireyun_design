"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, entityHighlights, type BusinessSlug, type Locale } from "@/drafts/v7/content/businesses";
import { businessesSectionContent, navContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import EnterArrow from "../EnterArrow";

type Props = {
  locale: Locale;
};

const photoFocus: Record<BusinessSlug, string> = {
  ip: "object-[50%_46%]",
  biz: "object-[46%_45%]",
  dream: "object-[50%_42%]",
};

/**
 * 계열사 — 법인 색 카드 3개
 * - 사진 · 이름 · 하는 일 한 줄 → 큰 흰색 "홈페이지 바로가기" 버튼(카드의 빈 곳을 눌러도 같은 곳) → 업무별 바로가기 줄
 * - 업무 줄은 마우스를 올리지 않아도 항상 보인다(2026-12 회의 의견: 세부 페이지로 들어가는 부분이 약함)
 * - 넓은 화면에서는 subgrid로 세 카드의 버튼과 업무 줄 높이를 맞춘다
 */
export default function Businesses({ locale }: Props) {
  const t = businessesSectionContent[locale];
  const nav = navContent[locale];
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
    <section ref={rootRef} id="businesses" className="relative bg-paper py-16 text-ink sm:py-22">
      <div className="v7-container">
        <div className="grid gap-4 pb-9 lg:grid-cols-12 lg:items-end lg:pb-10">
          <div className="lg:col-span-6">
            <h2 className="v7-heading text-ink">
              <span className="v7-line-mask">
                <span data-v7-biz-title className="block">
                  {t.title}
                </span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <p className="max-w-[50ch] text-[15.5px] leading-[1.76] text-ink-soft">{t.lead}</p>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-3 lg:gap-x-2 lg:gap-y-0">
          {businesses.map((biz) => {
            const hl = entityHighlights[biz.slug];
            const pageHref = asset(`${basePrefix}/${biz.slug}`);
            return (
              <article
                key={biz.slug}
                data-v7-entity-col
                style={{ "--accent-color": biz.theme.accent, backgroundColor: biz.theme.accent } as CSSProperties}
                className="group relative flex flex-col overflow-hidden text-white lg:row-span-4 lg:grid lg:grid-rows-subgrid"
              >
                <div data-v7-entity-media className="relative h-[210px] overflow-hidden sm:h-[280px] lg:h-[clamp(200px,26vh,300px)]">
                  <div data-v7-entity-img className="absolute inset-0">
                    <Image
                      src={asset(biz.theme.image)}
                      alt={biz.theme.imageAlt[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 34vw"
                      priority={biz.slug === "ip"}
                      className={`v7-photo-zoom object-cover group-hover:scale-[1.04] ${photoFocus[biz.slug]}`}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, rgba(9,11,14,0.5) 0%, rgba(9,11,14,0.06) 42%, ${biz.theme.accent}00 55%, ${biz.theme.accent} 100%)`,
                    }}
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 px-6 pt-5 text-[15px] lg:px-8 lg:pt-6">
                    <span className="font-bold tracking-[-0.015em]">{biz.roleTag[locale]}</span>
                    <span className="text-right font-medium text-white/85">{biz.entityType[locale]}</span>
                  </div>
                </div>

                <div className="relative -mt-0.5 bg-[var(--accent-color)] px-6 pt-1.5 lg:px-8">
                  <h3 className="text-[clamp(25px,2.2vw,34px)] font-bold leading-[1.2] tracking-[-0.038em]">{biz.name[locale]}</h3>
                  <p className="mt-2.5 text-[16.5px] font-medium leading-[1.55] tracking-[-0.02em] text-white/90">{hl.headline[locale]}</p>
                </div>

                <div className="px-6 pt-6 lg:px-8">
                  <a
                    href={pageHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v7-enter min-h-[62px] px-6 text-[18px] after:absolute after:inset-0 after:content-['']"
                  >
                    <span>
                      <span className="sr-only">{biz.name[locale]} </span>
                      {nav.openSite}
                    </span>
                    <EnterArrow size={20} />
                    <span className="sr-only">({nav.newTabHint})</span>
                  </a>
                </div>

                <div className="px-6 pb-7 pt-7 lg:px-8 lg:pb-9">
                  <p className="text-[15px] font-semibold text-white/85">{t.servicesLabel}</p>
                  <ul className="mt-2.5 border-t border-white/30">
                    {hl.services[locale].map((svc) => (
                      <li key={svc.label} className="border-b border-white/30">
                        <a
                          href={`${pageHref}${svc.path}#${svc.anchor}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="v7-enter-row relative z-10 flex min-h-[52px] items-center justify-between gap-4 text-[17px] font-bold leading-[1.35] tracking-[-0.03em]"
                        >
                          {svc.label}
                          <EnterArrow size={15} />
                          <span className="sr-only">({nav.newTabHint})</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
