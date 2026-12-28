"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v7/content/businesses";
import { processContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced, ScrollTrigger } from "@/drafts/v7/lib/motion";
import EnterArrow from "../EnterArrow";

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
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-auto w-[40%]">
      {paths[index] ?? paths[0]}
    </svg>
  );
}

type Owner = "ip" | "biz";
type Copy = (typeof processContent)[Locale];
type Step = Copy["steps"][number];

const accentOf = (slug: Owner) => getBusiness(slug).theme.accent;
const firstOwner = (step: Step) => accentOf(step.links[0].slug);
const lastOwner = (step: Step) => accentOf(step.links[step.links.length - 1].slug);

/** 한 줄로 이어 쓸 때 영문은 둘째 항목부터 소문자로 시작한다(R&D · IP 같은 약어는 그대로) */
const inline = (works: string[]) =>
  works.map((w, i) => (i > 0 && /^[A-Z][a-z]/.test(w) ? w[0].toLowerCase() + w.slice(1) : w)).join(", ");

/** 두 법인이 함께 맡는 단계는 원을 반씩 칠한다 — 왼쪽은 앞 단계, 오른쪽은 다음 단계와 색이 이어진다 */
const dotFill = (step: Step) => `linear-gradient(90deg, ${firstOwner(step)} 50%, ${lastOwner(step)} 50%)`;

/** 넓은 화면에서 고른 원과 아래 판을 잇는 선. 두 법인이 맡으면 한 줄은 바로, 한 줄은 꺾여서 각자의 칸에 닿는다 */
function Stems({ step, index, total }: { step: Step; index: number; total: number }) {
  const center = ((index + 0.5) / total) * 100;
  const n = step.links.length;
  return (
    <div data-v7-chain-stem aria-hidden="true" className="relative hidden h-[52px] lg:block">
      {step.links.map((l, j) => {
        const color = accentOf(l.slug);
        if (j === 0) {
          return (
            <span
              key={l.slug}
              className="absolute inset-y-0 w-[6px]"
              style={{ left: `calc(${center}% - ${n > 1 ? 9 : 3}px)`, backgroundColor: color }}
            />
          );
        }
        const target = ((j + 0.5) / n) * 100;
        return (
          <span key={l.slug}>
            <span
              className="absolute top-0 h-[32px] border-b-[6px] border-l-[6px]"
              style={{ left: `calc(${center}% + 3px)`, right: `${100 - target}%`, borderColor: color }}
            />
            <span className="absolute top-[26px] bottom-0 w-[6px]" style={{ right: `${100 - target}%`, backgroundColor: color }} />
          </span>
        );
      })}
    </div>
  );
}

/** 고른 단계의 담당 법인과 상담 버튼. 한 법인이 맡는 단계는 오른쪽 절반에 주요 업무를 적는다 */
function OwnerPanel({ step, index, t, locale, basePrefix }: { step: Step; index: number; t: Copy; locale: Locale; basePrefix: string }) {
  const shared = step.links.length > 1;
  const pad = "px-6 py-7 text-white sm:px-8 sm:py-9 lg:px-11 lg:py-10";
  return (
    <div className="pointer-events-auto grid grow lg:grid-cols-2">
      {step.links.map((l) => {
        const biz = getBusiness(l.slug);
        return (
          <div key={l.slug} className={`flex flex-col justify-between gap-7 ${pad}`} style={{ backgroundColor: biz.theme.accent }}>
            <div>
              <p className="text-[15px] font-semibold text-white/85 lg:text-[16px]">{t.stageOwner.replace("{n}", String(index + 1))}</p>
              <p
                className={`mt-1.5 text-[25px] font-bold leading-[1.25] tracking-[-0.04em] ${
                  shared ? "lg:text-[clamp(24px,2.1vw,30px)]" : "sm:text-[30px] lg:text-[clamp(28px,2.7vw,38px)]"
                }`}
              >
                {biz.name[locale]}
              </p>
              <p className={`mt-2.5 text-[16.5px] leading-[1.6] text-white/90 lg:text-[18px] ${shared ? "" : "lg:hidden"}`}>{inline(l.works)}</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <a
                href={asset(`${basePrefix}/${l.slug}/contact#form`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`v7-enter min-h-[60px] gap-6 px-6 lg:min-h-[66px] lg:text-[18px] ${
                  shared ? "sm:min-w-[260px] sm:whitespace-nowrap lg:min-w-0 lg:max-xl:gap-4 lg:max-xl:px-5 xl:min-w-[290px]" : "sm:min-w-[300px]"
                }`}
                style={{ "--accent-color": biz.theme.accent } as CSSProperties}
              >
                {l.cta}
                <EnterArrow />
                <span className="sr-only">({t.newTabHint})</span>
              </a>
              <a
                href={asset(`${basePrefix}/${l.slug}${l.path}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="v7-chain-more w-fit py-1 text-[15.5px] font-semibold whitespace-nowrap text-white underline decoration-white/45 decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-white"
              >
                {t.workLink}
                <span className="sr-only">
                  : {inline(l.works)} ({t.newTabHint})
                </span>
              </a>
            </div>
          </div>
        );
      })}

      {!shared && (
        <div className={`hidden lg:block ${pad}`} style={{ backgroundColor: firstOwner(step) }}>
          <p className="text-[16px] font-semibold text-white/85">{t.worksLabel}</p>
          <ul className="mt-3 border-t border-white/30">
            {step.links[0].works.map((w) => (
              <li key={w} className="border-b border-white/30 py-3.5 text-[clamp(18px,1.55vw,22px)] font-bold leading-[1.35] tracking-[-0.03em]">
                {w}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * 업무 단계 — 원 6개(색 = 담당 법인)를 이어 순서와 담당을 먼저 보여 주고,
 * 고른 단계 하나만 아래 판으로 이어 상담 버튼에 닿게 한다. 언제나 한 단계가 열려 있다.
 * 1024px 이상은 가로로 잇고 판이 모두 같은 자리에 겹친다. 그보다 좁으면 세로로 잇고 판은 고른 단계 바로 아래에 열린다.
 */
function StageChain({ t, locale, basePrefix }: { t: Copy; locale: Locale; basePrefix: string }) {
  const [active, setActive] = useState(0);
  const pressed = useRef<{ el: HTMLElement; top: number } | null>(null);
  const total = t.steps.length;

  // 좁은 화면에서 위쪽 판이 접히며 누른 원이 밀려 올라가지 않도록 같은 자리에 붙잡아 둔다
  useLayoutEffect(() => {
    const p = pressed.current;
    pressed.current = null;
    if (!p) return;
    const delta = p.el.getBoundingClientRect().top - p.top;
    if (Math.abs(delta) > 1) {
      const y = window.scrollY + delta;
      const lenis = (window as Window & { __v7lenis?: { scrollTo: (y: number, o: { immediate: boolean; force: boolean }) => void } | null }).__v7lenis;
      window.scrollTo({ top: y, behavior: "instant" });
      lenis?.scrollTo(y, { immediate: true, force: true });
    }
    if (window.innerWidth < 1024) ScrollTrigger.refresh();
  }, [active]);

  return (
    <ol data-v7-chain className="v7-chain lg:grid lg:grid-cols-6">
      {t.steps.map((step, idx) => {
        const open = idx === active;
        const next = t.steps[idx + 1];
        const line = next ? `${lastOwner(step)}, ${firstOwner(next)}` : "";
        const id = `process-stage-${idx + 1}`;
        return (
          <li key={step.title} className="relative pb-7 last:pb-0 lg:contents">
            {next && (
              <span
                aria-hidden="true"
                className="absolute top-[calc(var(--node)/2)] -bottom-[calc(var(--node)/2)] left-[calc(var(--node)/2-3px)] w-[6px] lg:hidden"
                style={{ background: `linear-gradient(180deg, ${line})` }}
              />
            )}

            <h3 className="relative lg:row-start-1 lg:flex lg:flex-col lg:justify-end" style={{ gridColumn: idx + 1 } as CSSProperties}>
              {next && (
                <span
                  data-v7-chain-line
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[calc(var(--node)*0.6-3px)] left-1/2 hidden h-[6px] w-full origin-left lg:block"
                  style={{ background: `linear-gradient(90deg, ${line})` }}
                />
              )}
              <button
                type="button"
                id={id}
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                onClick={(e) => {
                  if (open) return;
                  pressed.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
                  setActive(idx);
                }}
                className="v7-chain-btn relative flex w-full items-center gap-5 text-left lg:flex-col-reverse lg:gap-0 lg:text-center"
              >
                <span className="flex shrink-0 items-center justify-center lg:h-[calc(var(--node)*1.2)]">
                  <span data-v7-chain-node className="block rounded-full">
                    <span
                      className="v7-chain-dot flex flex-col items-center justify-center rounded-full text-white"
                      style={{ background: dotFill(step) }}
                    >
                      <span className="text-[15px] font-bold leading-none tabular-nums lg:text-[17px]">
                        <span aria-hidden="true">{idx + 1}</span>
                        <span className="sr-only">{t.stepLabel.replace("{n}", String(idx + 1))}</span>
                      </span>
                      <span className="mt-1 flex w-full justify-center">
                        <FlowIcon index={idx} />
                      </span>
                    </span>
                  </span>
                </span>
                <span data-v7-chain-text className="block lg:px-2 lg:pb-4">
                  <span className="block text-[19px] font-bold leading-[1.3] tracking-[-0.035em] text-ink lg:text-[clamp(16.5px,1.45vw,21px)]">
                    {step.title}
                  </span>
                  <span className="mt-1 flex flex-wrap gap-x-2 text-[15px] font-bold leading-[1.4] tracking-[-0.025em] lg:justify-center lg:text-[clamp(13.5px,1.1vw,16px)]">
                    {step.links.map((l) => (
                      <span key={l.slug} style={{ color: accentOf(l.slug) }}>
                        {t.ownerNames[l.slug]}
                      </span>
                    ))}
                  </span>
                </span>
                {/* 아래에 내용이 열린다는 표시 — 열린 단계에서는 연결선이 그 자리를 대신한다 */}
                <svg
                  viewBox="0 0 18 10"
                  width="18"
                  height="10"
                  fill="none"
                  aria-hidden="true"
                  className={`v7-chain-caret ml-auto shrink-0 lg:absolute lg:-bottom-[7px] lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 ${open ? "invisible" : ""}`}
                  style={{ color: lastOwner(step) }}
                >
                  <path d="m2 2 7 6 7-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </h3>

            <div
              id={`${id}-panel`}
              role="group"
              aria-labelledby={id}
              data-active={open}
              className={`v7-chain-panel pointer-events-none relative mt-4 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:flex lg:flex-col ${open ? "" : "hidden lg:invisible"}`}
            >
              <Stems step={step} index={idx} total={total} />
              <OwnerPanel step={step} index={idx} t={t} locale={locale} basePrefix={basePrefix} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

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
 * 사업 체계 (클라이언트 회사 소개서 기반)
 * ① 업무 단계 도식(StageChain) — 이어진 원 6개, 원의 색과 이름표가 담당 법인이고
 *    고른 단계가 담당 법인의 상담 버튼으로 이어진다.
 *    (2026-12 회의 피드백 "서로 연결된 원형, 어느 단계에서 어디가 연결되는지 보이게"
 *     + 사용자 피드백 "한눈에 이해되고 상담 버튼이 분명하게")
 * ② 참여 인력 · 협력기관
 * ③ 산하 법인 상세 페이지(새 탭) 바로가기
 */
export default function Process({ locale }: Props) {
  const t = processContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const panel = '.v7-chain-panel[data-active="true"]';
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: "[data-v7-chain]", start: "top 78%", once: true },
      });
      tl.fromTo("[data-v7-chain-node]", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, stagger: 0.08, clearProps: "transform,opacity" })
        .fromTo("[data-v7-chain-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.08, clearProps: "transform" }, "<0.1")
        .fromTo("[data-v7-chain-text]", { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.08, clearProps: "opacity" }, "<")
        .fromTo(panel, { y: 20 }, { y: 0, duration: 0.55, clearProps: "transform" }, "<0.2");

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
        <div className="grid gap-4 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-14">
          <div className="lg:col-span-6">
            <h2 className="v7-heading text-ink">{t.title}</h2>
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-[62ch] text-[16px] leading-[1.75] text-ink-soft">{t.lead}</p>
          </div>
        </div>

        <StageChain t={t} locale={locale} basePrefix={basePrefix} />

        {/* ② 함께하는 사람과 기관 — 왼쪽: 무엇인지 한 줄 설명 / 오른쪽: 실제 목록 */}
        <div data-v7-network className="mt-16 border-t border-ink">
          {/* 참여 인력 */}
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

          {/* 협력기관 */}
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
        <div className="grid gap-2 sm:grid-cols-2">
          {t.detailLinks.map((link) => (
            <a
              key={link.slug}
              href={asset(`${basePrefix}/${link.slug}${link.path}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="v7-door v7-door-solid flex min-h-[72px] items-center justify-between gap-5 px-6 py-4 text-[18px] font-bold leading-[1.35] tracking-[-0.03em] lg:min-h-[84px] lg:px-8 lg:text-[20px]"
              style={{ "--accent-color": getBusiness(link.slug).theme.accent } as CSSProperties}
            >
              {link.label}
              <EnterArrow size={20} />
              <span className="sr-only">({t.newTabHint})</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
