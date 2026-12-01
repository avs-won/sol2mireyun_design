"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { visionContent } from "@/drafts/v5/content/group";
import { gsap, prefersReduced } from "@/drafts/v5/lib/motion";

type Props = {
  locale: Locale;
};

/**
 * 한화그룹 비전 섹션 스타일:
 * 스크롤에 연동해 풀블리드 시네마틱 프레임이 확장(clip-path scrub)되며
 * 미래연의 핵심 철학("태양처럼 빛나도록, 그림자처럼 늘 곁에서")이 드러납니다.
 */
export default function Vision({ locale }: Props) {
  const t = visionContent[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(8% 5% round 28px)" },
          {
            clipPath: "inset(0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 85%",
              end: "top 15%",
              scrub: true,
            },
          },
        );
      }

      if (imgRef.current && frameRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.15 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      gsap.fromTo(
        "[data-vision-line]",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 55%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        "[data-vision-pillar]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-vision-pillars]",
            start: "top 80%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={sectionRef} id="vision" className="relative bg-bg pt-12 pb-24 sm:pt-16 sm:pb-32">
      {/* 풀블리드 시네마틱 비전 무대 */}
      <div
        ref={frameRef}
        className="relative flex min-h-[82svh] items-center overflow-hidden bg-surface"
      >
        <div ref={imgRef} className="pointer-events-none absolute inset-0">
          <Image
            src={asset("/v5/vision-horizon.jpg")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07090f] via-[#07090f]/48 to-[#07090f]/60"
          />
        </div>

        <div className="v5-wrap relative z-10 py-24">
          <p className="v5-kicker">{t.kicker}</p>
          <h2 className="mt-5 text-[clamp(32px,4.8vw,70px)] font-bold leading-[1.16] tracking-[-0.036em] text-fg">
            {t.statementLines.map((line, idx) => (
              <span key={idx} className="v5-line-mask">
                <span data-vision-line className={`block ${idx === 1 ? "text-accent-soft" : "text-fg"}`}>
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-[54ch] text-[clamp(16px,1.5vw,19px)] leading-[1.78] text-fg-soft">
            {t.lead}
          </p>
        </div>
      </div>

      {/* 하단 3대 가치 — 둥근 카드 박스 없이 깔끔한 헤어라인 에디토리얼 3열 */}
      <div className="v5-wrap mt-20 sm:mt-24" data-vision-pillars>
        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-3 md:gap-12">
          {t.pillars.map((pillar) => (
            <div key={pillar.title} data-vision-pillar>
              <h3 className="text-[21px] font-bold tracking-[-0.025em] text-fg">{pillar.title}</h3>
              <p className="mt-3.5 text-[15.5px] leading-[1.78] text-fg-mute">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
