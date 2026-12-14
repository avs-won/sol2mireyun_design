"use client";

import { useEffect, useMemo, useState } from "react";
import { IS_DRAFT } from "@/lib/env";
import { ScrollTrigger } from "@/drafts/v7/lib/motion";
import { ui, type Locale } from "../i18n";
import { newsUi, pageHeads, transparencyCard } from "../content/home";
import { dreamContact, nav } from "../content/org";
import {
  donationReportYears,
  formatNewsDate,
  newsCategoryLabel,
  sortedNews,
  type NewsCategory,
} from "../content/news";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import { SectionHead } from "../components/ui";

type Filter = NewsCategory | "all";
const filters: Filter[] = ["all", "notice", "press", "activity"];

export default function NewsPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "news")!.sub!;
  const all = useMemo(() => sortedNews(), []);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const applyHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || !all.some((n) => n.id === id)) return;
      setFilter("all");
      setOpen(id);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "center" }), 260);
    };
    const timer = window.setTimeout(applyHash, 0);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", applyHash);
    };
  }, [all]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 520);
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
      />

      {/* ───────── 1. 공지 · 보도 · 활동 아카이브 ───────── */}
      <section id="archive" className="bg-surface py-20 sm:py-24">
        <div className="dr-container">
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-line pb-6">
            <h2 className="dr-serif text-[26px] font-medium text-ink">{tabs[0].label}</h2>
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
                    className={`inline-flex h-9 items-center gap-2 rounded-[2px] border px-3.5 text-[13.5px] font-semibold transition-colors ${
                      active
                        ? "border-burgundy bg-burgundy text-white"
                        : "border-line-strong bg-surface text-ink-soft hover:border-burgundy hover:text-burgundy"
                    }`}
                  >
                    <span>{newsCategoryLabel[f][locale]}</span>
                    <span className={`text-[12px] tabular-nums ${active ? "text-white/75" : "text-ink-mute"}`}>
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
              <div key={y} className="grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:gap-10">
                <p className="text-[28px] font-bold leading-none tabular-nums tracking-[-0.03em] text-burgundy lg:col-span-2 lg:pt-4">
                  {y}
                </p>
                <ul className="lg:col-span-10">
                  {byYear[y].map((n) => {
                    const isOpen = open === n.id;
                    return (
                      <li key={n.id} id={n.id} className="scroll-mt-36 border-b border-line last:border-b-0">
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`${n.id}-body`}
                            onClick={() => setOpen(isOpen ? null : n.id)}
                            className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-4 text-left sm:grid-cols-[76px_1fr_auto] sm:gap-6 sm:py-5"
                          >
                            <span
                              className={`hidden text-[13px] font-semibold sm:block ${
                                n.category === "notice" ? "text-burgundy" : "text-sprout"
                              }`}
                            >
                              {newsCategoryLabel[n.category][locale]}
                            </span>
                            <span>
                              <span className="block text-[16.5px] font-semibold leading-[1.5] text-ink transition-colors group-hover:text-burgundy">
                                {n.title[locale]}
                              </span>
                              <span className="mt-1 block text-[13px] tabular-nums text-ink-mute">
                                <span className="sm:hidden">{newsCategoryLabel[n.category][locale]} · </span>
                                <time dateTime={n.date}>{formatNewsDate(n.date, locale)}</time>
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-[2px] border text-[16px] transition-colors ${
                                isOpen
                                  ? "border-burgundy bg-burgundy text-white"
                                  : "border-line-strong text-ink-soft group-hover:border-burgundy group-hover:text-burgundy"
                              }`}
                            >
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                        </h3>

                        <div
                          id={`${n.id}-body`}
                          className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                          }`}
                        >
                          <div className="overflow-hidden" inert={!isOpen}>
                            <p className="mb-5 max-w-[68ch] border-l-2 border-burgundy bg-paper px-5 py-4 text-[15px] leading-[1.8] text-ink-soft sm:ml-[100px]">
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

      {/* ───────── 2. 기부금 투명 공개 (비석형 아치 타일 → 공신력 있는 공시 아카이브 테이블) ───────── */}
      <section id="transparency" className="border-t border-line bg-linen py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={newsUi.transparencyKicker[locale]}
            title={newsUi.transparencyTitle[locale]}
            lead={newsUi.transparencyLead[locale]}
          />

          {/* 후원 계좌 안내 바 */}
          <div
            data-dr-reveal
            className="mb-8 grid gap-4 border border-line border-l-2 border-l-burgundy bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-semibold text-sprout">{transparencyCard.accountLabel[locale]}</p>
              <p className="mt-1 text-[22px] font-bold tabular-nums tracking-[-0.02em] text-burgundy sm:text-[26px]">
                {dreamContact.account}
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[15px] font-semibold text-ink">
                {dreamContact.bank[locale]} · {dreamContact.holder[locale]}
              </p>
              <p className="mt-1 text-[14px] text-ink-soft">{transparencyCard.note[locale]}</p>
            </div>
          </div>

          {/* 2025 ~ 2014 12개 연도 공시 매트릭스 */}
          <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
            {donationReportYears.map((y, i) => (
              <li key={y} data-dr-reveal className="bg-surface">
                <div className={`flex h-full flex-col justify-between p-6 ${i === 0 ? "bg-burgundy-tint/55" : ""}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[26px] font-bold tabular-nums tracking-[-0.03em] text-ink">{y}</span>
                    {i === 0 && (
                      <span className="bg-burgundy px-2 py-0.5 text-[11px] font-semibold text-white">
                        {newsUi.latestTag[locale]}
                      </span>
                    )}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-3.5 text-[12.5px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-sprout">
                      <span aria-hidden="true">✓</span>
                      {newsUi.published[locale]}
                    </span>
                    <span className="text-ink-mute">{newsUi.pdfPlanned[locale]}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </DreamShell>
  );
}
