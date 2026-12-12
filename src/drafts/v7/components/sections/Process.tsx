"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v7/content/businesses";
import { processContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

/**
 * 섹션 — 일하는 방식 (v7, 클라이언트 회사 소개서 기반)
 * ① 사업화 6단계 로드맵 + 단계별 담당 법인 (스크롤에 맞춰 1px 진행선이 그어짐)
 * ② 전문가 네트워크 · 정부·금융기관 협력 네트워크
 * ③ 산하 법인 상세 페이지(새 탭) 바로가기
 */
export default function Process({ locale }: Props) {
  const t = processContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v7-process-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-v7-process-steps]",
            start: "top 82%",
            end: "bottom 55%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        "[data-v7-process-step]",
        { opacity: 0.25, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-v7-process-steps]",
            start: "top 85%",
            once: true,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={rootRef} id="process" className="relative bg-paper py-16 text-ink sm:py-22">
      <div className="v7-container">
        <div className="grid gap-4 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-bold tracking-[0.14em] text-ink-mute">{t.kicker}</p>
            <h2 className="v7-heading mt-2.5 text-ink">
              {t.title}
              <span className="text-biz" aria-hidden="true">
                .
              </span>
            </h2>
          </div>
          <p className="max-w-[62ch] text-[16px] leading-[1.75] text-ink-soft lg:col-span-6">{t.lead}</p>
        </div>

        {/* ① 사업화 6단계 — 상단 진행선 */}
        <div data-v7-process-steps className="relative">
          <div className="relative h-px w-full bg-line" aria-hidden="true">
            <span
              data-v7-process-line
              className="absolute inset-0 origin-left bg-ink"
              style={{ transform: "scaleX(1)" }}
            />
          </div>
          <ol className="grid grid-cols-2 lg:grid-cols-6">
            {t.steps.map((step, idx) => (
              <li
                key={step.title}
                data-v7-process-step
                className="relative border-b border-line py-6 pr-4 sm:pr-8 lg:border-b-0 lg:py-7 lg:pr-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[4px] left-0 h-[7px] w-[7px] rounded-full border border-ink bg-paper"
                />
                <p className="text-[12px] font-semibold tabular-nums text-ink-mute">
                  <span className="sr-only">{t.stepLabel} </span>
                  {idx + 1}
                </p>
                <h3 className="mt-2 text-[16.5px] font-bold leading-[1.35] tracking-[-0.028em] text-ink sm:text-[18px]">{step.title}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-soft sm:text-[14px]">{step.caption}</p>
                <ul className="mt-3.5 flex flex-wrap gap-x-3 gap-y-1">
                  {step.owners.map((o) => {
                    const biz = getBusiness(o);
                    return (
                      <li key={o} className="inline-flex items-center gap-1.5 text-[12.5px] font-bold" style={{ color: biz.theme.accent }}>
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: biz.theme.accent }} />
                        {t.ownerNames[o as "ip" | "biz"]}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        {/* ② 전문가 네트워크 · 협력 네트워크 */}
        <div className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-12">
          <div className="bg-stone p-7 sm:p-8 lg:col-span-5">
            <p className="text-[12.5px] font-bold tracking-[0.04em] text-ink-mute">{t.expertsLabel}</p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {t.experts.map((e) => (
                <li key={e} className="flex gap-2.5 text-[15px] font-semibold leading-[1.5] text-ink">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-mute" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-paper p-7 sm:p-8 lg:col-span-7">
            <p className="text-[12.5px] font-bold tracking-[0.04em] text-ink-mute">{t.networkLabel}</p>
            <dl className="mt-4 divide-y divide-line">
              {t.network.map((n) => (
                <div key={n.label} className="grid gap-1 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-6">
                  <dt className="text-[14px] font-bold text-ink">{n.label}</dt>
                  <dd className="text-[14.5px] leading-[1.65] text-ink-soft">{n.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* ③ 산하 법인 상세 바로가기 (새 탭) */}
        <div className="mt-6 grid gap-px border-y border-line bg-line sm:grid-cols-2">
          {t.detailLinks.map((link) => {
            const biz = getBusiness(link.slug);
            return (
              <a
                key={link.slug}
                href={asset(`${basePrefix}/${link.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 bg-paper py-4 text-[15px] font-bold text-ink sm:px-5 sm:first:pl-0"
                style={{ ["--accent-color" as string]: biz.theme.accent }}
              >
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: biz.theme.accent }} />
                  {link.label}
                </span>
                <span className="v7-circle-arrow h-8 w-8 text-[13px]" aria-hidden="true">
                  ↗
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
