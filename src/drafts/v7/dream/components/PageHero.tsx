"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { Lines } from "./ui";

type Tab = { label: string; hash: string };

/**
 * 하위 페이지 머리 + 떠 있는 목차 탭(스크롤 위치에 따라 현재 섹션 표시)
 */
export default function PageHero({
  kicker,
  title,
  lead,
  tabs,
  navLabel,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  lead: string;
  tabs: Tab[];
  navLabel: string;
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
        className="relative overflow-hidden pb-14 pt-[calc(var(--header-h)+56px)] sm:pb-20 sm:pt-[calc(var(--header-h)+88px)]"
      >
        <div
          data-dr-hero-fade
          className="dr-arch absolute -right-16 top-[calc(var(--header-h)+24px)] hidden h-[400px] w-[300px] overflow-hidden bg-blush md:block lg:right-[6vw] lg:h-[440px] lg:w-[330px]"
        >
          <Image src={asset(image)} alt={imageAlt} fill priority sizes="330px" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-wine-deep/35 to-transparent" />
        </div>
        <div className="dr-container relative">
          <p data-dr-hero-fade className="dr-kicker">
            {kicker}
          </p>
          <h1 className="dr-h1 mt-5 max-w-[18ch] text-ink md:max-w-[min(18ch,calc(100%-340px))]">
            <Lines text={title} />
          </h1>
          <p
            data-dr-hero-fade
            className="mt-7 max-w-[56ch] text-[17px] leading-[1.85] text-ink-soft md:max-w-[min(56ch,calc(100%-340px))]"
          >
            {lead}
          </p>
        </div>
      </section>

      <nav aria-label={navLabel} className="dr-subnav sticky z-[90] px-[var(--gutter)]">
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
