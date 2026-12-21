"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import type { Locale } from "../i18n";
import { road } from "../content/home";
import { Lines } from "./ui";

/** 로고 '2'의 획을 길게 늘인 곡선. 정거장은 곡선 위의 점 (viewBox 1300×460) */
const CURVE =
  "M30 320C40 265 65 236 100 236C175 236 170 392 300 392C400 392 480 330 580 292C680 254 790 222 890 188C990 154 1110 110 1200 70C1235 54 1260 42 1290 26";
/** x·y: 정거장 위치(%), t: 획이 그 지점을 지날 때의 진행률, above: 글을 획 위쪽에 둘지 */
const STOPS = [
  { x: 100, y: 236, t: 0.09, above: true },
  { x: 300, y: 392, t: 0.31, above: false },
  { x: 580, y: 292, t: 0.51, above: false },
  { x: 890, y: 188, t: 0.73, above: false },
  { x: 1200, y: 70, t: 0.95, above: false },
];

/** 5단계 — 화면을 내리면 굵은 획이 오른쪽 위로 써지고, 지나간 단계가 켜진다 */
export default function Road({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const mark = (p: number) =>
        el.querySelectorAll<HTMLElement>("[data-stop]").forEach((s) => (s.dataset.on = String(p >= Number(s.dataset.stop))));
      mark(0);
      gsap.fromTo(
        "[data-road]",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 62%", end: "bottom 88%", scrub: 0.6, onUpdate: (s) => mark(s.progress) },
        },
      );
      gsap.fromTo(
        "[data-road-v]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-road-v]", start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="road" className="overflow-hidden bg-night py-20 text-white sm:py-28">
      <div className="bz-container">
        <h2 className="bz-h2">
          <Lines text={road.title[locale]} />
        </h2>
        <p data-bz-reveal className="bz-lead mt-5 text-white/75">
          {road.lead[locale]}
        </p>
      </div>

      <div className="relative mx-auto mt-4 hidden max-w-[1560px] lg:block">
        <svg viewBox="0 0 1300 560" className="block w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="bz-road" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#2349a0" />
              <stop offset="0.45" stopColor="#157cab" />
              <stop offset="1" stopColor="#12aebf" />
            </linearGradient>
          </defs>
          <path d={CURVE} fill="none" stroke="#202b60" strokeWidth={26} strokeLinecap="round" />
          <path data-road d={CURVE} pathLength={1} strokeDasharray="1 1" fill="none" stroke="url(#bz-road)" strokeWidth={26} strokeLinecap="round" />
        </svg>
        <ol>
          {road.steps.map((s, i) => {
            const p = STOPS[i];
            const last = i === STOPS.length - 1;
            return (
              <li
                key={s.name.ko}
                data-stop={p.t}
                data-on="true"
                className="bz-stop absolute w-0"
                style={{ left: `${(p.x / 1300) * 100}%`, top: `${(p.y / 560) * 100}%` }}
              >
                <span aria-hidden="true" className="bz-stop-dot absolute -left-[7px] -top-[7px] h-[14px] w-[14px] rounded-full bg-white" />
                <div className={`bz-stop-text absolute w-[clamp(168px,14vw,210px)] ${p.above ? "bottom-8 -left-2" : last ? "-left-[84px] top-14" : "-left-2 top-9"}`}>
                  <p className="text-[clamp(20px,1.8vw,25px)] font-bold tracking-[-0.04em]">{s.name[locale]}</p>
                  <p className="mt-1 text-[15.5px] leading-[1.6] text-white/75">{s.body[locale]}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="bz-container mt-10 lg:hidden">
        <div className="relative pl-10">
          <div aria-hidden="true" className="absolute bottom-6 left-[5px] top-2 w-3 rounded-full bg-night-soft">
            <div data-road-v className="h-full w-full origin-top rounded-full bg-gradient-to-b from-step-4 via-step-2 to-teal" />
          </div>
          <ol className="space-y-8">
            {road.steps.map((s) => (
              <li key={s.name.ko} className="relative">
                <span aria-hidden="true" className="absolute -left-[32px] top-[10px] h-2 w-2 rounded-full bg-white" />
                <p className="text-[21px] font-bold tracking-[-0.04em]">{s.name[locale]}</p>
                <p className="mt-0.5 text-[16px] leading-[1.65] text-white/75">{s.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
