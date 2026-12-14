"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { dreamHref, ui, type Locale } from "../i18n";
import { channels, hero, joinWays, marquee, sectionHeads, statement } from "../content/home";
import { dreamContact, history } from "../content/org";
import { signatures } from "../content/programs";
import { formatNewsDate, newsCategoryLabel, sortedNews } from "../content/news";
import DreamShell from "../components/DreamShell";
import DreamCircle from "../components/DreamCircle";
import PhotoGallery from "../components/PhotoGallery";
import { gallery, galleryHeads, pillars, type PillarId } from "../content/gallery";
import { Arrow, Lines, SectionHead } from "../components/ui";

/** 함께하기 3가지 방법 아이콘 — 후원(하트) · 참여(사람들) · 협력(맞잡은 고리) */
function JoinIcon({ id }: { id: string }) {
  const c = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
      {id === "give" && (
        <path d="M14 23s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 14 9.3a4.6 4.6 0 0 1 8.5 2.5C22.5 17.8 14 23 14 23Z" {...c} />
      )}
      {id === "join" && (
        <>
          <circle cx="10" cy="10" r="3.2" {...c} />
          <circle cx="19" cy="11" r="2.6" {...c} />
          <path
            d="M4.5 22c.6-3.6 2.8-5.6 5.5-5.6s4.9 2 5.5 5.6M15.8 17.2c.9-.6 2-.9 3.2-.9 2.3 0 4 1.6 4.5 4.5"
            {...c}
          />
        </>
      )}
      {id !== "give" && id !== "join" && (
        <>
          <circle cx="10.5" cy="14" r="5.5" {...c} />
          <circle cx="17.5" cy="14" r="5.5" {...c} />
        </>
      )}
    </svg>
  );
}

/** 세 가지 사업 아이콘 — 문화예술교육(팔레트) · 공연기획(무대 조명) · 사회공헌(손 위의 하트) */
function PillarIcon({ id }: { id: PillarId }) {
  const c = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {id === "education" && (
        <>
          <path
            d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.2-1.6-1.2-2.8 0-1 .8-1.6 1.8-1.6h2.1a4 4 0 0 0 4-4C20.5 6.6 16.7 3.5 12 3.5Z"
            {...c}
          />
          <circle cx="7.8" cy="11" r="1.1" fill="currentColor" />
          <circle cx="10.6" cy="7.4" r="1.1" fill="currentColor" />
          <circle cx="15" cy="7.6" r="1.1" fill="currentColor" />
        </>
      )}
      {id === "stage" && (
        <>
          <path d="M3.5 4.5h17M5 4.5c0 6 1.8 9.5 4 11M19 4.5c0 6-1.8 9.5-4 11" {...c} />
          <path d="M8 20.5h8M12 15.5v5" {...c} />
          <circle cx="12" cy="11" r="2" {...c} />
        </>
      )}
      {id === "sharing" && (
        <>
          <path
            d="M12 12.2s-3.6-2.2-3.6-4.7A1.9 1.9 0 0 1 12 6.4a1.9 1.9 0 0 1 3.6 1.1c0 2.5-3.6 4.7-3.6 4.7Z"
            {...c}
          />
          <path
            d="M3.5 15.5h3l3.2 1.3h3.8a1.4 1.4 0 0 1 0 2.8H9.8M13.5 18.2l4.6-2.2a1.5 1.5 0 0 1 1.8 2.3l-3.4 2.6H8.4l-4.9-.7"
            {...c}
          />
        </>
      )}
    </svg>
  );
}

/** 바로가기 아이콘 — 공지(메가폰) */
function QuickIcon({ id }: { id: "notice" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {id === "notice" && (
        <path
          d="M4 10v4h3l6 4V6L7 10H4Zm12.5-1.5a4 4 0 0 1 0 7M19 6a7.5 7.5 0 0 1 0 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/** 홈 사진 자료 5장 (첫 장이 크게) — 히어로 · 소개 문장에 쓴 사진은 빼고 고름 */
const homePhotoIds = [
  "rhythm-gangnam-2015",
  "sea-concert-2013",
  "wildflower-exhibition-2015",
  "upcycle-silkscreen",
  "portrait-class-2014",
];

const quick = {
  notice: { ko: "공지사항", en: "Notice" },
  photos: { ko: "사진 자료", en: "Photo archive" },
  photosLine: { ko: "교실 · 무대 · 봉사 현장의 기록", en: "Classrooms, stages and volunteer days" },
  give: { ko: "후원하기", en: "Give" },
  giveLine: { ko: "꿈을 키우는 일에 함께해 주세요", en: "Help a dream grow" },
} satisfies Record<string, Record<Locale, string>>;

export default function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const heroRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const journeyRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const latest = sortedNews().slice(0, 3);
  const homeGallery = homePhotoIds.map((id) => gallery.find((g) => g.id === id)!);
  const notice = sortedNews().find((n) => n.category === "notice") ?? latest[0];
  const years = [...history].reverse();

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      // 소개 문장: 스크롤에 따라 어절이 하나씩 밝아짐
      const words = statementRef.current?.querySelectorAll<HTMLElement>("[data-word]");
      if (words?.length) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: statementRef.current, start: "top 78%", end: "bottom 45%", scrub: 0.6 },
          },
        );
      }

      // 히어로 아치 사진: 아래에서 열리는 커튼
      gsap.fromTo(
        "[data-dr-arch-reveal]",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out", delay: 0.25 },
      );
      gsap.fromTo("[data-dr-arch-img]", { scale: 1.22 }, { scale: 1, duration: 2.2, ease: "expo.out", delay: 0.25 });

      // 걸어온 길: 데스크톱에서는 세로 스크롤을 가로 이동으로 바꿔 보여 줌
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const section = journeyRef.current;
        if (!track || !section) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [locale]);

  const statementWords = statement.text[locale].split(" ");

  return (
    <DreamShell locale={locale} page="home">
      {/* ───────── Hero: 기존 사이트처럼 첫 화면에서 세 가지 사업 · 공지 · 사진 · 후원이 한눈에 ───────── */}
      <section
        ref={heroRef}
        data-dr-hero
        className="relative overflow-hidden pb-14 pt-[calc(var(--header-h)+32px)] sm:pb-16 lg:pb-12 lg:pt-[calc(var(--header-h)+24px)]"
      >
        <div className="dr-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p data-dr-hero-fade className="dr-kicker">
                {hero.kicker[locale]}
              </p>
              <h1 className="mt-5 text-[clamp(38px,4.5vw,68px)] font-extrabold leading-[1.1] tracking-[-0.055em] text-ink">
                <Lines text={hero.title[locale]} accentSerif={locale === "en"} />
              </h1>
              <p
                data-dr-hero-fade
                className="mt-6 max-w-[46ch] text-[16.5px] leading-[1.8] text-ink-soft sm:text-[17px]"
              >
                {hero.lead[locale]}
              </p>
              <div data-dr-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
                <a href={dreamHref(locale, "programs")} className="dr-btn dr-btn-wine">
                  {hero.ctaPrimary[locale]} <Arrow />
                </a>
                <a href={dreamHref(locale, "home", "join")} className="dr-btn dr-btn-ghost">
                  {hero.ctaSecondary[locale]}
                </a>
              </div>
            </div>

            {/* 세 가지 사업 — 기존 사이트 첫 화면의 세 동그라미(문화예술교육 · 공연기획 · 사회공헌) */}
            <ul
              data-dr-hero-fade
              aria-label={locale === "ko" ? "주요 사업" : "What we do"}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 lg:h-[min(560px,calc(100dvh-var(--header-h)-200px))] lg:min-h-[440px] lg:grid-cols-[1.12fr_1fr] lg:grid-rows-2"
            >
              {pillars.map((p, i) => (
                <li key={p.id} className={i === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : undefined}>
                  <a
                    href={dreamHref(locale, p.href.page, p.href.hash)}
                    data-dr-arch-reveal={i === 0 ? "" : undefined}
                    className={`group relative block h-full overflow-hidden bg-blush-deep ${
                      i === 0
                        ? "aspect-[4/3] rounded-[28px] sm:aspect-[16/10] lg:aspect-auto lg:rounded-[999px_999px_28px_28px]"
                        : "aspect-[4/5] rounded-[24px] sm:aspect-[4/3] lg:aspect-auto"
                    }`}
                  >
                    <div data-dr-arch-img={i === 0 ? "" : undefined} className="absolute inset-0">
                      <Image
                        src={asset(p.image)}
                        alt={p.imageAlt[locale]}
                        fill
                        priority={i === 0}
                        sizes={i === 0 ? "(max-width: 1024px) 92vw, 32vw" : "(max-width: 1024px) 46vw, 28vw"}
                        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/25 to-transparent"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-6">
                      <span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-wine sm:h-11 sm:w-11">
                          <PillarIcon id={p.id} />
                        </span>
                        <span className="mt-3 block text-[18px] font-extrabold tracking-[-0.04em] sm:text-[22px]">
                          {p.label[locale]}
                        </span>
                        <span className="mt-1 hidden max-w-[30ch] text-[13.5px] leading-[1.55] text-white/80 sm:block">
                          {p.line[locale]}
                        </span>
                      </span>
                      <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-white group-hover:bg-white group-hover:text-wine sm:flex">
                        →
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 바로가기: 공지 · 사진 자료 · 후원 (기존 사이트 첫 화면 아래 세 칸) */}
          <ul data-dr-hero-fade className="mt-8 grid gap-3 md:grid-cols-3 lg:mt-10">
            <li>
              <a
                href={dreamHref(locale, "news", notice.id)}
                className="group flex h-full items-center gap-4 rounded-[20px] border border-line bg-paper px-5 py-4 transition-colors duration-300 hover:border-wine/40 hover:bg-blush"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-wine transition-colors group-hover:bg-paper">
                  <QuickIcon id="notice" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[12px] font-bold text-wine">
                    {quick.notice[locale]}
                    <time className="font-semibold text-ink-mute" dateTime={notice.date}>
                      {formatNewsDate(notice.date, locale)}
                    </time>
                  </span>
                  <span className="mt-0.5 block truncate text-[15px] font-bold tracking-[-0.03em] text-ink">
                    {notice.title[locale]}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={dreamHref(locale, "news", "photos")}
                className="group flex h-full items-center gap-4 rounded-[20px] border border-line bg-paper px-5 py-4 transition-colors duration-300 hover:border-wine/40 hover:bg-blush"
              >
                <span className="flex shrink-0 -space-x-3" aria-hidden="true">
                  {homeGallery.slice(0, 3).map((g) => (
                    <span key={g.id} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-paper">
                      <Image src={asset(g.image)} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-bold text-wine">{quick.photos[locale]}</span>
                  <span className="mt-0.5 block truncate text-[15px] font-bold tracking-[-0.03em] text-ink">
                    {quick.photosLine[locale]}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={dreamHref(locale, "home", "join")}
                className="group flex h-full items-center gap-4 rounded-[20px] bg-wine px-5 py-4 text-white transition-colors duration-300 hover:bg-wine-deep"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <JoinIcon id="give" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-bold text-rose">{quick.give[locale]}</span>
                  <span className="mt-0.5 block truncate text-[15px] font-bold tracking-[-0.03em]">
                    {quick.giveLine[locale]}
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ───────── 프로그램 이름 띠 ───────── */}
      <div
        className="dr-marquee-wrap overflow-hidden bg-wine py-5 text-white"
        aria-label={locale === "ko" ? "주요 프로그램" : "Programmes"}
      >
        <ul className="dr-marquee">
          {[...marquee[locale], ...marquee[locale]].map((m, i) => (
            <li
              key={`${m}-${i}`}
              aria-hidden={i >= marquee[locale].length}
              className="flex shrink-0 items-center gap-8 pr-8 text-[clamp(18px,1.8vw,26px)] font-extrabold tracking-[-0.04em]"
            >
              {m}
              <span className="h-2 w-2 rounded-full bg-rose" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>

      {/* ───────── 소개 문장 ───────── */}
      <section className="py-24 sm:py-32 lg:py-40">
        <div className="dr-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="dr-kicker">{statement.kicker[locale]}</p>
            <p
              ref={statementRef}
              className="mt-8 max-w-[30ch] text-[clamp(26px,3.6vw,54px)] font-extrabold leading-[1.32] tracking-[-0.048em] text-ink"
            >
              {statementWords.map((w, i) => (
                <span key={i} data-word className="inline">
                  {w}
                  {i < statementWords.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
            <a href={dreamHref(locale, "about", "greeting")} className="dr-link mt-10 text-[15px] text-wine">
              {statement.more[locale]} <Arrow />
            </a>
          </div>
          <div data-dr-reveal className="relative mx-auto w-full max-w-[340px] lg:col-span-4 lg:max-w-none">
            <div className="dr-arch relative aspect-[3/4] w-full overflow-hidden bg-blush">
              <Image
                src={asset("/v7/dream/archive/wildflower-painting-2015.jpg")}
                alt={
                  locale === "ko"
                    ? "탄천 야생화 그리기 모임 테이블 위의 꽃 그림과 물감"
                    : "Wildflower paintings and paints on the table of a local drawing group"
                }
                fill
                sizes="(max-width: 1024px) 80vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 꿈의 원 ───────── */}
      <section id="targets" className="rounded-t-[40px] bg-paper py-24 sm:rounded-t-[64px] sm:py-32">
        <div className="dr-container">
          <SectionHead
            kicker={sectionHeads.targets.kicker[locale]}
            title={sectionHeads.targets.title[locale]}
            lead={sectionHeads.targets.lead[locale]}
          />
          <DreamCircle locale={locale} hint={sectionHeads.targets.hint[locale]} />
        </div>
      </section>

      {/* ───────── 대표 프로그램: 겹쳐 쌓이는 카드 ───────── */}
      <section id="signature" className="relative bg-plum py-24 text-white sm:py-32">
        <div className="dr-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
              <p data-dr-reveal className="dr-kicker text-rose!">
                {sectionHeads.signature.kicker[locale]}
              </p>
              <h2 className="dr-h2 mt-4">
                <Lines text={sectionHeads.signature.title[locale]} />
              </h2>
              <p data-dr-reveal className="mt-6 max-w-[40ch] text-[16.5px] leading-[1.8] text-white/70">
                {sectionHeads.signature.lead[locale]}
              </p>
              <a data-dr-reveal href={dreamHref(locale, "programs", "signature")} className="dr-btn dr-btn-light mt-9">
                {sectionHeads.signature.more[locale]} <Arrow />
              </a>
            </div>
          </div>
          <ol className="space-y-6 lg:col-span-7">
            {signatures.map((s, i) => (
              <li key={s.id} className="lg:sticky" style={{ top: `calc(var(--header-h) + 48px + ${i * 22}px)` }}>
                <article className="group relative grid gap-7 overflow-hidden rounded-[32px] border border-white/10 bg-wine-deep p-6 shadow-[0_-24px_48px_-28px_rgba(0,0,0,0.6)] sm:grid-cols-[180px_1fr] sm:p-8 xl:grid-cols-[210px_1fr]">
                  <div className="dr-arch relative aspect-[4/5] w-full max-w-[220px] overflow-hidden bg-wine sm:max-w-none">
                    <Image
                      src={asset(s.image)}
                      alt={s.imageAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 220px, 210px"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="self-center">
                    <p className="relative text-[13px] font-bold text-rose">{s.kicker[locale]}</p>
                    <h3 className="relative mt-3 text-[clamp(24px,2.4vw,34px)] font-extrabold leading-[1.25] tracking-[-0.045em]">
                      {s.title[locale]}
                    </h3>
                    <p className="relative mt-4 max-w-[52ch] text-[16px] leading-[1.8] text-white/75">
                      {s.body[locale]}
                    </p>
                    {s.points && (
                      <ul className="relative mt-6 flex flex-wrap gap-2">
                        {s.points[locale].map((p) => (
                          <li
                            key={p}
                            className="rounded-full border border-white/18 px-3.5 py-1.5 text-[13.5px] font-semibold text-white/85"
                          >
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 걸어온 길: 가로 타임라인 ───────── */}
      <section
        ref={journeyRef}
        id="journey"
        className="overflow-hidden bg-cream py-24 sm:py-28 lg:flex lg:h-[100dvh] lg:flex-col lg:justify-center lg:py-0"
      >
        <div className="dr-container flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="dr-kicker">{sectionHeads.journey.kicker[locale]}</p>
            <h2 className="dr-h2 mt-4 text-ink">
              <Lines text={sectionHeads.journey.title[locale]} />
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-[13px] font-semibold text-ink-mute lg:hidden">
              {sectionHeads.journey.dragHint[locale]} →
            </span>
            <a href={dreamHref(locale, "about", "history")} className="dr-link text-[15px] text-wine">
              {sectionHeads.journey.more[locale]} <Arrow />
            </a>
          </div>
        </div>
        <div className="dr-hscroll mt-12 overflow-x-auto lg:mt-16 lg:overflow-visible">
          <ol ref={trackRef} className="flex w-max gap-5 pl-[var(--gutter)] pr-[var(--gutter)] lg:gap-6">
            {years.map((y, i) => (
              <li
                key={y.year}
                className={`relative flex w-[78vw] max-w-[380px] shrink-0 flex-col rounded-[28px] p-8 sm:w-[360px] ${
                  i === years.length - 1 ? "bg-wine text-white" : "bg-paper text-ink"
                }`}
              >
                <span
                  className={`dr-accent text-[64px] leading-none sm:text-[80px] ${i === years.length - 1 ? "text-rose" : "text-wine"}`}
                >
                  {y.year}
                  {i === years.length - 1 ? "~" : ""}
                </span>
                <ul className="mt-6 space-y-2.5">
                  {y.items[locale].slice(0, 3).map((it) => (
                    <li
                      key={it}
                      className={`flex gap-2.5 text-[14.5px] leading-[1.6] ${i === years.length - 1 ? "text-white/85" : "text-ink-soft"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full ${i === years.length - 1 ? "bg-rose" : "bg-wine"}`}
                      />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                {y.items[locale].length > 3 && (
                  <p
                    className={`mt-auto pt-6 text-[13px] font-semibold ${i === years.length - 1 ? "text-white/60" : "text-ink-mute"}`}
                  >
                    + {y.items[locale].length - 3} {locale === "ko" ? "건 더" : "more"}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 현장의 기록 (기존 사이트 사진자료) ───────── */}
      <section id="photos" className="py-24 sm:py-32">
        <div className="dr-container">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 sm:pb-14">
            <div>
              <p data-dr-reveal className="dr-kicker">
                {galleryHeads.kicker[locale]}
              </p>
              <h2 className="dr-h2 mt-4 text-ink">
                <Lines text={galleryHeads.title[locale]} />
              </h2>
              <p data-dr-reveal className="mt-5 max-w-[52ch] text-[16px] leading-[1.75] text-ink-soft">
                {galleryHeads.lead[locale]}
              </p>
            </div>
            <a href={dreamHref(locale, "news", "photos")} className="dr-btn dr-btn-ghost">
              {galleryHeads.more[locale]} <Arrow />
            </a>
          </div>
          <PhotoGallery locale={locale} items={homeGallery} variant="home" />
        </div>
      </section>

      {/* ───────── 최신 소식 ───────── */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="dr-container">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 sm:pb-14">
            <div>
              <p data-dr-reveal className="dr-kicker">
                {sectionHeads.news.kicker[locale]}
              </p>
              <h2 className="dr-h2 mt-4 text-ink">
                <Lines text={sectionHeads.news.title[locale]} />
              </h2>
            </div>
            <a href={dreamHref(locale, "news")} className="dr-btn dr-btn-ghost">
              {t.allNews} <Arrow />
            </a>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {latest.map((n) => (
              <li key={n.id} data-dr-reveal>
                <a
                  href={dreamHref(locale, "news", n.id)}
                  className="group flex h-full flex-col rounded-[28px] border border-line bg-cream p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-wine/40 hover:bg-blush sm:p-8"
                >
                  <div className="flex items-center justify-between text-[13px] font-semibold">
                    <span className="rounded-full bg-paper px-3 py-1 text-wine">
                      {newsCategoryLabel[n.category][locale]}
                    </span>
                    <time className="text-ink-mute" dateTime={n.date}>
                      {formatNewsDate(n.date, locale)}
                    </time>
                  </div>
                  <h3 className="mt-6 text-[19px] font-bold leading-[1.45] tracking-[-0.03em] text-ink">
                    {n.title[locale]}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.7] text-ink-soft">{n.summary[locale]}</p>
                  <span className="mt-auto inline-flex h-10 w-10 items-center justify-center self-end rounded-full border border-line-strong pt-px text-ink transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-wine group-hover:bg-wine group-hover:text-white">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 함께하기 ───────── */}
      <section id="join" className="relative overflow-hidden bg-blush py-24 sm:py-32">
        <div aria-hidden="true" className="dr-arch absolute -bottom-40 -left-24 h-[520px] w-[360px] bg-blush-deep" />
        <div className="dr-container relative">
          <SectionHead
            kicker={sectionHeads.join.kicker[locale]}
            title={sectionHeads.join.title[locale]}
            lead={sectionHeads.join.lead[locale]}
          />
          <ul className="grid gap-5 lg:grid-cols-3">
            {joinWays.map((w) => {
              const href =
                w.id === "give"
                  ? dreamHref(locale, "news", "transparency")
                  : w.id === "join"
                    ? dreamHref(locale, "programs")
                    : dreamContact.emailHref;
              return (
                <li key={w.id} data-dr-reveal>
                  <a
                    href={href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[32px] bg-paper p-8 transition-colors duration-500 hover:bg-wine sm:p-10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blush text-wine transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                      <JoinIcon id={w.id} />
                    </span>
                    <h3 className="mt-7 text-[24px] font-extrabold tracking-[-0.045em] text-ink transition-colors duration-500 group-hover:text-white">
                      {w.title[locale]}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.75] text-ink-soft transition-colors duration-500 group-hover:text-white/78">
                      {w.body[locale]}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[14.5px] font-bold text-wine transition-colors duration-500 group-hover:text-white">
                      {w.action[locale]} <Arrow />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div
            id="join-contact"
            data-dr-reveal
            className="mt-6 grid gap-6 rounded-[32px] border border-wine/15 bg-paper/70 p-8 backdrop-blur sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <p className="text-[13px] font-bold text-wine">{locale === "ko" ? "후원 · 참여 문의" : "Talk to us"}</p>
              <p className="mt-2 text-[clamp(22px,2.2vw,30px)] font-extrabold tracking-[-0.045em] text-ink">
                {dreamContact.masked ? (
                  dreamContact.phone
                ) : (
                  <a href={dreamContact.phoneHref} className="hover:text-wine">
                    {dreamContact.phone}
                  </a>
                )}
              </p>
              <p className="mt-1 text-[14.5px] text-ink-soft">
                {dreamContact.email}
                <span className="ml-3 text-ink-mute">
                  {locale === "ko" ? "팩스" : "Fax"} {dreamContact.fax}
                </span>
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[13px] font-bold text-ink-mute">{channels.title[locale]}</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {channels.items.map((c) => (
                  <li
                    key={c.id}
                    className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-paper px-4 py-2.5 text-[14px] font-bold text-ink"
                  >
                    {typeof c.label === "string" ? c.label : c.label[locale]}
                    <span className="rounded-full bg-cream px-2 py-0.5 text-[11.5px] font-semibold text-ink-mute">
                      {c.status[locale]}
                    </span>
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
