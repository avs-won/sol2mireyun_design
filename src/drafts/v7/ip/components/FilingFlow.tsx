"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import type { Locale } from "../i18n";
import { filingFlow } from "../content/practice";
import { Picto } from "./ui";

/**
 * 출원 5단계 흐름 — 스크롤에 맞춰 진행선이 그어지고, 선이 닿은 단계의 아이콘이 '점등'된다.
 * 데스크톱 가로 / 모바일 세로. 어두운 면(나이트 그린) 위에서 쓴다.
 */
export default function FilingFlow({ locale }: { locale: Locale }) {
  const steps = filingFlow[locale];
  const ref = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-flow-node]", root);
    if (prefersReduced()) {
      nodes.forEach((n) => (n.dataset.on = "true"));
      gsap.set(root.querySelectorAll("[data-flow-fill]"), { scaleX: 1, scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          "[data-flow-fill='x']",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 75%", end: "bottom 55%", scrub: 0.6 } },
        );
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          "[data-flow-fill='y']",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
        );
      });
      nodes.forEach((n, i) => {
        ScrollTrigger.create({
          trigger: n,
          start: window.innerWidth >= 1024 ? `top ${75 - i * 4}%` : "top 68%",
          onEnter: () => (n.dataset.on = "true"),
          onLeaveBack: () => (n.dataset.on = "false"),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={ref} className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
      {/* 진행선 */}
      <span aria-hidden="true" className="absolute left-[27px] top-2 bottom-2 w-px bg-white/14 lg:hidden">
        <span data-flow-fill="y" className="absolute inset-0 origin-top bg-mint" />
      </span>
      <span aria-hidden="true" className="absolute left-[28px] right-[28px] top-[28px] hidden h-px bg-white/14 lg:block">
        <span data-flow-fill="x" className="absolute inset-0 origin-left bg-gradient-to-r from-mint to-white" />
      </span>

      {steps.map((s) => (
        <li key={s.title} data-flow-node data-on="false" className="group relative flex gap-5 lg:block">
          <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/25 bg-night text-white/60 transition-all duration-500 group-data-[on=true]:border-mint group-data-[on=true]:bg-mint group-data-[on=true]:text-night">
            <Picto name={s.icon} size={24} />
          </span>
          <div className="lg:mt-7">
            <p className="text-[19px] font-extrabold leading-snug tracking-[-0.035em] text-white">{s.title}</p>
            <p className="mt-2.5 max-w-[34ch] text-[14.5px] leading-[1.75] text-white/62">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
