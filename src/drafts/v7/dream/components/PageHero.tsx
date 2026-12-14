"use client";

import { useEffect, useState } from "react";
import { Lines } from "./ui";

type Tab = { label: string; hash: string };

/**
 * 하위 페이지 에디토리얼 헤더 + 풀폭 1px 헤어라인 스티키 서브바
 * - 기존 떠다니는 알약 필(본문 가림)과 빈 숫자 아치를 완전히 제거
 * - 스크롤 위치 기반 ScrollSpy로 긴 섹션에서도 활성 섹션을 정확히 표시
 */
export default function PageHero({
  kicker,
  title,
  lead,
  tabs,
  navLabel,
}: {
  kicker: string;
  title: string;
  lead: string;
  tabs: Tab[];
  navLabel: string;
}) {
  const [current, setCurrent] = useState(tabs[0]?.hash);

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + 180;
      let activeHash = tabs[0]?.hash;
      for (const tab of tabs) {
        const el = document.getElementById(tab.hash);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) activeHash = tab.hash;
      }
      setCurrent(activeHash);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [tabs]);

  return (
    <>
      <section
        data-dr-hero
        className="border-b border-line bg-paper pb-12 pt-[calc(var(--header-h)+48px)] sm:pb-16 sm:pt-[calc(var(--header-h)+68px)]"
      >
        <div className="dr-container grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p data-dr-hero-fade className="dr-eyebrow text-burgundy">
              {kicker}
            </p>
            <h1 className="dr-page-title mt-4 text-ink">
              <Lines text={title} />
            </h1>
          </div>
          <p
            data-dr-hero-fade
            className="max-w-[50ch] text-[16px] leading-[1.82] text-ink-soft lg:col-span-5 lg:pb-1"
          >
            {lead}
          </p>
        </div>
      </section>

      <nav
        aria-label={navLabel}
        className="sticky top-[var(--header-h)] z-[90] border-b border-line bg-surface/95 backdrop-blur-md"
      >
        <div className="dr-container">
          <ul className="dr-hscroll flex items-center gap-6 overflow-x-auto sm:gap-8">
            {tabs.map((t) => {
              const active = current === t.hash;
              return (
                <li key={t.hash} className="shrink-0">
                  <a
                    href={`#${t.hash}`}
                    aria-current={active ? "true" : undefined}
                    className={`relative inline-flex h-[50px] items-center text-[14px] font-semibold transition-colors ${
                      active ? "text-burgundy" : "text-ink-mute hover:text-ink"
                    }`}
                  >
                    {t.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] bg-burgundy transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
