"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import { Arrow, Lines } from "./ui";

type Stage = { label: string; desc: string };

/**
 * 홈 히어로 — 둥근 딥그린 무대 위 가운데 정렬 큰 제목.
 *  - 아이디어 빛: 민트 광원이 커서를 천천히 따라온다 (마우스 환경)
 *  - 동심원 4겹이 숨 쉬듯 퍼짐
 *  - 아래 '아이디어 → 특허권 → 사업화' 트랙: 빛 점이 단계를 따라 흐르며 현재 단계가 켜진다
 *  - 처음엔 화면을 꽉 채우고, 스크롤을 시작하면 가장자리가 안으로 들어오며 둥근 무대로 줄어든다
 *    (clip-path로만 바꿔 레이아웃이 흔들리지 않음, 동작 줄이기 환경에선 처음부터 둥근 무대)
 * 그룹 메인(사진 히어로 · 왼쪽 정렬 · 하단 바로가기 바)과 다른 구성.
 */
export default function HeroStage({
  kicker,
  title,
  lead,
  cta,
  ctaHref,
  cta2,
  cta2Href,
  stages,
  trackLabel,
}: {
  kicker: string;
  title: string;
  lead: string;
  cta: string;
  ctaHref: string;
  cta2: string;
  cta2Href: string;
  stages: Stage[];
  trackLabel: string;
}) {
  const stageRef = useRef<HTMLElement | null>(null);

  // 커서를 따라오는 광원
  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const pos = { x: 50, y: 42 };
    const toX = gsap.quickTo(pos, "x", { duration: 1.6, ease: "power3.out", onUpdate: () => el.style.setProperty("--mx", `${pos.x}%`) });
    const toY = gsap.quickTo(pos, "y", { duration: 1.6, ease: "power3.out", onUpdate: () => el.style.setProperty("--my", `${pos.y}%`) });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      toX(((e.clientX - r.left) / r.width) * 100);
      toY(((e.clientY - r.top) / r.height) * 100);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // 꽉 찬 화면 → 둥근 무대
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const small = window.matchMedia("(max-width: 639px)").matches;
    const end = small ? "inset(10px 10px 10px 10px round 28px)" : "inset(16px 16px 16px 16px round 40px)";
    if (prefersReduced()) {
      el.style.clipPath = end;
      return;
    }
    const tween = gsap.fromTo(
      el,
      { clipPath: "inset(0px 0px 0px 0px round 0px)" },
      { clipPath: end, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "+=360", scrub: 0.5 } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  // 단계 트랙: 빛 점이 흐르고 단계가 차례로 켜짐 (반복)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const nodes = el.querySelectorAll<HTMLElement>("[data-track-node]");
    const dot = el.querySelector<HTMLElement>("[data-track-dot]");
    if (prefersReduced() || !dot) {
      nodes.forEach((n) => (n.dataset.on = "true"));
      return;
    }
    const tl = gsap.timeline({ delay: 1.2, repeat: -1, repeatDelay: 0.8 });
    tl.set(nodes, { attr: { "data-on": "false" } }).set(dot, { left: "0%", opacity: 0 });
    nodes.forEach((n, i) => {
      const at = nodes.length > 1 ? (i / (nodes.length - 1)) * 100 : 0;
      tl.to(dot, { left: `${at}%`, opacity: 1, duration: i === 0 ? 0.4 : 1.1, ease: "power2.inOut" }).set(n, { attr: { "data-on": "true" } });
      tl.to({}, { duration: 0.6 });
    });
    tl.to(dot, { opacity: 0, duration: 0.5 }).to({}, { duration: 1.2 });
    return () => void tl.kill();
  }, []);

  return (
    <section
      ref={stageRef}
      data-ip-hero
      className="ip-stage flex min-h-[100dvh] flex-col justify-center px-5 pb-16 pt-[calc(var(--header-h)+40px)] text-white sm:pb-20"
    >
      <div aria-hidden="true" className="ip-orb" />
      {[380, 620, 880, 1160].map((s, i) => (
        <span key={s} aria-hidden="true" className="ip-ring" style={{ width: s, animationDelay: `${i * 0.9}s` }} />
      ))}

      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
        <p data-ip-hero-fade className="ip-kicker ip-kicker-dark">
          {kicker}
        </p>
        <h1 className="ip-display mt-7 text-white">
          <Lines text={title} dark />
        </h1>
        <p data-ip-hero-fade className="mt-7 max-w-[46ch] text-[clamp(16px,1.3vw,18.5px)] leading-[1.85] text-white/72">
          {lead}
        </p>
        <div data-ip-hero-fade className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={ctaHref} className="ip-btn ip-btn-light">
            {cta} <Arrow />
          </a>
          <a href={cta2Href} className="ip-btn ip-btn-outline-light">
            {cta2}
          </a>
        </div>

        {/* 아이디어 → 특허권 → 사업화 */}
        <div data-ip-hero-fade className="mt-16 w-full max-w-[860px] sm:mt-20">
          <p className="text-[13px] font-semibold text-white/50">{trackLabel}</p>
          <div className="relative mt-5">
            <span aria-hidden="true" className="absolute inset-x-[16.6%] top-[22px] hidden h-px bg-white/15 sm:block">
              <span
                data-track-dot
                className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint shadow-[0_0_16px_4px_rgba(127,214,179,0.7)]"
              />
            </span>
            <ol className="grid gap-3 sm:grid-cols-3 sm:gap-6">
              {stages.map((s) => (
                <li key={s.label} data-track-node data-on="false" className="group flex flex-col items-center">
                  <span className="relative z-10 inline-flex h-11 items-center rounded-full border border-white/20 bg-night/70 px-5 text-[15px] font-extrabold tracking-[-0.03em] text-white/70 backdrop-blur transition-all duration-500 group-data-[on=true]:border-mint group-data-[on=true]:bg-mint group-data-[on=true]:text-night">
                    {s.label}
                  </span>
                  <span className="mt-2.5 text-[13px] text-white/55">{s.desc}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
