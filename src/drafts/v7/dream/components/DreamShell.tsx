"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { locales, ui, type DreamPage, type Locale } from "../i18n";
import Header from "./Header";
import Footer from "./Footer";

/**
 * 꿈키세 사이트 공통 셸 — 헤더 · 푸터 · 정제된 GSAP 모션
 * - [data-dr-line]    : 마스크 안에서 한 줄씩 부드럽게 떠오르는 제목
 * - [data-dr-reveal]  : 스크롤 진입 시 절제된 페이드 업
 * - [data-dr-curtain] : 사진 프레임 커튼 리빌
 */
export default function DreamShell({
  locale,
  page,
  transparentHeader = false,
  children,
}: {
  locale: Locale;
  page: DreamPage;
  transparentHeader?: boolean;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locales.find((l) => l.code === locale)?.htmlLang ?? locale;
  }, [locale]);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".dr-progress");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar?.style.setProperty("--progress", String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;
    const ctx = gsap.context(() => {
      // 첫 화면 제목: 즉시 또렷하게 등장 (리드 문장이 흐리게 남는 지연 버그 방지)
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-dr-hero] [data-dr-line]");
      if (heroLines.length) {
        gsap.fromTo(
          heroLines,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", delay: 0.05 },
        );
      }

      gsap.fromTo(
        "[data-dr-hero-fade]",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.06, ease: "power3.out", delay: 0.14 },
      );

      gsap.utils.toArray<HTMLElement>("[data-dr-line]").forEach((el) => {
        if (el.closest("[data-dr-hero]")) return;
        gsap.fromTo(
          el,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });

      ScrollTrigger.batch("[data-dr-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.out",
              overwrite: true,
            },
          ),
      });

      gsap.utils.toArray<HTMLElement>("[data-dr-curtain]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.35 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
    }, rootRef);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 320);
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [locale, page]);

  return (
    <div ref={rootRef} id="top" className="flex min-h-[100dvh] flex-col bg-paper text-ink">
      <a href="#main" className="dr-skip">
        {ui[locale].skip}
      </a>
      <Header locale={locale} page={page} transparentOverHero={transparentHeader} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
