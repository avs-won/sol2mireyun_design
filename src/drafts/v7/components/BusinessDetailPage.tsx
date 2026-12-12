"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset, IS_DRAFT } from "@/lib/env";
import { businesses, getBusiness, type BusinessItem, type Locale } from "@/drafts/v7/content/businesses";
import { businessDetails, detailUi, type DetailBlock, type DetailSlug } from "@/drafts/v7/content/details";
import { gsap, ScrollTrigger, prefersReduced } from "@/drafts/v7/lib/motion";

type Props = {
  slug: DetailSlug;
  locale: Locale;
};

const photoFocus: Record<DetailSlug, string> = {
  ip: "object-[50%_46%]",
  biz: "object-[46%_45%]",
};

/** 섹션 머리 — 작은 영문 키커 + 마침표 헤딩 + 리드 (그룹 메인 Values와 같은 문법) */
function BlockHeader({ block, accent }: { block: DetailBlock; accent: string }) {
  return (
    <div data-v7-reveal className="grid gap-4 pb-9 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div className="lg:col-span-6">
        <p className="text-[12px] font-bold tracking-[0.14em]" style={{ color: accent }}>
          {block.kicker}
        </p>
        <h2 className="v7-heading mt-2.5 text-ink">
          {block.title}
          <span aria-hidden="true" style={{ color: accent }}>
            .
          </span>
        </h2>
      </div>
      {block.lead && (
        <p className="max-w-[62ch] text-[16px] leading-[1.75] text-ink-soft lg:col-span-6">{block.lead}</p>
      )}
    </div>
  );
}

function Note({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p data-v7-reveal className="mt-5 text-[14px] leading-[1.7] text-ink-mute">
      {text}
    </p>
  );
}

function PointList({ points, accent }: { points: string[]; accent: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {points.map((p) => (
        <li key={p} className="flex gap-2.5 text-[15px] leading-[1.6] text-ink-soft">
          <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0" style={{ backgroundColor: accent }} />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function Block({ block, biz }: { block: DetailBlock; biz: BusinessItem }) {
  const accent = biz.theme.accent;

  if (block.type === "cards") {
    const cols = block.columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";
    return (
      <>
        <BlockHeader block={block} accent={accent} />
        <div className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${cols}`}>
          {block.items.map((item) => (
            <div key={item.title} data-v7-reveal className="group relative bg-paper p-7 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: accent }}
              />
              <h3 className="text-[18px] font-bold leading-[1.4] tracking-[-0.026em] text-ink">{item.title}</h3>
              {item.body && <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{item.body}</p>}
              {item.points && <PointList points={item.points} accent={accent} />}
            </div>
          ))}
        </div>
        {block.chips && (
          <div data-v7-reveal className="mt-6 border border-line bg-paper p-6 sm:p-7">
            <p className="text-[13px] font-bold text-ink">{block.chips.label}</p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {block.chips.items.map((c) => (
                <li key={c} className="border border-line px-3 py-1.5 text-[13.5px] font-medium text-ink-soft">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}
        <Note text={block.note} />
      </>
    );
  }

  if (block.type === "steps") {
    const cols = block.items.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
    return (
      <>
        <BlockHeader block={block} accent={accent} />
        <ol className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${cols}`}>
          {block.items.map((item, idx) => (
            <li key={item.step} data-v7-reveal className="relative flex flex-col bg-paper p-7">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold tabular-nums tracking-[0.06em]" style={{ color: accent }}>
                  {item.step}
                </span>
                {idx < block.items.length - 1 && (
                  <span aria-hidden="true" className="hidden text-[15px] text-line-strong lg:inline">
                    →
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-[18px] font-bold leading-[1.4] tracking-[-0.026em] text-ink">{item.title}</h3>
              {item.body && <p className="mt-2.5 text-[14.5px] leading-[1.7] text-ink-soft">{item.body}</p>}
              {item.points && <PointList points={item.points} accent={accent} />}
            </li>
          ))}
        </ol>
        <Note text={block.note} />
      </>
    );
  }

  if (block.type === "grades") {
    return (
      <>
        <BlockHeader block={block} accent={accent} />
        <div className="border-y border-line">
          {block.items.map((item) => (
            <div
              key={item.grade}
              data-v7-reveal
              className="grid gap-5 border-b border-line py-7 last:border-b-0 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex items-center gap-4 lg:col-span-4">
                <span
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border text-[22px] font-bold"
                  style={{ borderColor: accent, color: accent }}
                  aria-hidden="true"
                >
                  {item.grade}
                </span>
                <div>
                  <h3 className="text-[19px] font-bold tracking-[-0.028em] text-ink">
                    <span className="sr-only">{item.grade} — </span>
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] font-medium text-ink-mute">{item.tag}</p>
                </div>
              </div>
              <dl className="grid gap-3 lg:col-span-8">
                {item.points.map((p) => (
                  <div key={p.label} className="grid gap-1 sm:grid-cols-[112px_1fr] sm:gap-5">
                    <dt className="text-[13.5px] font-bold text-ink">{p.label}</dt>
                    <dd className="text-[15px] leading-[1.7] text-ink-soft">{p.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <Note text={block.note} />
      </>
    );
  }

  // spotlight
  return (
    <>
      <BlockHeader block={block} accent={accent} />
      <div className="grid gap-px border border-line bg-line lg:grid-cols-12">
        <div data-v7-reveal className="bg-obsidian p-8 text-white sm:p-10 lg:col-span-4">
          <p className="text-[12.5px] font-bold tracking-[0.06em]" style={{ color: biz.theme.bright }}>
            {block.requirementsLabel}
          </p>
          <ol className="mt-5 space-y-4">
            {block.requirements.map((r, i) => (
              <li key={r} className="flex gap-3.5 text-[15.5px] leading-[1.65] text-white/88">
                <span className="mt-[1px] text-[13px] font-bold tabular-nums text-white/45">{i + 1}</span>
                <span>{r}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-8">
          {block.benefits.map((b) => (
            <div key={b.title} data-v7-reveal className="bg-paper p-7 sm:p-8">
              <h3 className="text-[18px] font-bold tracking-[-0.026em] text-ink">{b.title}</h3>
              <PointList points={b.points} accent={accent} />
            </div>
          ))}
        </div>
      </div>
      <Note text={block.note} />
    </>
  );
}

/**
 * 산하 법인 상세 페이지 (v7 — /v7/ip · /v7/biz)
 * 클라이언트 회사 소개서·IP금융 자료를 법인별로 분류해 탑재.
 * 화이트·스톤 교차 + 1px 헤어라인 그리드 + 법인 시그니처 딥톤 포인트 (그룹 메인 V7 문법 유지)
 */
export default function BusinessDetailPage({ slug, locale }: Props) {
  const biz = getBusiness(slug);
  const detail = businessDetails[slug][locale];
  const ui = detailUi[locale];
  const others = businesses.filter((b) => b.slug !== slug);
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const groupHref = asset(basePrefix);
  const contactHref = asset(`${basePrefix}#contact`);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v7-hero-fade]",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 0.1 },
      );
      ScrollTrigger.batch("[data-v7-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: "power3.out" }),
      });
    }, rootRef);
    return () => ctx.revert();
  }, [locale, slug]);

  return (
    <div ref={rootRef} className="flex min-h-[100dvh] flex-col bg-paper text-ink">
      <a href="#main" className="v7-skip-link">
        {locale === "ko" ? "본문으로 건너뛰기" : "Skip to main content"}
      </a>

      {/* 상단 고정 헤더: 그룹 홈 · 페이지 목차 · KR/EN */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="h-[3px] w-full" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />
        <div className="v7-container flex h-[68px] items-center justify-between gap-6">
          <a href={groupHref} className="v7-link-line shrink-0 text-[14px] font-semibold text-ink">
            <span aria-hidden="true">←</span>
            <span>{ui.backGroup}</span>
          </a>

          <nav aria-label={ui.onThisPage} className="hidden items-center gap-6 lg:flex">
            {detail.blocks.map((b) => (
              <a key={b.id} href={`#${b.id}`} className="v7-link-line text-[13.5px] font-medium text-ink-soft hover:text-ink">
                {b.nav}
              </a>
            ))}
          </nav>

          <div className="inline-flex shrink-0 items-center gap-1.5 text-[13px]">
            <a
              href={asset(`/v7/${slug}`)}
              lang="ko"
              className={locale === "ko" ? "font-bold text-ink" : "font-medium text-ink-mute hover:text-ink"}
            >
              KR
            </a>
            <span aria-hidden="true" className="text-line-strong">
              /
            </span>
            <a
              href={asset(`/v7/en/${slug}`)}
              lang="en"
              className={locale === "en" ? "font-bold text-ink" : "font-medium text-ink-mute hover:text-ink"}
            >
              EN
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero — 법인 소개 + 실사 */}
        <section id="top" className="v7-container grid gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-24">
          <div className="lg:col-span-7">
            <p data-v7-hero-fade className="text-[13px] font-bold" style={{ color: biz.theme.accent }}>
              {biz.entityType[locale]} · {biz.roleTag[locale]}
            </p>
            <h1 data-v7-hero-fade className="mt-4 text-[clamp(30px,3.6vw,52px)] font-bold leading-[1.16] tracking-[-0.04em] text-ink">
              {biz.name[locale]}
            </h1>
            <p
              data-v7-hero-fade
              className="mt-5 text-[clamp(19px,1.7vw,25px)] font-semibold leading-[1.45] tracking-[-0.03em] text-ink"
            >
              {detail.headline}
            </p>
            <p data-v7-hero-fade className="mt-5 max-w-[60ch] text-[16.5px] leading-[1.78] text-ink-soft">
              {detail.lead}
            </p>

            <ul data-v7-hero-fade className="mt-7 grid gap-px border border-line bg-line sm:grid-cols-3">
              {detail.highlights.map((h) => (
                <li key={h} className="bg-paper px-4 py-3.5 text-[14px] font-semibold leading-[1.5] text-ink">
                  {h}
                </li>
              ))}
            </ul>

            <div data-v7-hero-fade className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={contactHref}
                className="group inline-flex h-12 items-center gap-3 px-7 text-[14px] font-bold text-paper transition-opacity hover:opacity-90"
                style={{ backgroundColor: biz.theme.accent }}
              >
                <span className="v7-roll">
                  <span className="v7-roll-track">
                    <span className="v7-roll-copy">{ui.consult}</span>
                    <span aria-hidden="true" className="v7-roll-clone">
                      {ui.consult}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </a>
              <a href={`#${detail.blocks[0].id}`} className="v7-link-line text-[14px] font-bold text-ink">
                <span>{ui.explore}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div data-v7-hero-fade className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone lg:aspect-[4/5]">
              <Image
                src={asset(biz.theme.image)}
                alt={biz.theme.imageAlt[locale]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className={`object-cover ${photoFocus[slug]}`}
              />
            </div>
          </div>
        </section>

        {/* 본문 블록 — 스톤/화이트 교차 */}
        {detail.blocks.map((block, i) => (
          <section
            key={block.id}
            id={block.id}
            className={`py-16 sm:py-22 ${i % 2 === 0 ? "bg-stone" : "bg-paper"}`}
          >
            <div className="v7-container">
              <Block block={block} biz={biz} />
            </div>
          </section>
        ))}

        {/* 상담 CTA */}
        <section className="bg-obsidian py-16 text-white sm:py-20">
          <div className="v7-container grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="v7-heading">
                {detail.cta.title}
                <span aria-hidden="true" style={{ color: biz.theme.bright }}>
                  .
                </span>
              </h2>
              <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.75] text-white/72">{detail.cta.body}</p>
            </div>
            <div className="flex flex-wrap items-center gap-6 lg:col-span-4 lg:justify-end">
              <a
                href={contactHref}
                className="group inline-flex h-12 items-center gap-3 bg-white px-7 text-[14px] font-bold text-ink transition-colors hover:bg-stone-deep"
              >
                <span className="v7-roll">
                  <span className="v7-roll-track">
                    <span className="v7-roll-copy">{detail.cta.button}</span>
                    <span aria-hidden="true" className="v7-roll-clone">
                      {detail.cta.button}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 다른 법인 + 하단 */}
      <footer className={`border-t border-line bg-paper pt-10 ${IS_DRAFT ? "pb-28" : "pb-12"}`}>
        <div className="v7-container">
          <p className="text-[12.5px] font-semibold text-ink-mute">{ui.otherTitle}</p>
          <div className="mt-3 grid gap-px border-y border-line bg-line sm:grid-cols-3">
            {others.map((o) => (
              <a
                key={o.slug}
                href={asset(`${basePrefix}/${o.slug}`)}
                className="group flex items-center justify-between gap-4 bg-paper py-4 pr-2 text-[15px] font-semibold text-ink sm:px-5 sm:first:pl-0"
                style={{ ["--accent-color" as string]: o.theme.accent }}
              >
                <span>{o.name[locale]}</span>
                <span className="v7-circle-arrow h-8 w-8 text-[13px]" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
            <a
              href={groupHref}
              className="group flex items-center justify-between gap-4 bg-paper py-4 pr-2 text-[15px] font-semibold text-ink sm:px-5"
            >
              <span>{ui.groupHome}</span>
              <span className="v7-circle-arrow h-8 w-8 text-[13px]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          <p className="mt-6 text-[12.5px] text-ink-mute">© SOL2 MIREYUN GROUP</p>
        </div>
      </footer>
    </div>
  );
}
