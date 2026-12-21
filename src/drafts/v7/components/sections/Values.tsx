"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/env";
import { getBusiness, type Locale } from "@/drafts/v7/content/businesses";
import { navContent, valuesContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
};

/** 고객 아이콘 — 회사 건물 · 대학 건물 · 사람들 */
function CustomerIcon({ id }: { id: "company" | "campus" | "community" }) {
  const c = { stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 28 28" width="30" height="30" fill="none" aria-hidden="true">
      {id === "company" && (
        <path d="M4.5 23.5h19M7 23.5V6h9v17.5M16 11.5h5v12M10 10h3M10 14h3M10 18h3" {...c} />
      )}
      {id === "campus" && (
        <path d="M4 11 14 5l10 6H4ZM6.5 11v9.5M11.5 11v9.5M16.5 11v9.5M21.5 11v9.5M4 23.5h20" {...c} />
      )}
      {id === "community" && (
        <>
          <circle cx="10.5" cy="9.5" r="3.6" {...c} />
          <path d="M3.8 22.5c.5-4 3.2-6.4 6.7-6.4s6.2 2.4 6.7 6.4" {...c} />
          <path d="M17.6 6.6a3.4 3.4 0 0 1 0 6.2M20 16.6c2.3.8 3.8 2.8 4.2 5.9" {...c} />
        </>
      )}
    </svg>
  );
}

/** 정부·금융기관 지정 인증 마크 (채운 로제트 + 체크) */
function Seal() {
  return (
    <svg viewBox="0 0 40 40" width="56" height="56" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M20 2.5l3.8 2.8 4.7-.3 1.7 4.4 4 2.4-1 4.6 2 4.3-3.1 3.5-.1 4.7-4.5 1.5-2.5 4-4.6-.9L20 36.5l-3.7-2.7-4.6.9-2.5-4-4.5-1.5-.1-4.7-3.1-3.5 2-4.3-1-4.6 4-2.4 1.7-4.4 4.7.3L20 2.5z"
        fill="#101419"
      />
      <circle cx="20" cy="19.5" r="10.5" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M15 19.8l3.4 3.4 6.6-6.7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 고객별 서비스 — 고객 유형 3칸(담당 계열사 고유색)과 기관 지정·협력 4칸
 */
export default function Values({ locale }: Props) {
  const t = valuesContent[locale];
  const nav = navContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v7-step-card]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "[data-v7-step-flow]", start: "top 88%", once: true },
        },
      );
      gsap.fromTo(
        "[data-v7-seal]",
        { opacity: 0, scale: 0.6, rotate: -25 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: "[data-v7-creds]", start: "top 90%", once: true },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={rootRef} id="values" className="relative bg-stone py-20 text-ink sm:py-28">
      <div className="v7-container">
        <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-end sm:justify-between sm:pb-12">
          <h2 className="v7-heading text-ink">{t.title}</h2>
          <p className="text-[16px] text-ink-soft">{t.lead}</p>
        </div>

        {/* ① 고객 유형 3칸 — 칸 전체가 담당 계열사 페이지로 가는 링크 */}
        <ul data-v7-step-flow className="grid gap-2 lg:grid-cols-3">
          {t.customers.map((c) => {
            const accent = getBusiness(c.slug).theme.accent;
            return (
              <li
                key={c.id}
                data-v7-step-card
                className="group relative flex flex-col p-8 text-white sm:p-10 lg:min-h-[380px]"
                style={{ backgroundColor: accent }}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white" style={{ color: accent }}>
                  <CustomerIcon id={c.id} />
                </span>
                <h3 className="mt-8 text-[clamp(25px,2.2vw,32px)] font-bold leading-[1.2] tracking-[-0.035em]">{c.name}</h3>
                <ul className="mt-4 space-y-1.5 text-[16.5px] leading-[1.6] text-white/88">
                  {c.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a
                  href={asset(`${basePrefix}/${c.slug}${c.link.path}#${c.link.anchor}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-between gap-4 pt-8 text-[15px] font-bold outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
                >
                  <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-white">{c.link.label}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                  <span className="sr-only"> ({nav.newTabHint})</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* ② 기관 지정·협력 */}
        <div data-v7-creds className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-2 border-b border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-[clamp(22px,2vw,28px)] font-bold tracking-[-0.03em] text-ink">{t.credentialsLabel}</h3>
            <p className="text-[15px] text-ink-soft">{t.credentialsDesc}</p>
          </div>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {t.credentials.map((cred) => (
              <li key={cred.org} className="flex items-center gap-5 bg-paper p-6 sm:p-7 lg:flex-col lg:items-start lg:gap-6">
                <span data-v7-seal className="inline-flex">
                  <Seal />
                </span>
                <span className="flex flex-col">
                  <span className="text-[20px] font-bold tracking-[-0.03em] text-ink">{cred.org}</span>
                  <span className="mt-1 text-[15.5px] font-medium text-ink-soft">{cred.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
