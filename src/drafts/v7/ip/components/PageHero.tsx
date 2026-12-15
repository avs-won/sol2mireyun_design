"use client";

import { useEffect, useState } from "react";
import { Lines } from "./ui";

type Tab = { label: string; hash: string };

/**
 * 하위 페이지 머리 — 홈과 같은 둥근 딥그린 무대 + 큰 제목, 아래 끈적한 알약형 목차(스크롤스파이)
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
    const els = tabs.map((t) => document.getElementById(t.hash)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tabs]);

  return (
    <>
      <section
        data-ip-hero
        className="ip-stage mx-3 mt-3 rounded-[28px] pb-16 pt-[calc(var(--header-h)+48px)] text-white sm:mx-4 sm:mt-4 sm:rounded-[40px] sm:pb-24 sm:pt-[calc(var(--header-h)+80px)]"
      >
        <div aria-hidden="true" className="ip-orb" style={{ ["--mx" as string]: "82%", ["--my" as string]: "30%" }} />
        <div className="ip-container relative">
          <p data-ip-hero-fade className="ip-kicker ip-kicker-dark">
            {kicker}
          </p>
          <h1 className="ip-h1 mt-6 max-w-[18ch] text-white">
            <Lines text={title} dark />
          </h1>
          <p data-ip-hero-fade className="mt-7 max-w-[58ch] text-[17px] leading-[1.85] text-white/70">
            {lead}
          </p>
        </div>
      </section>

      <nav aria-label={navLabel} className="ip-subnav sticky z-[90] mt-3 bg-paper/92 py-2 backdrop-blur-xl">
        <ul className="ip-container ip-hscroll flex gap-1.5 overflow-x-auto">
          {tabs.map((t) => (
            <li key={t.hash}>
              <a
                href={`#${t.hash}`}
                aria-current={current === t.hash ? "true" : undefined}
                className="ip-tab relative inline-flex h-11 items-center whitespace-nowrap px-4 text-[14.5px] font-bold text-ink-soft"
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
