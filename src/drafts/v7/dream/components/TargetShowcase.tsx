"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { prefersReduced } from "@/drafts/v7/lib/motion";
import { dreamHref, type Locale } from "../i18n";
import { targets, type TargetId } from "../content/programs";
import { Arrow } from "./ui";

/**
 * 누구와 함께하나요 — 4대 대상 인터랙티브 포토 에디토리얼 쇼케이스
 * - 기존 파워포인트풍 도넛 SVG를 완전히 걷어내고, 선택한 대상에 맞춰
 *   좌측 실사 사진과 우측 프로그램 인덱스가 살아 전환되는 문화예술 재단형 UI로 구성
 */
export default function TargetShowcase({
  locale,
  moreLabel,
}: {
  locale: Locale;
  moreLabel: string;
}) {
  const [active, setActive] = useState<TargetId>("youth");
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused || !inView || prefersReduced()) return;
    const id = window.setInterval(() => {
      setActive((cur) => {
        const idx = targets.findIndex((t) => t.id === cur);
        return targets[(idx + 1) % targets.length].id;
      });
    }, 5600);
    return () => window.clearInterval(id);
  }, [auto, paused, inView]);

  const pick = (id: TargetId) => {
    setAuto(false);
    setActive(id);
  };

  const current = targets.find((t) => t.id === active) ?? targets[0];

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 상단 4분할 에디토리얼 탭 바 */}
      <div
        role="tablist"
        aria-label={locale === "ko" ? "대상별 프로그램 선택" : "Choose audience"}
        className="grid grid-cols-2 border-y border-line sm:grid-cols-4"
      >
        {targets.map((t) => {
          const isSelected = t.id === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`dr-target-tab-${t.id}`}
              aria-selected={isSelected}
              aria-controls="dr-target-detail"
              onClick={() => pick(t.id)}
              className={`relative flex flex-col items-start gap-1 border-r border-line px-4 py-4 text-left transition-colors last:border-r-0 sm:px-6 sm:py-5 ${
                isSelected ? "bg-paper text-ink" : "bg-surface text-ink-mute hover:bg-paper/60 hover:text-ink"
              }`}
            >
              <span
                className={`text-[12px] font-medium ${
                  isSelected ? "text-burgundy" : "text-ink-mute"
                }`}
              >
                {t.tag[locale]}
              </span>
              <span className="text-[17px] font-bold tracking-[-0.025em] sm:text-[18.5px]">
                {t.label[locale]}
              </span>
              {/* 활성 하단 라인 / 자동 순환 시 진행 바 */}
              {isSelected && (
                <span
                  key={auto ? `${t.id}-${paused ? "p" : "r"}` : `${t.id}-manual`}
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-burgundy ${
                    auto && !paused && inView ? "dr-timer-bar" : ""
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 본문: 좌측 크로스페이드 실사 사진 + 우측 프로그램 명세 */}
      <div
        id="dr-target-detail"
        role="tabpanel"
        aria-labelledby={`dr-target-tab-${current.id}`}
        className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-12"
      >
        {/* 좌측 실사 포토 프레임 */}
        <div className="lg:col-span-6">
          <div className="dr-photo-frame aspect-[4/3] w-full">
            {targets.map((t) => {
              const on = t.id === active;
              return (
                <div
                  key={t.id}
                  aria-hidden={!on}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    on ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0"
                  }`}
                >
                  <Image
                    src={asset(t.image)}
                    alt={t.imageAlt[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[13px] text-ink-mute">{current.caption[locale]}</p>
        </div>

        {/* 우측 요약 + 프로그램 인덱스 (높이 흔들림 방지를 위해 min-h 유지) */}
        <div key={current.id} className="dr-fade-in lg:col-span-6">
          <span className="inline-block border border-line-strong bg-paper px-2.5 py-1 text-[12px] font-semibold text-burgundy">
            {current.label[locale]}
          </span>
          <p className="dr-serif mt-4 text-[clamp(21px,2.1vw,28px)] font-medium leading-[1.45] tracking-[-0.025em] text-ink">
            {current.summary[locale]}
          </p>

          <ul className="mt-7 divide-y divide-line border-y border-line">
            {current.programs.map((p) => (
              <li key={p.name.ko} className="py-4 sm:py-5">
                <p className="text-[16.5px] font-bold tracking-[-0.02em] text-ink">{p.name[locale]}</p>
                <p className="mt-1 text-[14.5px] leading-[1.68] text-ink-soft">{p.desc[locale]}</p>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <a href={dreamHref(locale, "programs", "targets")} className="dr-text-link text-burgundy">
              {moreLabel} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
