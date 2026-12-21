"use client";

import { useEffect, useRef, useState } from "react";
import { ui, type BizPage, type Locale } from "../i18n";
import { nav } from "../content/company";
import { pageHeads } from "../content/home";
import StrokeField from "./StrokeField";
import { Lines } from "./ui";

/** 하위 페이지 머리 — 흰 바탕의 큰 제목 + 오른쪽으로 오르는 붓결, 아래에 끈적하게 붙는 밑줄형 목차 */
export default function PageHero({ locale, page }: { locale: Locale; page: Exclude<BizPage, "home"> }) {
  const head = pageHeads[page];
  const tabs = nav.find((n) => n.page === page)!.sub;
  const [current, setCurrent] = useState(tabs[0].hash);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.hash)).filter((el): el is HTMLElement => !!el);
    const pick = () => {
      const line = window.innerHeight * 0.36;
      let id = tabs[0].hash;
      for (const el of els) if (el.getBoundingClientRect().top <= line) id = el.id;
      setCurrent(id);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    return () => window.removeEventListener("scroll", pick);
  }, [tabs]);

  // 좁은 화면에서 현재 탭이 보이도록 목차만 옆으로 민다
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && tab && list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  }, [current]);

  return (
    <>
      <section className="relative overflow-hidden pt-[var(--header-h)]">
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <StrokeField preset="page" />
        </div>
        <div className="bz-container relative pb-10 pt-14 sm:pt-20 md:pb-28 md:pt-24">
          <h1 className="bz-h1 max-w-[16em]">
            <Lines text={head.title[locale]} hero />
          </h1>
          <p className="bz-lead bz-rise mt-6 max-w-[34em] text-ink-soft">{head.lead[locale]}</p>
        </div>
        <div className="h-[150px] md:hidden">
          <StrokeField preset="page" />
        </div>
      </section>

      <nav aria-label={ui.onThisPage[locale]} className="bz-subnav sticky z-[90] border-y border-line bg-paper">
        <ul ref={listRef} className="bz-container bz-hscroll relative flex gap-8 overflow-x-auto sm:gap-10">
          {tabs.map((t) => (
            <li key={t.hash}>
              <a
                href={`#${t.hash}`}
                aria-current={current === t.hash ? "true" : undefined}
                className="bz-tab inline-flex h-[58px] items-center whitespace-nowrap text-[16px] font-bold text-ink-mute hover:text-ink"
              >
                {t.label[locale]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
