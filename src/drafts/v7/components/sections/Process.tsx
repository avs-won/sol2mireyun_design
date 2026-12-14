"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v7/content/businesses";
import { processContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

/** 6단계 라인 아이콘 — 순서대로 사업 모델 · 로드맵 · 권리 확보 · 제품 개발 · 시장 진입 · 확산 */
function FlowIcon({ index }: { index: number }) {
  const common = {
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths = [
    <>
      <path d="M10.5 20.5h7M11.5 23.5h5" {...common} />
      <path d="M14 4.5a6.5 6.5 0 0 0-3.8 11.8c.8.6 1.3 1.5 1.3 2.5v.2h5v-.2c0-1 .5-1.9 1.3-2.5A6.5 6.5 0 0 0 14 4.5Z" {...common} />
    </>,
    <>
      <circle cx="7" cy="20.5" r="2.3" {...common} />
      <circle cx="21" cy="7.5" r="2.3" {...common} />
      <path d="M9.3 20.5h6.2a3.5 3.5 0 0 0 0-7h-3a3.5 3.5 0 0 1 0-7h6.2" {...common} />
    </>,
    <>
      <path d="M14 4 5.5 7.2v6.1c0 5.2 3.6 9.3 8.5 10.7 4.9-1.4 8.5-5.5 8.5-10.7V7.2L14 4Z" {...common} />
      <path d="m10.3 14 2.6 2.6 4.9-5" {...common} />
    </>,
    <>
      <path d="M14 4.5 22.5 9v10L14 23.5 5.5 19V9L14 4.5Z" {...common} />
      <path d="M5.5 9 14 13.5 22.5 9M14 13.5v10" {...common} />
    </>,
    <>
      <path d="M7 24V5" {...common} />
      <path d="M7 5.5h13l-2.6 4.2L20 14H7" {...common} />
    </>,
    <>
      <path d="m4.5 20 6.5-6.5 4 4 8.5-8.5" {...common} />
      <path d="M17.5 9h6v6" {...common} />
    </>,
  ];
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" fill="none" aria-hidden="true" className="h-6 w-6 lg:h-7 lg:w-7">
      {paths[index] ?? paths[0]}
    </svg>
  );
}

/** 1→6단계로 갈수록 진해지는 단일 흐름(민트 → 딥블루). 앞 두 단계는 밝은 원이라 아이콘을 짙게 */
const FLOW_RAMP = ["#e4f0eb", "#b9d9cd", "#73ac9d", "#358394", "#1d6689", "#0d4a7a"];
const FLOW_GRADIENT = FLOW_RAMP.join(", ");

function NetworkIcon({ index }: { index: number }) {
  const c = { stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
      {index === 0 && (
        <>
          <path d="M14 24s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" {...c} />
          <circle cx="14" cy="12" r="2.6" {...c} />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M5 23.5h18M7 23.5V11.5M21 23.5V11.5M11.7 23.5v-6h4.6v6" {...c} />
          <path d="M4.5 11.5 14 5l9.5 6.5" {...c} />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M4.5 10.5 14 5l9.5 5.5h-19ZM5 23.5h18M7.5 13.5v7M12 13.5v7M16 13.5v7M20.5 13.5v7" {...c} />
        </>
      )}
    </svg>
  );
}

function ExpertIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <circle cx="8" cy="5.2" r="2.7" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.8 14c.5-2.7 2.6-4.3 5.2-4.3s4.7 1.6 5.2 4.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 섹션 — 일하는 방식 (v7, 클라이언트 회사 소개서 기반)
 * ① 사업화 6단계 흐름도 — 아이콘 원 6개를 선으로 잇고 담당 법인을 색으로 구분
 *    (2026-12-14 "한눈에 파악" 피드백: 글 6칸 → 아이콘 흐름도, 모바일은 세로 타임라인)
 * ② 전문가 네트워크 · 정부·금융기관 협력 네트워크 — 목록 대신 칩
 * ③ 산하 법인 상세 페이지(새 탭) 바로가기
 */
export default function Process({ locale }: Props) {
  const t = processContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const trigger = { trigger: "[data-v7-process-steps]", start: "top 80%", end: "bottom 60%", scrub: true };
      gsap.fromTo("[data-v7-process-line-x]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: trigger });
      gsap.fromTo("[data-v7-process-line-y]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: trigger });

      gsap.fromTo(
        "[data-v7-process-node]",
        { scale: 0.55, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "[data-v7-process-steps]", start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        "[data-v7-process-text]",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-v7-process-steps]", start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        "[data-v7-chip]",
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.025,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-v7-network]", start: "top 88%", once: true },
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
          <div className="lg:col-span-6">
            <p className="max-w-[62ch] text-[16px] leading-[1.75] text-ink-soft">{t.lead}</p>
          </div>
        </div>

        {/* ① 사업화 6단계 흐름도 */}
        <div data-v7-process-steps className="relative pt-2">
          {/* 진행선: 데스크톱 가로(원 중심 연결) · 모바일 세로 */}
          <div aria-hidden="true" className="absolute top-[calc(0.5rem+36px)] left-[36px] hidden h-[2px] w-[83.333%] bg-line lg:block">
            <span data-v7-process-line-x className="absolute inset-0 origin-left" style={{ background: `linear-gradient(90deg, ${FLOW_GRADIENT})` }} />
          </div>
          <div aria-hidden="true" className="absolute top-[calc(0.5rem+28px)] bottom-12 left-[27px] w-[2px] bg-line lg:hidden">
            <span data-v7-process-line-y className="absolute inset-0 origin-top" style={{ background: `linear-gradient(180deg, ${FLOW_GRADIENT})` }} />
          </div>

          <ol className="relative flex flex-col gap-7 lg:grid lg:grid-cols-6 lg:gap-0">
            {t.steps.map((step, idx) => {
              const fill = FLOW_RAMP[idx] ?? FLOW_RAMP[FLOW_RAMP.length - 1];
              const light = idx < 2;
              return (
                <li key={step.title} className="v7-flow-step flex gap-5 lg:block lg:pr-6">
                  <span
                    data-v7-process-node
                    className="v7-flow-node relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 lg:h-[72px] lg:w-[72px]"
                    style={{
                      backgroundColor: fill,
                      borderColor: light ? FLOW_RAMP[idx + 2] : fill,
                      color: light ? "#12543f" : "#ffffff",
                    }}
                  >
                    <FlowIcon index={idx} />
                  </span>
                  <div data-v7-process-text className="pt-1 lg:pt-6">
                    <p className="text-[12.5px] font-bold tabular-nums" style={{ color: light ? "#358394" : fill }}>
                      <span className="sr-only">{t.stepLabel} </span>
                      {idx + 1}
                    </p>
                    <h3 className="mt-1 text-[17px] font-bold leading-[1.35] tracking-[-0.03em] text-ink lg:text-[19px]">{step.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-soft">{step.caption}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {step.owners.map((o) => {
                        const biz = getBusiness(o);
                        return (
                          <li
                            key={o}
                            className="inline-flex px-2 py-0.5 text-[12px] font-bold text-white"
                            style={{ backgroundColor: biz.theme.accent }}
                          >
                            {t.ownerNames[o as "ip" | "biz"]}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* ② 함께하는 사람과 기관 — 왼쪽: 무엇인지 한 줄 설명 / 오른쪽: 실제 목록 */}
        <div data-v7-network className="mt-16 border-t border-ink">
          {/* 전문가 네트워크 */}
          <div className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h3 className="text-[22px] font-bold tracking-[-0.03em] text-ink">{t.expertsLabel}</h3>
              <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.7] text-ink-soft">{t.expertsDesc}</p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
              {t.experts.map((e) => (
                <li key={e} data-v7-chip className="flex items-center gap-3.5 border-b border-line py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone text-ink-soft">
                    <ExpertIcon />
                  </span>
                  <span className="text-[16px] font-semibold tracking-[-0.02em] text-ink">{e}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 정부 · 금융기관 협력 네트워크 */}
          <div className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h3 className="text-[22px] font-bold tracking-[-0.03em] text-ink">{t.networkLabel}</h3>
              <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.7] text-ink-soft">{t.networkDesc}</p>
            </div>
            <ul className="grid gap-3 lg:col-span-8">
              {t.network.map((n, i) => (
                <li
                  key={n.label}
                  data-v7-chip
                  className="grid gap-4 bg-stone p-6 sm:grid-cols-[minmax(0,250px)_1fr] sm:gap-7 sm:p-7"
                >
                  <div className="flex gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper text-biz">
                      <NetworkIcon index={i} />
                    </span>
                    <div>
                      <p className="text-[16.5px] font-bold leading-[1.35] tracking-[-0.025em] text-ink">{n.label}</p>
                      <p className="mt-1 text-[14px] leading-[1.55] text-ink-soft">{n.role}</p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap content-start gap-1.5" aria-label={n.label}>
                    {n.items.split(" · ").map((item) => (
                      <li key={item} className="border border-line bg-paper px-3 py-1.5 text-[14px] font-semibold text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ③ 산하 법인 상세 바로가기 (새 탭) */}
        <div className="grid gap-px border-y border-line bg-line sm:grid-cols-2">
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
