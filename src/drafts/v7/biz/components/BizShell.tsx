"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { locales, ui, type BizPage, type Locale } from "../i18n";
import Header from "./Header";
import Footer from "./Footer";

const HIDDEN = "inset(-14% 100% -24% -2%)";
const SHOWN = "inset(-14% -6% -24% -2%)";

/**
 * 솔투 사이트 공통 틀 — 헤더 · 푸터 · 공통 모션
 *  - [data-bz-line]    : 붓으로 쓰듯 왼쪽에서 오른쪽으로 드러나는 제목 줄 (값 = 같은 제목 안의 줄 순서)
 *  - [data-bz-reveal]  : 화면에 들어오면 떠오르는 요소
 *  - [data-bz-words]   : 스크롤에 따라 어절([data-bz-word])이 진해지는 문장
 */
export default function BizShell({ locale, page, children }: { locale: Locale; page: BizPage; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locales.find((l) => l.code === locale)?.htmlLang ?? locale;
  }, [locale]);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".bz-progress");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar?.style.setProperty("--progress", String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (prefersReduced() || !root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-bz-line]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: HIDDEN },
          {
            clipPath: SHOWN,
            duration: 1.05,
            delay: Number(el.dataset.bzLine || 0) * 0.14,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      ScrollTrigger.batch("[data-bz-reveal]", {
        start: "top 91%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "power3.out", overwrite: true, clearProps: "transform" },
          ),
      });
      gsap.set("[data-bz-reveal]", { opacity: 0 });

      gsap.utils.toArray<HTMLElement>("[data-bz-words]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll("[data-bz-word]"),
          { opacity: 0.2 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: true } },
        );
      });
    }, root);

    // 안전망: '#앵커'로 바로 들어오면 스크롤 이벤트가 없을 수 있어, 화면 안에 숨은 요소를 직접 드러낸다
    const showInView = () => {
      const vh = window.innerHeight;
      const inView = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < vh;
      };
      root.querySelectorAll<HTMLElement>("[data-bz-reveal]").forEach((el) => {
        if (inView(el) && Number(getComputedStyle(el).opacity) < 0.05) gsap.to(el, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", clearProps: "transform" });
      });
      root.querySelectorAll<HTMLElement>("[data-bz-line]").forEach((el) => {
        if (inView(el) && el.style.clipPath) gsap.to(el, { clipPath: SHOWN, duration: 0.6, ease: "power3.out", clearProps: "clipPath" });
      });
    };
    const t1 = window.setTimeout(() => {
      ScrollTrigger.refresh();
      showInView();
    }, 400);
    const t2 = window.setTimeout(showInView, 1500);
    window.addEventListener("hashchange", showInView);

    // 계단 · 질문처럼 펼치면 높이가 바뀌는 부분이 많아, 본문 높이가 달라질 때 스크롤 기준점을 다시 잰다
    let pending = 0;
    let lastH = root.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (Math.abs(root.offsetHeight - lastH) < 2) return;
      lastH = root.offsetHeight;
      window.clearTimeout(pending);
      pending = window.setTimeout(() => ScrollTrigger.refresh(), 260);
    });
    ro.observe(root);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(pending);
      window.removeEventListener("hashchange", showInView);
      ro.disconnect();
      ctx.revert();
    };
  }, [locale, page]);

  return (
    <div ref={rootRef} id="top" className="flex min-h-[100dvh] flex-col">
      <a href="#main" className="bz-skip">
        {ui.skip[locale]}
      </a>
      <Header locale={locale} page={page} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
