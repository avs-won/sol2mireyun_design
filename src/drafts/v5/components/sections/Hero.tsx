"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { heroContent } from "@/drafts/v5/content/group";
import { gsap, prefersReduced } from "@/drafts/v5/lib/motion";
import HeroLightBeams from "@/drafts/v5/components/ui/HeroLightBeams";

type Props = {
  locale: Locale;
};

/**
 * 풀스크린 시네마틱 히어로:
 * - 배경 이미지 패럴랙스 + Aceternity 스타일 움직이는 빛줄기 & 스포트라이트(HeroLightBeams)
 * - 에프터이펙트식 마스크 라인 리빌 타이포
 * - 우측 소식 카드 제거 → 메인 메시지와 빛 모션에 완전 집중
 */
export default function Hero({ locale }: Props) {
  const t = heroContent[locale];
  const rootRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-line]",
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.13,
          ease: "power4.out",
          delay: 0.12,
        },
      );

      gsap.fromTo(
        "[data-hero-fade]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.45,
        },
      );

      if (bgRef.current && rootRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          scale: 1.09,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section ref={rootRef} id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-bg">
      {/* 풀블리드 배경 이미지 */}
      <div ref={bgRef} className="v5-hero-bg-zoom pointer-events-none absolute inset-0">
        <Image
          src={asset("/v5/hero-sol.jpg")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07090f]/92 via-[#07090f]/58 to-[#07090f]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07090f] via-transparent to-[#07090f]/45"
        />
      </div>

      {/* 움직이는 빛줄기 · 스포트라이트 · 커서 광휘 레이어 */}
      <HeroLightBeams />

      {/* 메인 콘텐츠 (우측 소식 카드 제거 → 깨끗한 몰입형 구도) */}
      <div className="v5-wrap relative z-10 flex flex-1 flex-col justify-end pb-28 pt-32 sm:pb-36">
        <div className="max-w-[860px]">
          <h1
            className={`font-bold tracking-[-0.038em] text-fg ${
              locale === "en"
                ? "text-[clamp(34px,4.6vw,68px)] leading-[1.12]"
                : "v5-hero-title"
            }`}
          >
            {t.lines.map((line, i) => (
              <span key={i} className="v5-line-mask">
                <span
                  data-hero-line
                  className={`block ${i === t.lines.length - 1 ? "text-accent-soft" : "text-fg"}`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-7 max-w-[54ch] text-[clamp(16px,1.5vw,19.5px)] leading-[1.7] text-fg-soft">
            {t.sub}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#affiliates"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-fg px-7 text-[15px] font-bold text-bg transition-all duration-300 hover:bg-accent"
            >
              {t.ctaPrimary}
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#connect"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 text-[15px] font-semibold text-fg backdrop-blur-md transition-all duration-300 hover:border-accent hover:text-accent-soft"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* 하단 중앙 스크롤 유도 빔 */}
      <a
        href="#affiliates"
        aria-label={t.scrollLabel}
        className="group absolute bottom-[78px] left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 sm:flex"
      >
        <span className="text-[12px] font-medium text-fg-mute transition-colors group-hover:text-fg">
          {t.scrollLabel}
        </span>
        <span className="relative block h-10 w-[1.5px] overflow-hidden bg-white/20">
          <span className="v5-scroll-beam absolute inset-x-0 top-0 h-1/2 bg-accent-soft" />
        </span>
      </a>
    </section>
  );
}
