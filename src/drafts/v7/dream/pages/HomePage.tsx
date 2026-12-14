"use client";

import { useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { dreamHref, ui, type Locale } from "../i18n";
import {
  channels,
  hero,
  heroChapters,
  joinWays,
  manifesto,
  sectionHeads,
  transparencyCard,
} from "../content/home";
import { dreamContact, history } from "../content/org";
import { community, signatures } from "../content/programs";
import { formatNewsDate, newsCategoryLabel, sortedNews } from "../content/news";
import DreamShell from "../components/DreamShell";
import TargetShowcase from "../components/TargetShowcase";
import { Arrow, Lines, SectionHead } from "../components/ui";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeSig, setActiveSig] = useState(0);
  const [activeYear, setActiveYear] = useState(0);
  const [newsTab, setNewsTab] = useState<"notice" | "activity">("notice");

  const allNews = sortedNews();
  const noticeItems = allNews.filter((n) => n.category === "notice").slice(0, 4);
  const activityItems = allNews.filter((n) => n.category !== "notice").slice(0, 4);
  const visibleNews = newsTab === "notice" ? noticeItems : activityItems;

  const currentHero = heroChapters[heroIdx] ?? heroChapters[0];
  const currentSig = signatures[activeSig] ?? signatures[0];
  const currentHistory = history[activeYear] ?? history[0];

  return (
    <DreamShell locale={locale} page="home" transparentHeader>
      {/* ───────── 1. Hero: 풀블리드 극장 무대 + 4대 현장 인터랙티브 챕터 ───────── */}
      <section
        data-dr-hero
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-stage text-white"
      >
        {/* 배경 실사 레이어 (챕터 선택 시 부드럽게 크로스페이드) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {heroChapters.map((ch, i) => {
            const on = i === heroIdx;
            return (
              <div
                key={ch.id}
                className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                  on ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              >
                <Image
                  src={asset(ch.image)}
                  alt={ch.imageAlt[locale]}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            );
          })}
          {/* 좌측·하단 에디토리얼 가독성 스크림 */}
          <div className="absolute inset-0 bg-gradient-to-r from-stage/86 via-stage/52 to-stage/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-stage/92 via-stage/20 to-stage/38" />
        </div>

        {/* 상단 여백 + 메인 타이틀 */}
        <div className="dr-container relative z-10 flex flex-1 flex-col justify-end pb-10 pt-[calc(var(--header-h)+64px)] sm:pb-12">
          <div className="max-w-[720px]">
            <p data-dr-hero-fade className="dr-eyebrow text-rose">
              {hero.kicker[locale]}
            </p>
            <h1 className="dr-hero-title mt-5 text-white">
              <Lines text={hero.title[locale]} />
            </h1>
            <p
              data-dr-hero-fade
              className="mt-6 max-w-[50ch] text-[16px] leading-[1.82] text-white/82 sm:text-[17.5px]"
            >
              {hero.lead[locale]}
            </p>
            <div data-dr-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
              <a href={dreamHref(locale, "programs")} className="dr-btn dr-btn-primary">
                {hero.ctaPrimary[locale]} <Arrow />
              </a>
              <a href={dreamHref(locale, "home", "join")} className="dr-btn dr-btn-on-dark">
                {hero.ctaSecondary[locale]}
              </a>
            </div>
          </div>

          {/* 현재 선택된 현장 짧은 캡션 */}
          <div
            data-dr-hero-fade
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/16 pt-5 text-[13.5px] text-white/75"
          >
            <p key={currentHero.id} className="dr-fade-in max-w-[60ch]">
              <span className="mr-2.5 font-semibold text-rose">{currentHero.tag[locale]}</span>
              <span>{currentHero.caption[locale]}</span>
            </p>
            <a
              href={dreamHref(locale, "home", currentHero.hrefAnchor)}
              className="dr-text-link shrink-0 text-[13.5px] text-white/85 hover:text-white"
            >
              {locale === "ko" ? "관련 섹션으로 이동" : "Jump to section"} <Arrow dir="down" />
            </a>
          </div>
        </div>

        {/* 하단 4대 현장 인터랙티브 챕터 바 */}
        <div className="relative z-10 border-t border-white/14 bg-stage/68 backdrop-blur-md">
          <div className="dr-container">
            <div
              role="tablist"
              aria-label={hero.stageIndexLabel[locale]}
              className="grid grid-cols-2 divide-x divide-white/12 lg:grid-cols-4"
            >
              {heroChapters.map((ch, i) => {
                const active = i === heroIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHeroIdx(i)}
                    className={`relative flex flex-col items-start gap-0.5 px-4 py-4 text-left transition-colors sm:px-5 sm:py-5 ${
                      active ? "bg-white/8 text-white" : "text-white/58 hover:bg-white/4 hover:text-white/88"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] transition-colors ${
                        active ? "bg-rose" : "bg-transparent"
                      }`}
                    />
                    <span className="text-[11.5px] font-medium text-white/55">{ch.tag[locale]}</span>
                    <span className="text-[15px] font-semibold tracking-[-0.02em] sm:text-[16px]">
                      {ch.label[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 2. 설립 철학 & 새싹 에디토리얼 스토리 ───────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="dr-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p data-dr-reveal className="dr-eyebrow text-burgundy">
              {manifesto.kicker[locale]}
            </p>
            <h2 className="dr-section-title mt-4 text-ink">
              <Lines text={manifesto.title[locale]} />
            </h2>
            <p data-dr-reveal className="mt-6 text-[16px] leading-[1.88] text-ink-soft">
              {manifesto.body[locale]}
            </p>

            <dl data-dr-reveal className="mt-8 divide-y divide-line border-y border-line">
              {manifesto.facts[locale].map((f) => (
                <div key={f.label} className="grid gap-1 py-3.5 sm:grid-cols-[100px_1fr] sm:gap-5">
                  <dt className="text-[13px] font-semibold text-sprout">{f.label}</dt>
                  <dd className="text-[14.5px] font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div data-dr-reveal className="mt-8">
              <a href={dreamHref(locale, "about", "greeting")} className="dr-text-link text-burgundy">
                {manifesto.more[locale]} <Arrow />
              </a>
            </div>
          </div>

          <figure data-dr-curtain className="lg:col-span-6">
            <div className="dr-photo-frame aspect-[4/3] w-full">
              <Image
                src={asset("/v7/dream/prog-garden.jpg")}
                alt={
                  locale === "ko"
                    ? "어른과 청소년의 손이 함께 작은 새싹을 흙에 심고 있는 모습"
                    : "Hands of a mentor and youth planting a green sprout together"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-[13px] text-ink-mute">
              <span>{manifesto.photoCaption[locale]}</span>
              <span className="shrink-0 font-medium text-sprout">Since 2011</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────── 3. 누구와 함께하나요: 4대 대상 포토 인터랙티브 쇼케이스 ───────── */}
      <section id="targets" className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={sectionHeads.targets.kicker[locale]}
            title={sectionHeads.targets.title[locale]}
            lead={sectionHeads.targets.lead[locale]}
          />
          <TargetShowcase locale={locale} moreLabel={sectionHeads.targets.more[locale]} />
        </div>
      </section>

      {/* ───────── 4. 대표 프로그램: '플레이빌(Playbill)' 인터랙티브 무대 아카이브 ───────── */}
      <section id="signature" className="bg-stage py-20 text-white sm:py-28">
        <div className="dr-container">
          <SectionHead
            tone="dark"
            kicker={sectionHeads.signature.kicker[locale]}
            title={sectionHeads.signature.title[locale]}
            lead={sectionHeads.signature.lead[locale]}
            aside={
              <a href={dreamHref(locale, "programs", "signature")} className="dr-text-link text-rose hover:text-white">
                {sectionHeads.signature.more[locale]} <Arrow />
              </a>
            }
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* 데스크톱 좌측: 호버·선택에 따라 실시간 전환되는 무대 포토 프리뷰 */}
            <div className="hidden lg:sticky lg:top-[calc(var(--header-h)+36px)] lg:col-span-5 lg:block">
              <div className="dr-photo-frame aspect-[4/3] w-full bg-stage-soft">
                {signatures.map((s, i) => {
                  const on = i === activeSig;
                  return (
                    <div
                      key={s.id}
                      aria-hidden={!on}
                      className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                        on ? "scale-100 opacity-100" : "pointer-events-none scale-[1.04] opacity-0"
                      }`}
                    >
                      <Image
                        src={asset(s.image)}
                        alt={s.imageAlt[locale]}
                        fill
                        sizes="42vw"
                        className="object-cover"
                      />
                    </div>
                  );
                })}
              </div>
              <div key={currentSig.id} className="dr-fade-in mt-4 border-l-2 border-burgundy pl-4">
                <p className="text-[12.5px] font-semibold text-rose">{currentSig.kicker[locale]}</p>
                <p className="mt-1 text-[15px] font-medium text-white/86">{currentSig.subtitle[locale]}</p>
              </div>
            </div>

            {/* 우측: 4대 대표 프로그램 인터랙티브 플레이빌 리스트 */}
            <ol className="divide-y divide-white/14 border-y border-white/14 lg:col-span-7">
              {signatures.map((s, i) => {
                const isOpen = i === activeSig;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onMouseEnter={() => setActiveSig(i)}
                      onClick={() => setActiveSig(i)}
                      className={`group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors sm:py-7 ${
                        isOpen ? "text-white" : "text-white/62 hover:text-white"
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[12.5px] font-semibold transition-colors ${
                            isOpen ? "text-rose" : "text-white/45 group-hover:text-rose"
                          }`}
                        >
                          {s.kicker[locale]}
                        </span>
                        <h3 className="dr-serif mt-1.5 text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.3] tracking-[-0.025em]">
                          {s.title[locale]}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border text-[15px] transition-colors ${
                          isOpen
                            ? "border-rose bg-burgundy text-white"
                            : "border-white/22 text-white/60 group-hover:border-white/50 group-hover:text-white"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden" inert={!isOpen}>
                        <div className="pb-7">
                          {/* 모바일 전용 인라인 사진 */}
                          <div className="dr-photo-frame mb-5 aspect-[16/10] w-full bg-stage-soft lg:hidden">
                            <Image
                              src={asset(s.image)}
                              alt={s.imageAlt[locale]}
                              fill
                              sizes="100vw"
                              className="object-cover"
                            />
                          </div>
                          <p className="max-w-[56ch] text-[15.5px] leading-[1.82] text-white/78">{s.body[locale]}</p>
                          {s.points && (
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {s.points[locale].map((pt) => (
                                <li
                                  key={pt}
                                  className="border border-white/18 bg-white/5 px-3 py-1.5 text-[13px] font-medium text-white/85"
                                >
                                  {pt}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────── 5. 걸어온 길: 연도별 인터랙티브 연대기 (강제 핀 가로스크롤 제거) ───────── */}
      <section id="journey" className="bg-paper py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={sectionHeads.journey.kicker[locale]}
            title={sectionHeads.journey.title[locale]}
            aside={
              <div className="flex flex-wrap gap-6">
                <a href={dreamHref(locale, "about", "history")} className="dr-text-link text-burgundy">
                  {sectionHeads.journey.more[locale]} <Arrow />
                </a>
                <a href={dreamHref(locale, "programs", "community")} className="dr-text-link text-ink-soft hover:text-ink">
                  {sectionHeads.journey.communityMore[locale]} <Arrow />
                </a>
              </div>
            }
          />

          <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-12">
            {/* 좌측 연도 선택 리스트 */}
            <div
              role="tablist"
              aria-label={locale === "ko" ? "연도별 연혁 선택" : "Select year"}
              className="dr-hscroll flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:divide-y lg:divide-line lg:overflow-visible lg:border-b lg:border-line lg:pb-0"
            >
              {history.map((h, i) => {
                const active = i === activeYear;
                return (
                  <button
                    key={h.year}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveYear(i)}
                    className={`shrink-0 border px-4 py-3 text-left transition-colors lg:flex lg:items-baseline lg:justify-between lg:gap-4 lg:border-0 lg:border-l-2 lg:px-4 lg:py-4 ${
                      active
                        ? "border-burgundy bg-surface text-ink lg:border-l-burgundy lg:bg-surface"
                        : "border-line bg-paper text-ink-mute hover:text-ink lg:border-l-transparent lg:bg-transparent lg:hover:bg-linen/60"
                    }`}
                  >
                    <span
                      className={`text-[18px] font-bold tabular-nums tracking-[-0.02em] lg:text-[20px] ${
                        active ? "text-burgundy" : "text-ink-soft"
                      }`}
                    >
                      {h.year}
                    </span>
                    <span className="hidden line-clamp-1 text-[13.5px] font-medium text-ink-soft lg:block">
                      {h.headline[locale]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 우측 선택 연도 전체 기록 (잘림 없음) */}
            <div key={currentHistory.year} className="dr-fade-in lg:col-span-8">
              <div className="border border-line bg-surface p-7 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-5">
                  <p className="text-[28px] font-bold tabular-nums tracking-[-0.03em] text-burgundy sm:text-[34px]">
                    {currentHistory.year}
                  </p>
                  <p className="text-[15.5px] font-semibold text-ink">{currentHistory.headline[locale]}</p>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {currentHistory.items[locale].map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-[1.72] text-ink-soft">
                      <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-burgundy" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 지역 문화예술교육 현장 태그 바로가기 */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[13px]">
                <span className="mr-1 font-semibold text-sprout">
                  {locale === "ko" ? "주요 현장 활동" : "Community projects"}
                </span>
                {community.map((c) => (
                  <a
                    key={c.title.ko}
                    href={dreamHref(locale, "programs", "community")}
                    className="border border-line bg-surface px-3 py-1 font-medium text-ink-soft transition-colors hover:border-burgundy hover:text-burgundy"
                  >
                    {c.title[locale]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 6. 활동 · 소식 & 투명한 기부금 공시 (분리 구성으로 날짜 공백 착시 해소) ───────── */}
      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={sectionHeads.news.kicker[locale]}
            title={sectionHeads.news.title[locale]}
            aside={
              <a href={dreamHref(locale, "news")} className="dr-text-link text-burgundy">
                {t.allNews} <Arrow />
              </a>
            }
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* 좌측 7열: 탭 분리형 뉴스룸 */}
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label={locale === "ko" ? "소식 구분" : "News category"}
                className="flex border-b border-line"
              >
                {(
                  [
                    { id: "notice", label: sectionHeads.news.tabNotice[locale] },
                    { id: "activity", label: sectionHeads.news.tabActivity[locale] },
                  ] as const
                ).map((tab) => {
                  const on = newsTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setNewsTab(tab.id)}
                      className={`relative pb-3.5 pr-6 text-[14.5px] font-semibold transition-colors ${
                        on ? "text-burgundy" : "text-ink-mute hover:text-ink"
                      }`}
                    >
                      {tab.label}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 right-6 h-[2px] bg-burgundy transition-transform duration-300 ${
                          on ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <ul key={newsTab} className="dr-fade-in divide-y divide-line">
                {visibleNews.map((n) => (
                  <li key={n.id}>
                    <a
                      href={dreamHref(locale, "news", n.id)}
                      className="group grid gap-2 py-5 sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-5"
                    >
                      <span
                        className={`text-[12.5px] font-semibold ${
                          n.category === "notice" ? "text-burgundy" : "text-sprout"
                        }`}
                      >
                        {newsCategoryLabel[n.category][locale]}
                      </span>
                      <div>
                        <h3 className="text-[16px] font-semibold leading-[1.5] text-ink transition-colors group-hover:text-burgundy">
                          {n.title[locale]}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-[14px] text-ink-soft">{n.summary[locale]}</p>
                      </div>
                      <time
                        dateTime={n.date}
                        className="text-[13px] font-medium tabular-nums text-ink-mute sm:text-right"
                      >
                        {formatNewsDate(n.date, locale)}
                      </time>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* 우측 5열: 지정기부금단체 투명 공시 & 후원 계좌 안내 */}
            <aside data-dr-reveal className="lg:col-span-5">
              <div className="border border-line border-t-2 border-t-burgundy bg-paper p-7 sm:p-9">
                <p className="text-[12.5px] font-semibold text-sprout">{transparencyCard.kicker[locale]}</p>
                <h3 className="dr-serif mt-3 whitespace-pre-line text-[22px] font-medium leading-[1.4] text-ink sm:text-[25px]">
                  {transparencyCard.title[locale]}
                </h3>

                <div className="mt-6 border-y border-line py-5">
                  <p className="text-[12.5px] font-semibold text-ink-mute">{transparencyCard.accountLabel[locale]}</p>
                  <p className="mt-1.5 text-[21px] font-bold tabular-nums tracking-[-0.02em] text-burgundy sm:text-[23px]">
                    {dreamContact.account}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-ink-soft">
                    {dreamContact.bank[locale]} · {dreamContact.holder[locale]}
                  </p>
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.68] text-ink-soft">{transparencyCard.note[locale]}</p>

                <div className="mt-6">
                  <a href={dreamHref(locale, "news", "transparency")} className="dr-btn dr-btn-outline w-full">
                    {transparencyCard.cta[locale]} <Arrow />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ───────── 7. 함께하기: 3열 1px 그리드 + 문의 · 공식 채널 ───────── */}
      <section id="join" className="border-t border-line bg-linen py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={sectionHeads.join.kicker[locale]}
            title={sectionHeads.join.title[locale]}
            lead={sectionHeads.join.lead[locale]}
          />

          <ul className="grid gap-px border border-line bg-line lg:grid-cols-3">
            {joinWays.map((w) => {
              const href =
                w.id === "give"
                  ? dreamHref(locale, "news", "transparency")
                  : w.id === "join"
                    ? dreamHref(locale, "programs")
                    : dreamContact.masked
                      ? "#join-contact"
                      : dreamContact.emailHref;
              return (
                <li key={w.id} data-dr-reveal className="bg-surface">
                  <a
                    href={href}
                    className="group relative flex h-full flex-col p-8 transition-colors duration-300 hover:bg-paper sm:p-9"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-burgundy transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <span className="text-[12.5px] font-semibold text-sprout">{w.tag[locale]}</span>
                    <h3 className="dr-serif mt-3 text-[24px] font-medium text-ink">{w.title[locale]}</h3>
                    <p className="mt-3 text-[15px] leading-[1.78] text-ink-soft">{w.body[locale]}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[14px] font-semibold text-burgundy">
                      {w.action[locale]} <Arrow />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* 후원 · 참여 문의 및 SNS 채널 바 */}
          <div
            id="join-contact"
            data-dr-reveal
            className="mt-6 grid gap-6 border border-line bg-surface p-7 sm:p-9 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold text-burgundy">
                {locale === "ko" ? "후원 · 프로그램 문의" : "Direct Inquiries"}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <p className="text-[24px] font-bold tabular-nums tracking-[-0.025em] text-ink sm:text-[28px]">
                  {dreamContact.masked ? (
                    dreamContact.phone
                  ) : (
                    <a href={dreamContact.phoneHref} className="hover:text-burgundy">
                      {dreamContact.phone}
                    </a>
                  )}
                </p>
                <p className="text-[14.5px] text-ink-soft">
                  {dreamContact.masked ? (
                    dreamContact.email
                  ) : (
                    <a href={dreamContact.emailHref} className="hover:text-burgundy">
                      {dreamContact.email}
                    </a>
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
              <p className="text-[12.5px] font-semibold text-ink-mute">{channels.title[locale]}</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {channels.items.map((c) => (
                  <li
                    key={c.id}
                    className="inline-flex items-center gap-2 border border-line bg-paper px-3.5 py-2 text-[13.5px] font-semibold text-ink"
                  >
                    <span>{typeof c.label === "string" ? c.label : c.label[locale]}</span>
                    <span className="text-[12px] font-medium text-ink-mute">{c.status[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </DreamShell>
  );
}
