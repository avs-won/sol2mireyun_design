"use client";

import { useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "@/drafts/v7/lib/motion";
import { type Locale } from "../i18n";
import { newsUi, pageHeads } from "../content/home";
import { nav } from "../content/org";
import { formatNewsDate, newsCategoryLabel, sortedNews, type NewsCategory } from "../content/news";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import PhotoGallery from "../components/PhotoGallery";
import { gallery, galleryHeads } from "../content/gallery";
import { SectionHead } from "../components/ui";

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
        locale={locale}
        title={pageHeads.news.title[locale]}
        lead={pageHeads.news.lead[locale]}
        tabs={tabs}
        image="/v7/dream/archive/upcycle-silkscreen.jpg"
        imageAlt={locale === "ko" ? "실크스크린 워크숍 부스의 참여자들" : "Participants at a silkscreen workshop booth"}
      />

      {/* ───────── 공지·소식 ───────── */}
      <section id="archive" className="py-24 sm:py-28">
        <div className="dr-container">
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-line pb-6">
            <h2 className="dr-h2 text-ink">{tabs[0].label}</h2>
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
                <p className="text-[24px] font-extrabold tabular-nums text-wine lg:col-span-2 lg:pt-5">{y}</p>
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
                                <span className="mr-2 text-wine sm:hidden">{newsCategoryLabel[n.category][locale]}</span>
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
        </div>
      </section>

      {/* ───────── 활동사진 (기존 사이트 커뮤니티 > 사진자료) ───────── */}
      <section id="photos" className="bg-paper py-24 sm:py-28">
        <div className="dr-container">
          <SectionHead title={galleryHeads.title[locale]} lead={galleryHeads.lead[locale]} />
          <PhotoGallery locale={locale} items={gallery} />
        </div>
      </section>
    </DreamShell>
  );
}
