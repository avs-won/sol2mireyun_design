"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { locales, ui, type IpPage, type Locale } from "../i18n";
import Header from "./Header";
import Footer from "./Footer";
import QuickDock from "./QuickDock";

/**
 * 특허 사이트 공통 틀 — 헤더 · 푸터 · 공통 모션
 *  - [data-ip-line]      : 마스크 안에서 한 줄씩 올라오는 제목
 *  - [data-ip-reveal]    : 화면에 들어오면 떠오르는 요소
 *  - svg[data-ip-draw]   : 안쪽 [data-ip-stroke] 선이 화면에 들어올 때 '그려지는' 픽토그램 · 도면
 *  - [data-ip-parallax]  : 스크롤에 따라 천천히 움직이는 요소
 *  - [data-ip-words]     : 스크롤에 따라 어절이 하나씩 진해지는 문장
 */
export default function IpShell({ locale, page, children }: { locale: Locale; page: IpPage; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locales.find((l) => l.code === locale)?.htmlLang ?? locale;
  }, [locale]);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".ip-progress");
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
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-ip-hero] [data-ip-line]");
      gsap.fromTo(heroLines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: "expo.out", delay: 0.15 });
      gsap.fromTo(
        "[data-ip-hero-fade]",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.45 },
      );

      gsap.utils.toArray<HTMLElement>("[data-ip-line]").forEach((el) => {
        if (el.closest("[data-ip-hero]")) return;
        gsap.fromTo(
          el,
          { yPercent: 110 },
          { yPercent: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } },
        );
      });

      ScrollTrigger.batch("[data-ip-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.07, ease: "power3.out", overwrite: true, clearProps: "transform" },
          ),
      });

      // 픽토그램 · 도면 선 그리기
      gsap.utils.toArray<SVGSVGElement>("svg[data-ip-draw]").forEach((svg) => {
        if (svg.closest("[data-ip-hero]")) return; // 히어로 도면은 자체 타임라인
        const strokes = svg.querySelectorAll("[data-ip-stroke]");
        gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.to(strokes, {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: "power2.inOut",
          scrollTrigger: { trigger: svg, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-ip-parallax]").forEach((el) => {
        const amount = Number(el.dataset.ipParallax || 0.12);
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

      gsap.utils.toArray<HTMLElement>("[data-ip-words]").forEach((el) => {
        const words = el.querySelectorAll("[data-ip-word]");
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: true },
          },
        );
      });
    }, rootRef);

    // 안전망: '#앵커'로 바로 들어오거나 코드로 점프한 경우, 스크롤 이벤트 없이 화면 안에 있는 요소가
    // 숨은 채로 남지 않도록 직접 드러낸다.
    const showInView = () => {
      const vh = window.innerHeight;
      const inView = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < vh;
      };
      document.querySelectorAll<HTMLElement>("[data-ip-reveal]").forEach((el) => {
        if (inView(el) && Number(getComputedStyle(el).opacity) < 0.05) gsap.to(el, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", clearProps: "transform" });
      });
      document.querySelectorAll<HTMLElement>("[data-ip-line]").forEach((el) => {
        if (inView(el)) gsap.to(el, { yPercent: 0, duration: 0.8, ease: "expo.out" });
      });
      document.querySelectorAll<SVGSVGElement>("svg[data-ip-draw]").forEach((svg) => {
        if (inView(svg) && !svg.closest("[data-ip-hero]")) gsap.to(svg.querySelectorAll("[data-ip-stroke]"), { strokeDashoffset: 0, duration: 1, stagger: 0.06 });
      });
    };
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      showInView();
    }, 400);
    const timer2 = window.setTimeout(showInView, 1400);
    window.addEventListener("hashchange", showInView);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(timer2);
      window.removeEventListener("hashchange", showInView);
      ctx.revert();
    };
  }, [locale, page]);

  return (
    <div ref={rootRef} id="top" className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="ip-skip">
        {ui[locale].skip}
      </a>
      <Header locale={locale} page={page} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
      <QuickDock locale={locale} />
    </div>
  );
}
