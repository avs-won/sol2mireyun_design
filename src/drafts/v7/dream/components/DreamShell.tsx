"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { locales, ui, type DreamPage, type Locale } from "../i18n";
import Header from "./Header";
import Footer from "./Footer";

/**
 * 꿈키세 사이트 공통 틀 — 헤더 · 푸터 · 공통 모션
 *  - [data-dr-line]   : 마스크 안에서 한 줄씩 올라오는 제목
 *  - [data-dr-reveal] : 화면에 들어오면 살짝 떠오르는 요소
 *  - [data-dr-parallax="0.15"] : 스크롤에 따라 천천히 움직이는 이미지
 */
export default function DreamShell({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: DreamPage;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locales.find((l) => l.code === locale)?.htmlLang ?? locale;
  }, [locale]);

  // 상단 스크롤 진행 바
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
      // 첫 화면 제목: 바로 재생
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-dr-hero] [data-dr-line]");
      gsap.fromTo(
        heroLines,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, stagger: 0.09, ease: "expo.out", delay: 0.15 },
      );
      gsap.fromTo(
        "[data-dr-hero-fade]",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.45 },
      );

      // 나머지 제목 줄: 화면에 들어올 때
      gsap.utils.toArray<HTMLElement>("[data-dr-line]").forEach((el) => {
        if (el.closest("[data-dr-hero]")) return;
        gsap.fromTo(
          el,
          { yPercent: 110 },
          { yPercent: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } },
        );
      });

      ScrollTrigger.batch("[data-dr-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.07, ease: "power3.out", overwrite: true },
          ),
      });

      gsap.utils.toArray<HTMLElement>("[data-dr-parallax]").forEach((el) => {
        const amount = Number(el.dataset.drParallax || 0.12);
        gsap.fromTo(
          el,
          { yPercent: -amount * 50 },
          {
            yPercent: amount * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }, rootRef);

    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 400);
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [locale, page]);

  return (
    <div ref={rootRef} id="top" className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="dr-skip">
        {ui[locale].skip}
      </a>
      <Header locale={locale} page={page} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
