"use client";

import { useEffect, useMemo, useState } from "react";
import { IS_DRAFT } from "@/lib/env";
import { ScrollTrigger } from "@/drafts/v7/lib/motion";
import { ui, type Locale } from "../i18n";
import { newsUi, pageHeads } from "../content/home";
import { nav } from "../content/org";
import { donationReportYears, formatNewsDate, newsCategoryLabel, sortedNews, type NewsCategory } from "../content/news";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import PhotoGallery from "../components/PhotoGallery";
import { gallery, galleryHeads } from "../content/gallery";
import { Lines } from "../components/ui";

type Filter = NewsCategory | "all";
const filters: Filter[] = ["all", "notice", "press", "activity"];

export default function NewsPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "news")!.sub!;
  const all = useMemo(() => sortedNews(), []);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);

  // 홈의 최신 소식 카드에서 #항목id 로 들어오면 그 소식을 펼친다
  useEffect(() => {
    const applyHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || !all.some((n) => n.id === id)) return;
      setFilter("all");
      setOpen(id);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "center" }), 300);
    };
    const timer = window.setTimeout(applyHash, 0);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", applyHash);
    };
  }, [all]);

  // 필터 · 펼침으로 목록 높이가 바뀌면 아래 섹션의 스크롤 트리거 위치를 다시 계산
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 560);
    return () => window.clearTimeout(id);
  }, [filter, open]);

  const list = filter === "all" ? all : all.filter((n) => n.category === filter);
  const byYear = list.reduce<Record<string, typeof list>>((acc, n) => {
    const y = n.date.slice(0, 4);
    (acc[y] ||= []).push(n);
    return acc;
  }, {});
  const yearsDesc = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));

  return (
    <DreamShell locale={locale} page="news">
      <PageHero
        kicker={pageHeads.news.kicker[locale]}
        title={pageHeads.news.title[locale]}
        lead={pageHeads.news.lead[locale]}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
        image={"/v7/dream/prog-musical.jpg"}
        imageAlt={locale === "ko" ? "조명이 비추는 창작 뮤지컬 무대" : "An original musical on a lit stage"}
      />

      {/* ───────── 소식 아카이브 ───────── */}
      <section id="archive" className="py-24 sm:py-28">
        <div className="dr-container">
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-line pb-6">
            <h2 className="text-[24px] font-extrabold tracking-[-0.045em] text-ink">{tabs[0].label}</h2>
            <div role="group" aria-label={newsUi.filterLabel[locale]} className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const count = f === "all" ? all.length : all.filter((n) => n.category === f).length;
                const active = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setFilter(f);
                      setOpen(null);
                    }}
                    className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-bold transition-colors duration-300 ${
                      active
                        ? "border-wine bg-wine text-white"
                        : "border-line-strong text-ink hover:border-wine hover:text-wine"
                    }`}
                  >
                    {newsCategoryLabel[f][locale]}
                    <span className={`text-[12px] tabular-nums ${active ? "text-white/70" : "text-ink-mute"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div key={filter} className="dr-fade-in">
            {yearsDesc.length === 0 && <p className="py-16 text-center text-ink-mute">{newsUi.empty[locale]}</p>}
            {yearsDesc.map((y) => (
              <div key={y} className="grid gap-4 border-b border-line py-10 lg:grid-cols-12 lg:gap-10">
                <p className="dr-accent text-[48px] leading-none text-wine lg:col-span-2 lg:pt-4">{y}</p>
                <ul className="lg:col-span-10">
                  {byYear[y].map((n) => {
                    const isOpen = open === n.id;
                    return (
                      <li key={n.id} id={n.id} className="scroll-mt-32 border-b border-line last:border-b-0">
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`${n.id}-body`}
                            onClick={() => setOpen(isOpen ? null : n.id)}
                            className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-5 text-left sm:grid-cols-[88px_1fr_auto] sm:gap-6"
                          >
                            <span className="hidden text-[13px] font-bold text-wine sm:block">
                              {newsCategoryLabel[n.category][locale]}
                            </span>
                            <span>
                              <span className="block text-[17.5px] font-bold leading-[1.5] tracking-[-0.03em] text-ink transition-colors group-hover:text-wine">
                                {n.title[locale]}
                              </span>
                              <span className="mt-1 block text-[13px] font-medium text-ink-mute">
                                <span className="sm:hidden">{newsCategoryLabel[n.category][locale]} · </span>
                                <time dateTime={n.date}>{formatNewsDate(n.date, locale)}</time>
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-[18px] transition-all duration-500 ${
                                isOpen
                                  ? "rotate-45 border-wine bg-wine text-white"
                                  : "border-line-strong text-ink group-hover:border-wine group-hover:text-wine"
                              }`}
                            >
                              +
                            </span>
                          </button>
                        </h3>
                        <div
                          id={`${n.id}-body`}
                          className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                        >
                          <div className="overflow-hidden" inert={!isOpen}>
                            <p className="mb-6 max-w-[70ch] rounded-2xl bg-blush px-6 py-5 text-[15.5px] leading-[1.8] text-ink-soft sm:ml-[112px]">
                              {n.summary[locale]}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          {IS_DRAFT && <p className="mt-8 text-[13px] text-ink-mute">{newsUi.updateNote[locale]}</p>}
        </div>
      </section>

      {/* ───────── 사진 자료 (기존 사이트 커뮤니티 > 사진자료) ───────── */}
      <section id="photos" className="bg-paper py-24 sm:py-28">
        <div className="dr-container">
          <div className="pb-10 sm:pb-14">
            <p data-dr-reveal className="dr-kicker">
              {galleryHeads.kicker[locale]}
            </p>
            <h2 className="dr-h2 mt-4 text-ink">
              <Lines text={galleryHeads.title[locale]} />
            </h2>
            <p data-dr-reveal className="mt-5 max-w-[56ch] text-[16px] leading-[1.75] text-ink-soft">
              {galleryHeads.lead[locale]}
            </p>
          </div>
          <PhotoGallery locale={locale} items={gallery} />
        </div>
      </section>

      {/* ───────── 기부금 공개 ───────── */}
      <section id="transparency" className="rounded-t-[40px] bg-plum py-24 text-white sm:rounded-t-[64px] sm:py-32">
        <div className="dr-container">
          <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p data-dr-reveal className="dr-kicker text-rose!">
                {tabs[1].label}
              </p>
              <h2 className="dr-h2 mt-4">
                <Lines text={newsUi.transparencyTitle[locale]} />
              </h2>
            </div>
            <p data-dr-reveal className="max-w-[46ch] text-[16px] leading-[1.8] text-white/70 lg:col-span-5">
              {newsUi.transparencyLead[locale]}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {donationReportYears.map((y, i) => (
              <li key={y} data-dr-reveal>
                <div
                  className={`group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-[20px] border p-5 transition-colors duration-500 ${
                    i === 0
                      ? "border-wine bg-wine"
                      : "border-white/12 bg-white/[0.04] hover:border-wine hover:bg-wine/60"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2 text-[11.5px] font-bold tracking-[0.04em] text-rose">
                    {locale === "ko" ? "기부금 활용 명세" : "Donation report"}
                    {i === 0 && (
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-white">
                        {locale === "ko" ? "최신" : "Latest"}
                      </span>
                    )}
                  </span>
                  <span className="dr-accent text-[clamp(34px,3vw,44px)] leading-none">{y}</span>
                  <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-white/70">
                    <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                      <path
                        d="M3 8.5l3 3 7-7"
                        fill="none"
                        stroke="#e8a0b2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {newsUi.published[locale]}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </DreamShell>
  );
}
