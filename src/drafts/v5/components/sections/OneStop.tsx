"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { getAffiliate, type Locale } from "@/drafts/v5/content/affiliates";
import { oneStopContent } from "@/drafts/v5/content/group";
import { gsap, prefersReduced } from "@/drafts/v5/lib/motion";
import SpotlightCard from "@/drafts/v5/components/ui/SpotlightCard";

type Props = {
  locale: Locale;
};

/** 정부 공식 지정 인장 엠블럼 (월계관 + 공식 인증 방패) */
function OfficialSeal({ index }: { index: number }) {
  return (
    <div className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-gradient-to-br from-accent/20 via-accent/8 to-transparent shadow-[inset_0_1px_0_rgba(255,244,214,0.25)]">
      <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
        {/* 외곽 월계/인증 링 */}
        <circle cx="14" cy="14" r="10.5" stroke="#edd6a7" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 2" />
        {/* 중앙 공식 방패 */}
        <path
          d="M14 5.5L7.5 8.2v5.1c0 4.3 2.8 7.9 6.5 9.2 3.7-1.3 6.5-4.9 6.5-9.2V8.2L14 5.5z"
          fill="rgba(212, 180, 117, 0.14)"
          stroke="#edd6a7"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {index % 2 === 0 ? (
          <path d="M11 14l2 2 4.2-4.4" stroke="#fff4d6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path
            d="M14 10.2l1.1 2.2 2.4.4-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.4 1.1-2.2z"
            fill="#edd6a7"
          />
        )}
      </svg>
    </div>
  );
}

/**
 * 원스톱 가치 여정 + 신빙성 높은 '정부 지정 공식 인증패(Official Credential Plaques)' 섹션.
 */
export default function OneStop({ locale }: Props) {
  const t = oneStopContent[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      if (trackRef.current && sectionRef.current) {
        gsap.fromTo(
          trackRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "center 40%",
              scrub: true,
            },
          },
        );
      }

      gsap.fromTo(
        "[data-step-item]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-step-grid]",
            start: "top 78%",
            once: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={sectionRef} id="onestop" className="relative border-t border-line bg-surface py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 whitespace-pre-line text-fg">{t.title}</h2>
          </div>
          <p className="text-[16px] leading-[1.78] text-fg-mute lg:col-span-5">{t.lead}</p>
        </div>

        {/* 스크롤 스크럽 빛 라인 (딥그린 → 딥네이비 → 딥버건디) */}
        <div className="relative mt-14 h-[2px] w-full overflow-hidden bg-white/10">
          <div
            ref={trackRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#2a8b66] via-[#3b82d6] to-[#c9527a]"
          />
        </div>

        {/* 6단계 미니멀 그리드 */}
        <ol data-step-grid className="mt-12 grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {t.steps.map((s) => {
            const aff = getAffiliate(s.owner);
            return (
              <li key={s.step} data-step-item className="flex flex-col border-t border-line pt-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[28px] font-bold tracking-[-0.04em] text-fg/25">{s.step}</span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: aff.theme.text }}>
                    <span className="size-1.5 rounded-full" style={{ backgroundColor: aff.theme.glow }} aria-hidden="true" />
                    {s.ownerLabel}
                  </span>
                </div>
                <h3 className="mt-4 text-[20px] font-bold tracking-[-0.025em] text-fg">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.75] text-fg-mute">{s.desc}</p>
              </li>
            );
          })}
        </ol>

        {/* 정부 지정 및 주요 공신력 — 공식 지정기관 인증패(Official Credential Plaques) */}
        <div className="mt-24 rounded-[32px] border border-accent/20 bg-gradient-to-b from-[#0b0f19] to-[#07090f] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-11">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1 text-[12.5px] font-semibold text-accent-soft">
                <span className="size-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
                {t.credentialsTitle}
              </span>
              <h3 className="mt-4 text-[clamp(22px,2.4vw,32px)] font-bold tracking-[-0.03em] text-fg">
                {t.credentialsSub}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-[13px] font-medium text-fg-mute">
              <svg viewBox="0 0 18 18" width="16" height="16" fill="none" aria-hidden="true" className="text-accent-soft">
                <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M5.8 9.2l2.1 2.1 4.4-4.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{locale === "ko" ? "국가 공인 · 공공기관 검증 자격 4건" : "4 Official Government & Public Accreditations"}</span>
            </div>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {t.officialCredentials.map((cred, idx) => (
              <motion.li
                key={cred.designation}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  glowColor="rgba(212, 180, 117, 0.15)"
                  borderGlow="rgba(237, 214, 167, 0.5)"
                  className="h-full rounded-2xl border border-white/12 bg-[#0e1320]/90"
                >
                  <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                    {/* 상단 메탈릭 골드 헤어라인 */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <OfficialSeal index={idx} />
                        <div>
                          <p className="text-[13px] font-semibold text-accent-soft">{cred.authority}</p>
                          <h4 className="mt-1 text-[20px] font-bold tracking-[-0.025em] text-fg">{cred.designation}</h4>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11.5px] font-semibold text-accent-soft">
                        {cred.status}
                      </span>
                    </div>

                    <p className="mt-5 border-t border-white/8 pt-4 text-[14.5px] leading-[1.68] text-fg-mute">
                      {cred.scope}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
