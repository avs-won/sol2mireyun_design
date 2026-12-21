"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { dreamHref, ui, type Locale } from "../i18n";
import { Lines } from "./ui";

type Tab = { label: string; hash: string };

/**
 * 하위 페이지 머리 — 현재 위치 + 메뉴 이름 제목 + 활동사진, 아래에 하위 메뉴 탭(스크롤 위치에 따라 현재 섹션 표시)
 */
export default function PageHero({
  locale,
  title,
  lead,
  tabs,
  image,
  imageAlt,
}: {
  locale: Locale;
  title: string;
  lead: string;
  tabs: Tab[];
  /** 오른쪽 아치에 들어갈 사진 */
  image: string;
  imageAlt: string;
}) {
  const [current, setCurrent] = useState(tabs[0]?.hash);

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.hash)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tabs]);

  return (
    <>
      <section
        data-dr-hero
        className="relative overflow-hidden pb-14 pt-[calc(var(--header-h)+48px)] sm:pb-16 sm:pt-[calc(var(--header-h)+72px)] md:min-h-[400px]"
      >
        <div
          data-dr-hero-fade
          className="dr-arch absolute -right-10 top-[calc(var(--header-h)+24px)] hidden h-[380px] w-[270px] overflow-hidden bg-blush md:block lg:right-[6vw] lg:w-[300px]"
        >
          <Image src={asset(image)} alt={imageAlt} fill priority sizes="300px" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-wine-deep/35 to-transparent" />
        </div>
        <div className="dr-container relative">
          <ol
            data-dr-hero-fade
            aria-label={ui[locale].here}
            className="flex items-center gap-2 text-[14.5px] text-ink-mute"
          >
            <li>
              <a href={dreamHref(locale, "home")} className="hover:text-wine">
                {ui[locale].home}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">›</span>
              <span aria-current="page" className="font-bold text-wine">
                {title}
              </span>
            </li>
          </ol>
          <h1 className="dr-h1 mt-5 text-ink md:max-w-[calc(100%-340px)]">
            <Lines text={title} />
          </h1>
          <p
            data-dr-hero-fade
            className="mt-5 max-w-[56ch] text-[17px] leading-[1.85] text-ink-soft md:max-w-[min(56ch,calc(100%-340px))]"
          >
            {lead}
          </p>
        </div>
      </section>

      <nav aria-label={ui[locale].onThisPage} className="dr-subnav sticky z-[90] px-[var(--gutter)]">
        <ul className="dr-hscroll mx-auto flex w-max max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-paper/90 p-1.5 shadow-[0_14px_34px_-20px_rgba(45,15,25,0.4)] backdrop-blur-xl">
          {tabs.map((t) => (
            <li key={t.hash}>
              <a
                href={`#${t.hash}`}
                aria-current={current === t.hash ? "true" : undefined}
                className="dr-tab inline-flex h-10 items-center whitespace-nowrap rounded-full border border-transparent px-4 text-[14px] font-bold text-ink-soft transition-colors duration-300 hover:text-wine sm:px-5"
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
