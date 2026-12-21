"use client";

import { useEffect, useState } from "react";
import { ipHref, ui, type Locale } from "../i18n";
import { Lines } from "./ui";

type Tab = { label: string; hash: string };

/** 하위 메뉴가 없는 페이지에서 매번 새 배열이 생기지 않게 밖에 둔다 */
const NONE: Tab[] = [];

/**
 * 하위 페이지 머리 — 둥근 딥그린 무대에 현재 위치 + 메뉴 이름 제목, 아래 끈적한 알약형 하위 메뉴(스크롤스파이)
 */
export default function PageHero({ locale, title, lead, tabs = NONE }: { locale: Locale; title: string; lead: string; tabs?: Tab[] }) {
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
        className="ip-stage mx-3 mt-3 rounded-[28px] pb-12 pt-[calc(var(--header-h)+36px)] text-white sm:mx-4 sm:mt-4 sm:rounded-[40px] sm:pb-20 sm:pt-[calc(var(--header-h)+64px)]"
      >
        <div aria-hidden="true" className="ip-orb" style={{ ["--mx" as string]: "82%", ["--my" as string]: "30%" }} />
        <div className="ip-container relative">
          <ol data-ip-hero-fade aria-label={ui[locale].here} className="flex items-center gap-2 text-[14.5px] text-white/60">
            <li>
              <a href={ipHref(locale, "home")} className="hover:text-white">
                {ui[locale].home}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">›</span>
              <span aria-current="page" className="font-bold text-mint">
                {title}
              </span>
            </li>
          </ol>
          <h1 className="ip-h1 mt-5 text-white">
            <Lines text={title} dark />
          </h1>
          <p data-ip-hero-fade className="mt-5 max-w-[62ch] text-[17px] leading-[1.85] text-white/70">
            {lead}
          </p>
        </div>
      </section>

      {tabs.length > 0 && (
      <nav aria-label={title} className="ip-subnav sticky z-[90] mt-3 bg-paper/92 py-2 backdrop-blur-xl">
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
      )}
    </>
  );
}
