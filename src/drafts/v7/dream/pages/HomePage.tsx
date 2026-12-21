"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";
import { dreamHref, ui, type Locale } from "../i18n";
import { type JoinWay, hero, joinWays, sectionHeads, statement } from "../content/home";
import { dreamContact, history, locationCopy } from "../content/org";
import { contactCopy } from "../content/support";
import { signatures, stagePhoto } from "../content/programs";
import { formatNewsDate, newsCategoryLabel, sortedNews } from "../content/news";
import DreamShell from "../components/DreamShell";
import DreamCircle from "../components/DreamCircle";
import PhotoGallery from "../components/PhotoGallery";
import { gallery, galleryHeads, pillars, type PillarId } from "../content/gallery";
import { Arrow, Lines, SectionHead } from "../components/ui";

/** 후원·참여 세 갈래 아이콘 — 후원(하트) · 참여(사람들) · 협력(맞잡은 고리) */
function JoinIcon({ id }: { id: JoinWay["id"] }) {
  const c = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
      {id === "donate" && (
        <path d="M14 23s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 14 9.3a4.6 4.6 0 0 1 8.5 2.5C22.5 17.8 14 23 14 23Z" {...c} />
      )}
      {id === "participate" && (
        <>
          <circle cx="10" cy="10" r="3.2" {...c} />
          <circle cx="19" cy="11" r="2.6" {...c} />
          <path
            d="M4.5 22c.6-3.6 2.8-5.6 5.5-5.6s4.9 2 5.5 5.6M15.8 17.2c.9-.6 2-.9 3.2-.9 2.3 0 4 1.6 4.5 4.5"
            {...c}
          />
        </>
      )}
      {id === "partner" && (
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

/** 홈 활동사진 5장 (첫 장이 크게) — 히어로 · 소개 문장에 쓴 사진은 빼고 고름 */
const homePhotoIds = [
  "rhythm-gangnam-2015",
  "sea-concert-2013",
  "wildflower-exhibition-2015",
  "upcycle-silkscreen",
  "portrait-class-2014",
];

export default function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const heroRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const journeyRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const latest = sortedNews().slice(0, 5);
  const homeGallery = homePhotoIds.map((id) => gallery.find((g) => g.id === id)!);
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

      // 연혁: 데스크톱에서는 세로 스크롤을 가로 이동으로 바꿔 보여 줌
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
      {/* ───────── Hero: 기존 사이트처럼 첫 화면에서 세 가지 사업이 한눈에 ───────── */}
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
                <a href={dreamHref(locale, "support")} className="dr-btn dr-btn-ghost">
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
        </div>
      </section>

      {/* ───────── 소개 문장 ───────── */}
      <section className="py-24 sm:py-32 lg:py-40">
        <div className="dr-container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p
              ref={statementRef}
              className="max-w-[30ch] text-[clamp(25px,3.1vw,46px)] font-extrabold leading-[1.32] tracking-[-0.048em] text-ink"
            >
              {statementWords.map((w, i) => (
                <span key={i} data-word className="inline">
                  {w}
                  {i < statementWords.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
            <a href={dreamHref(locale, "about")} className="dr-btn dr-btn-ghost mt-10">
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

      {/* ───────── 대상별 사업: 꿈의 원 ───────── */}
      <section id="targets" className="rounded-t-[40px] bg-paper py-24 sm:rounded-t-[64px] sm:py-32">
        <div className="dr-container">
          <SectionHead
            title={sectionHeads.targets.title[locale]}
            lead={sectionHeads.targets.lead[locale]}
          />
          <DreamCircle locale={locale} label={sectionHeads.targets.title[locale]} />
        </div>
      </section>

      {/* ───────── 공연·연극 사업 ───────── */}
      <section id="signature" className="bg-plum py-24 text-white sm:py-28">
        <div className="dr-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
              <h2 className="dr-h2">
                <Lines text={sectionHeads.signature.title[locale]} />
              </h2>
              <p data-dr-reveal className="mt-5 max-w-[42ch] text-[17px] leading-[1.75] text-white/72">
                {sectionHeads.signature.lead[locale]}
              </p>
              <figure data-dr-reveal className="mt-10">
                <div className="relative aspect-[3/2] w-full max-w-[520px] overflow-hidden rounded-[28px] bg-wine">
                  <Image
                    src={asset(stagePhoto.image)}
                    alt={stagePhoto.alt[locale]}
                    fill
                    sizes="(max-width: 1024px) 92vw, 36vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[14px] text-white/60">{stagePhoto.caption[locale]}</figcaption>
              </figure>
              <a data-dr-reveal href={dreamHref(locale, "programs", "signature")} className="dr-btn dr-btn-light mt-8">
                {sectionHeads.signature.more[locale]} <Arrow />
              </a>
            </div>
          </div>
          <ul className="border-t border-white/16 lg:col-span-7">
            {signatures.map((s) => (
              <li
                key={s.id}
                data-dr-reveal
                className="grid gap-2 border-b border-white/16 py-7 sm:grid-cols-[140px_1fr] sm:gap-8"
              >
                <p className="text-[14.5px] font-bold text-rose sm:pt-1.5">{s.kind[locale]}</p>
                <div>
                  <h3 className="text-[22px] font-extrabold tracking-[-0.04em] sm:text-[25px]">{s.title[locale]}</h3>
                  <p className="mt-2.5 max-w-[50ch] text-[16px] leading-[1.75] text-white/75">{s.body[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 공지·소식 ───────── */}
      <section className="bg-paper py-24 sm:py-28">
        <div className="dr-container">
          <SectionHead
            title={sectionHeads.news.title[locale]}
            aside={
              <a href={dreamHref(locale, "news", "archive")} className="dr-btn dr-btn-ghost">
                {t.allNews} <Arrow />
              </a>
            }
          />
          <ul data-dr-reveal className="border-t-2 border-wine">
            {latest.map((n) => (
              <li key={n.id} className="border-b border-line">
                <a
                  href={dreamHref(locale, "news", n.id)}
                  className="group grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[80px_1fr_120px] sm:items-center sm:py-6"
                >
                  <span className="text-[14.5px] font-bold text-wine">{newsCategoryLabel[n.category][locale]}</span>
                  <span className="text-[17.5px] font-bold leading-[1.5] tracking-[-0.03em] text-ink transition-colors group-hover:text-wine">
                    {n.title[locale]}
                  </span>
                  <time className="text-[14.5px] tabular-nums text-ink-mute sm:text-right" dateTime={n.date}>
                    {formatNewsDate(n.date, locale)}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 활동사진 (기존 사이트 사진자료) ───────── */}
      <section id="photos" className="bg-paper pb-24 sm:pb-32">
        <div className="dr-container">
          <SectionHead
            title={galleryHeads.title[locale]}
            aside={
              <a href={dreamHref(locale, "news", "photos")} className="dr-btn dr-btn-ghost">
                {galleryHeads.more[locale]} <Arrow />
              </a>
            }
          />
          <PhotoGallery locale={locale} items={homeGallery} variant="home" />
        </div>
      </section>

      {/* ───────── 연혁: 가로 타임라인 ───────── */}
      <section
        ref={journeyRef}
        id="journey"
        className="overflow-hidden bg-cream py-24 sm:py-28 lg:flex lg:h-[100dvh] lg:flex-col lg:justify-center lg:py-0"
      >
        <div className="dr-container flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="dr-h2 text-ink">
              <Lines text={sectionHeads.journey.title[locale]} />
            </h2>
          </div>
          <a href={dreamHref(locale, "about", "history")} className="dr-btn dr-btn-ghost">
            {sectionHeads.journey.more[locale]} <Arrow />
          </a>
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
                    {locale === "ko" ? `외 ${y.items[locale].length - 3}건` : `and ${y.items[locale].length - 3} more`}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 후원·참여 ───────── */}
      <section id="join" className="relative overflow-hidden bg-blush py-24 sm:py-28">
        <div aria-hidden="true" className="dr-arch absolute -bottom-40 -left-24 h-[520px] w-[360px] bg-blush-deep" />
        <div className="dr-container relative">
          <SectionHead title={sectionHeads.join.title[locale]} lead={sectionHeads.join.lead[locale]} />
          <ul className="grid gap-5 lg:grid-cols-3">
            {joinWays.map((w) => (
              <li key={w.id} data-dr-reveal>
                <a
                  href={dreamHref(locale, "support", w.id)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[32px] bg-paper p-8 transition-colors duration-500 hover:bg-wine sm:p-10"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blush text-wine transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                    <JoinIcon id={w.id} />
                  </span>
                  <h3 className="mt-7 text-[24px] font-extrabold tracking-[-0.045em] text-ink transition-colors duration-500 group-hover:text-white">
                    {w.title[locale]}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.75] text-ink-soft transition-colors duration-500 group-hover:text-white/78">
                    {w.body[locale]}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-bold text-wine transition-colors duration-500 group-hover:text-white">
                    {t.readMore} <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            data-dr-reveal
            className="mt-6 flex flex-wrap items-center justify-between gap-x-12 gap-y-4 rounded-[28px] bg-paper/70 px-8 py-7 sm:px-10"
          >
            <p className="text-[17px] font-extrabold tracking-[-0.035em] text-ink">{contactCopy.title[locale]}</p>
            <dl className="flex flex-wrap gap-x-9 gap-y-2 text-[16px]">
              <div className="flex gap-3">
                <dt className="font-bold text-wine">{locationCopy.labels.phone[locale]}</dt>
                <dd className="font-semibold text-ink">
                  {dreamContact.masked ? (
                    dreamContact.phone
                  ) : (
                    <a href={dreamContact.phoneHref} className="hover:text-wine">
                      {dreamContact.phone}
                    </a>
                  )}
                </dd>
              </div>
              <div className="flex min-w-0 gap-3">
                <dt className="shrink-0 font-bold text-wine">{contactCopy.email[locale]}</dt>
                <dd className="min-w-0 break-all font-semibold text-ink">
                  {dreamContact.masked ? (
                    dreamContact.email
                  ) : (
                    <a href={dreamContact.emailHref} className="hover:text-wine">
                      {dreamContact.email}
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </DreamShell>
  );
}
