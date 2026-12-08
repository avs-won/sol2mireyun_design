"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/drafts/v7/content/businesses";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
  videoReady: boolean;
};

const STORAGE_KEY = "v7_intro_played";

/**
 * 애프터이펙트(AE) 스타일 시네마틱 인트로 프리로더 (v7)
 * - 최초 방문 1회(sessionStorage)만 실행하며, WebM 영상 첫 프레임(videoReady)이 준비되거나
 *   최대 1.55초 상한에 도달하면 빛의 선 → 워드마크 리빌 → clip-path 시네마 커튼 와이프로 퇴장합니다.
 * - prefers-reduced-motion 환경이나 재방문 시 즉시 스킵해 체감 지연을 없앱니다.
 */
export default function IntroPreloader({ locale, videoReady }: Props) {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dismissedRef = useRef(false);
  const minElapsedRef = useRef(false);
  const videoReadyRef = useRef(videoReady);

  useEffect(() => {
    videoReadyRef.current = videoReady;
  }, [videoReady]);

  useEffect(() => {
    if (prefersReduced()) return;
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sessionStorage 비활성 환경에서는 1회 실행
    }
    setVisible(true);
  }, []);

  const dismiss = () => {
    if (dismissedRef.current || !rootRef.current) return;
    dismissedRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => setVisible(false),
    });

    tl.to("[data-v7-loader-word]", {
      yPercent: -110,
      opacity: 0,
      duration: 0.42,
      stagger: 0.03,
      ease: "power3.in",
    })
      .to(
        "[data-v7-loader-beam]",
        {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.35,
          ease: "power3.inOut",
        },
        "<0.05",
      )
      .to(
        rootRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.72,
          ease: "power4.inOut",
        },
        "-=0.15",
      );
  };

  useEffect(() => {
    if (!visible || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline();
      intro
        .fromTo(
          "[data-v7-loader-beam]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.55, ease: "power3.out" },
        )
        .fromTo(
          "[data-v7-loader-word]",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power4.out" },
          "-=0.35",
        )
        .fromTo(
          "[data-v7-loader-dots] span",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.32, stagger: 0.06, ease: "back.out(2)" },
          "-=0.25",
        );
    }, rootRef);

    const minTimer = window.setTimeout(() => {
      minElapsedRef.current = true;
      if (videoReadyRef.current) dismiss();
    }, 680);

    const maxTimer = window.setTimeout(() => {
      dismiss();
    }, 1550);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      ctx.revert();
    };
  }, [visible]);

  useEffect(() => {
    if (visible && videoReady && minElapsedRef.current) {
      dismiss();
    }
  }, [visible, videoReady]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[240] flex flex-col items-center justify-center bg-[#0d0e10] px-6 text-white"
    >
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-3 overflow-hidden text-[clamp(22px,3.2vw,38px)] font-bold tracking-[0.14em]">
          <span data-v7-loader-word className="inline-block">
            SOL2
          </span>
          <span data-v7-loader-word className="inline-block text-white/85">
            MIREYUN
          </span>
        </div>

        <div
          data-v7-loader-beam
          className="mt-4 h-px w-44 bg-gradient-to-r from-transparent via-white/80 to-transparent sm:w-56"
        />

        <div className="mt-4 overflow-hidden">
          <p data-v7-loader-word className="text-[12.5px] font-medium tracking-[0.06em] text-white/70">
            {locale === "ko" ? "미래연 그룹" : "SOL2 MIREYUN GROUP"}
          </p>
        </div>

        {/* 3개 독립 법인 브랜드 시그니처 */}
        <div data-v7-loader-dots className="mt-5 flex items-center gap-2.5">
          <span className="h-[2px] w-5 bg-[#56c29b]" />
          <span className="h-[2px] w-5 bg-[#6eb2e6]" />
          <span className="h-[2px] w-5 bg-[#e58ca4]" />
        </div>
      </div>
    </div>
  );
}
