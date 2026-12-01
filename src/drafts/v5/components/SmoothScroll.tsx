"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v5/lib/motion";
import { createV5Snap } from "@/drafts/v5/lib/snap";

type W = Window & { __v5lenis?: Lenis | null };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as W).__v5lenis;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.05 });
  else el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
}

export default function SmoothScroll() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("motion-ok");

    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    let detachSnap: (() => void) | null = null;

    if (!prefersReduced()) {
      const snap = createV5Snap();
      lenis = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        virtualScroll: snap.virtualScroll,
      });
      detachSnap = snap.attach(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as W).__v5lenis = lenis;
    }

    // 상단 진행 바
    const bar = document.querySelector<HTMLElement>(".v5-progress");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar?.style.setProperty("--progress", String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // 앵커 링크 부드러운 이동
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      history.replaceState(null, "", `#${id}`);
      scrollToId(id);
    };
    document.addEventListener("click", onClick);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", refresh);
      detachSnap?.();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      (window as W).__v5lenis = null;
    };
  }, []);

  return null;
}
