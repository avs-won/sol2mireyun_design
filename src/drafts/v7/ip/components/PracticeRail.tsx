"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { Arrow, Lines, Picto, type PictoName } from "./ui";

type Tile = { title: string; body: string; href: string; icon: PictoName };

/**
 * 업무 분야 — 데스크톱에서는 화면을 고정한 채 세로 스크롤로 카드가 가로로 흘러가고(진행 바 포함),
 * 모바일·태블릿과 동작 줄이기 환경에서는 손가락으로 넘기는 가로 목록.
 */
export default function PracticeRail({
  kicker,
  title,
  lead,
  tiles,
  extra,
}: {
  kicker: string;
  title: string;
  lead: string;
  tiles: Tile[];
  extra: { title: string; body: string; href: string };
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReduced()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (st) => section.style.setProperty("--rail", String(st.progress)),
        },
      });
      return () => tween.scrollTrigger?.kill();
    });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(t);
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden py-24 sm:py-28 lg:flex lg:min-h-[100dvh] lg:flex-col lg:justify-center lg:py-0">
      <div className="ip-container">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10 sm:pb-12">
          <div>
            <p data-ip-reveal className="ip-kicker">
              {kicker}
            </p>
            <h2 className="ip-h2 mt-4 text-ink">
              <Lines text={title} />
            </h2>
          </div>
          <p data-ip-reveal className="max-w-[40ch] text-[16px] leading-[1.8] text-ink-soft">
            {lead}
          </p>
        </div>
      </div>
      <ul
        ref={trackRef}
        className="ip-hscroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 lg:snap-none lg:overflow-visible"
      >
        {tiles.map((tile) => (
          <li key={tile.title} className="w-[min(82vw,400px)] shrink-0 snap-start">
            <a
              href={tile.href}
              className="group flex h-[400px] flex-col justify-between rounded-[32px] bg-mist p-8 transition-colors duration-500 hover:bg-forest sm:h-[440px] sm:p-10"
            >
              <span className="flex items-start justify-between">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-paper text-forest transition-colors duration-500 group-hover:bg-mint">
                  <Picto name={tile.icon} size={30} />
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-forest transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-mint group-hover:text-mint">
                  <Arrow />
                </span>
              </span>
              <span>
                <span className="block text-[clamp(24px,2.1vw,30px)] font-extrabold leading-tight tracking-[-0.045em] text-ink transition-colors duration-500 group-hover:text-white">
                  {tile.title}
                </span>
                <span className="mt-3 block text-[15.5px] leading-[1.75] text-ink-soft transition-colors duration-500 group-hover:text-white/75">
                  {tile.body}
                </span>
              </span>
            </a>
          </li>
        ))}
        <li className="w-[min(82vw,400px)] shrink-0 snap-start">
          <a
            href={extra.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-[400px] flex-col justify-between overflow-hidden rounded-[32px] bg-night p-8 text-white sm:h-[440px] sm:p-10"
          >
            <span aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <span className="relative flex items-start justify-between">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-mint text-night">
                <Picto name="relay" size={30} />
              </span>
              <span className="text-[22px] text-mint">↗</span>
            </span>
            <span className="relative">
              <span className="block text-[clamp(24px,2.1vw,30px)] font-extrabold leading-tight tracking-[-0.045em]">{extra.title}</span>
              <span className="mt-3 block text-[15.5px] leading-[1.75] text-white/70">{extra.body}</span>
            </span>
          </a>
        </li>
        <li aria-hidden="true" className="w-px shrink-0" />
      </ul>
      <div aria-hidden="true" className="ip-container mt-8 hidden lg:block">
        <div className="h-[3px] overflow-hidden rounded-full bg-mist-deep">
          <div className="h-full origin-left rounded-full bg-forest" style={{ transform: "scaleX(var(--rail, 0))" }} />
        </div>
      </div>
    </section>
  );
}
