"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { contact, site } from "@/content/site";
import { affiliates, getAffiliate, type AffiliateSlug, type Locale } from "@/drafts/v5/content/affiliates";
import { insights, ipIndustryDomains } from "@/drafts/v5/content/insights";

type Props = {
  slug: AffiliateSlug;
  locale: Locale;
};

/** 각 법인 페이지 히어로 사진의 구도와 대비를 살리는 맞춤 튜닝 */
const heroImageTuning: Record<
  AffiliateSlug,
  {
    objectPos: string;
    sideOverlay: string;
    bottomOverlay: string;
  }
> = {
  ip: {
    objectPos: "object-center",
    sideOverlay: "linear-gradient(90deg, rgba(7,12,11,0.88) 0%, rgba(11,23,19,0.52) 52%, rgba(7,12,11,0.18) 100%)",
    bottomOverlay: "linear-gradient(180deg, rgba(7,12,11,0.35) 0%, transparent 45%, #0b1713 100%)",
  },
  biz: {
    objectPos: "object-[50%_38%]",
    sideOverlay: "linear-gradient(90deg, rgba(8,14,26,0.9) 0%, rgba(14,41,75,0.56) 54%, rgba(8,14,26,0.28) 100%)",
    bottomOverlay: "linear-gradient(180deg, rgba(8,14,26,0.45) 0%, transparent 45%, #0a1220 100%)",
  },
  dream: {
    // 해변 5인 실루엣이 우측 중하단에 선명하고 웅장하게 드러나도록 좌측 중심 비네팅 + 낮은 하단 페이드
    objectPos: "object-[50%_72%]",
    sideOverlay: "linear-gradient(90deg, rgba(20,9,15,0.84) 0%, rgba(23,11,17,0.42) 48%, rgba(23,11,17,0.08) 100%)",
    bottomOverlay: "linear-gradient(180deg, rgba(20,9,15,0.32) 0%, transparent 55%, #170b11 100%)",
  },
};

/**
 * 3개 산하 법인 독립 홈페이지:
 * - 법인별 시그니처 딥 컬러(딥그린·딥네이비·딥버건디)와 풀블리드 실사 히어로
 * - 좌측 Sticky 타이틀 + 우측 아키텍처 서비스 그리드 + 타 법인 실사 프리뷰 이동 카드
 */
export default function AffiliatePage({ slug, locale }: Props) {
  const aff = getAffiliate(slug);
  const others = affiliates.filter((a) => a.slug !== slug);
  const relatedInsights = insights.filter((item) => item.scope === slug || item.scope === "group");
  const [activeDomain, setActiveDomain] = useState(0);
  const tuning = heroImageTuning[slug];
  const groupHref = asset(locale === "en" ? "/v5/en" : "/v5");
  const koHref = asset(`/v5/${slug}`);
  const enHref = asset(`/v5/en/${slug}`);
  const basePrefix = locale === "en" ? "/v5/en" : "/v5";

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const labels =
    locale === "ko"
      ? {
          groupHome: "미래연 그룹 홈",
          navOverview: "소개",
          navServices: "핵심 업무",
          navIndustries: "기술 분야",
          navStrengths: "강점",
          navInsights: "인사이트",
          navChannels: "채널 · 문의",
          servicesKicker: "핵심 업무",
          servicesTitle: "전문 영역",
          industriesKicker: "기술 · 산업별 전문성",
          industriesTitle: "6대 핵심 기술 분야",
          industriesLead: "전직 특허청 심사관과 이공계 전문 역량을 바탕으로, 산업별 심사 기준과 기술 구조에 맞춘 정밀 권리화를 수행합니다.",
          highlightsTitle: "차별화된 강점",
          insightsKicker: "인사이트 · 소식",
          insightsTitle: "관련 인사이트 및 소식",
          insightsLead: "실무에 도움이 되는 전략 가이드와 소식을 지속적으로 업데이트합니다.",
          channelsTitle: "공식 채널 및 상담",
          channelsLead: "전화와 이메일로 문의하실 수 있습니다. 사업별 소셜 채널은 연결을 준비하고 있습니다.",
          groupConsultBtn: "그룹 온라인 상담으로 이동",
          otherTitle: "미래연 그룹의 다른 사업",
          openNewTab: "새 탭 열기 ↗",
        }
      : {
          groupHome: "Mireyun Group",
          navOverview: "Overview",
          navServices: "Services",
          navIndustries: "Industries",
          navStrengths: "Strengths",
          navInsights: "Insights",
          navChannels: "Channels",
          servicesKicker: "Services",
          servicesTitle: "Core Practice Areas",
          industriesKicker: "Technical Domains",
          industriesTitle: "Six Core Industry Practices",
          industriesLead: "Combining former KIPO examiner insight with engineering depth to protect complex technologies across key sectors.",
          highlightsTitle: "Distinctive Strengths",
          insightsKicker: "Insights & News",
          insightsTitle: "Related Insights & Updates",
          insightsLead: "Practical strategy guides and updates added continuously.",
          channelsTitle: "Dedicated Channels & Inquiry",
          channelsLead: "Please contact us by phone or email. Dedicated social channels are being prepared.",
          groupConsultBtn: "Go to Online Consultation",
          otherTitle: "Other Mireyun Group Companies",
          openNewTab: "Open Site ↗",
        };

  return (
    <div className="min-h-[100svh] bg-bg text-fg">
      {/* 법인 전용 다크 글래스 헤더 */}
      <header className="sticky top-0 z-[110] h-[var(--header-h)] border-b border-line bg-[#07090f]/86 backdrop-blur-xl">
        <div className="v5-wrap flex h-full items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-full"
              style={{ backgroundColor: aff.theme.glow, boxShadow: `0 0 14px ${aff.theme.glow}` }}
            />
            <p className="truncate text-[16px] font-bold tracking-[-0.02em] text-fg">{aff.name[locale]}</p>
          </div>

          <nav aria-label={locale === "ko" ? "법인 메뉴" : "Navigation"} className="hidden items-center gap-7 lg:flex">
            <a href="#aff-overview" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navOverview}</a>
            <a href="#aff-services" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navServices}</a>
            {slug === "ip" && (
              <a href="#aff-industries" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navIndustries}</a>
            )}
            <a href="#aff-highlights" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navStrengths}</a>
            <a href="#aff-insights" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navInsights}</a>
            <a href="#aff-channels" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navChannels}</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-1.5 py-1 text-[12px] font-medium">
              <a
                href={koHref}
                aria-current={locale === "ko" ? "page" : undefined}
                className={`rounded-full px-2.5 py-0.5 ${locale === "ko" ? "bg-fg font-semibold text-bg" : "text-fg-mute"}`}
              >
                KR
              </a>
              <a
                href={enHref}
                aria-current={locale === "en" ? "page" : undefined}
                className={`rounded-full px-2.5 py-0.5 ${locale === "en" ? "bg-fg font-semibold text-bg" : "text-fg-mute"}`}
              >
                EN
              </a>
            </div>
            <a
              href={groupHref}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 px-4 text-[13px] font-semibold text-fg transition-colors hover:bg-fg hover:text-bg"
            >
              <span aria-hidden="true">←</span>
              <span className="hidden sm:inline">{labels.groupHome}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* 풀블리드 시네마틱 딥 컬러 히어로 */}
        <section
          id="aff-overview"
          className="relative flex min-h-[82svh] items-end overflow-hidden py-20 sm:py-28"
          style={{ backgroundColor: aff.theme.surface }}
        >
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={asset(aff.theme.image)}
              alt=""
              fill
              priority
              sizes="100vw"
              className={`object-cover ${tuning.objectPos}`}
            />
            <div aria-hidden="true" className="absolute inset-0" style={{ background: tuning.sideOverlay }} />
            <div aria-hidden="true" className="absolute inset-0" style={{ background: tuning.bottomOverlay }} />
          </div>

          <div className="v5-wrap relative z-10">
            <div className="max-w-[720px]">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 backdrop-blur-md"
                style={{
                  borderColor: aff.theme.border,
                  backgroundColor: `${aff.theme.deep}99`,
                }}
              >
                <span className="size-2 rounded-full" style={{ backgroundColor: aff.theme.glow }} aria-hidden="true" />
                <span className="text-[13px] font-semibold" style={{ color: aff.theme.text }}>
                  {aff.stepNo} · {aff.role[locale]}
                </span>
              </div>

              <h1 className="v5-hero-title mt-5 text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
                {aff.name[locale]}
              </h1>
              <p className="mt-5 max-w-[600px] text-[clamp(18px,2vw,24px)] font-semibold leading-[1.52] text-white/95">
                {aff.tagline[locale]}
              </p>
              <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.82] text-white/80">
                {aff.mission[locale]}
              </p>

              {/* 핵심 역량 칩 */}
              <div className="mt-8 flex flex-wrap gap-2">
                {aff.keyPoints[locale].map((kp) => (
                  <span
                    key={kp}
                    className="rounded-full border border-white/18 bg-black/35 px-4 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md"
                  >
                    {kp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 핵심 업무 영역 (좌측 Sticky + 우측 아키텍처 카드) */}
        <section
          id="aff-services"
          className="v5-grain border-t border-line py-24 sm:py-32"
          style={{ backgroundColor: aff.theme.surface }}
        >
          <div className="v5-wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <p className="text-[13.5px] font-semibold" style={{ color: aff.theme.text }}>
                {labels.servicesKicker}
              </p>
              <h2 className="v5-section-title mt-3 text-white">{labels.servicesTitle}</h2>
              <p className="mt-4 text-[15px] leading-[1.78] text-fg-soft">{aff.summary[locale]}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:col-span-8">
              {aff.services[locale].map((svc, idx) => (
                <article
                  key={svc.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-bg/75 p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8"
                  style={{ borderColor: aff.theme.border }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: `linear-gradient(90deg, ${aff.theme.glow}, transparent)` }}
                  />
                  <div>
                    <span
                      className="text-[12px] font-bold tracking-[0.14em]"
                      style={{ color: aff.theme.text }}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="mt-4 text-[21px] font-bold tracking-[-0.025em] text-white">{svc.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.78] text-fg-soft">{svc.desc}</p>
                  </div>
                  <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {svc.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[12px] font-medium"
                        style={{ color: aff.theme.text }}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 특허법률사무소 전용: 리앤목특허법인 스타일 기술·산업별 전문 분야 매트릭스 */}
        {slug === "ip" && (
          <section id="aff-industries" className="border-t border-line bg-bg py-24 sm:py-32">
            <div className="v5-wrap">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="text-[13.5px] font-semibold" style={{ color: aff.theme.text }}>
                    {labels.industriesKicker}
                  </p>
                  <h2 className="v5-section-title mt-3 text-white">{labels.industriesTitle}</h2>
                </div>
                <p className="text-[15.5px] leading-[1.78] text-fg-soft lg:col-span-5">
                  {labels.industriesLead}
                </p>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {ipIndustryDomains.map((domain, idx) => {
                  const isFocused = activeDomain === idx;
                  return (
                    <button
                      key={domain.code}
                      type="button"
                      onMouseEnter={() => setActiveDomain(idx)}
                      onClick={() => setActiveDomain(idx)}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-surface p-7 text-left transition-all duration-300 hover:-translate-y-1"
                      style={{
                        borderColor: isFocused ? aff.theme.glow : "rgba(244,245,247,0.1)",
                        backgroundColor: isFocused ? `${aff.theme.deep}40` : undefined,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300"
                        style={{
                          background: `linear-gradient(90deg, ${aff.theme.glow}, transparent)`,
                          opacity: isFocused ? 1 : 0.25,
                        }}
                      />
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[12.5px] font-bold tracking-[0.14em]"
                            style={{ color: aff.theme.text }}
                          >
                            {domain.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                            style={{
                              backgroundColor: isFocused ? aff.theme.glow : "rgba(255,255,255,0.16)",
                            }}
                          />
                        </div>
                        <h3 className="mt-4 text-[20px] font-bold tracking-[-0.025em] text-white">
                          {domain.name[locale]}
                        </h3>
                        <p className="mt-3 text-[14.5px] leading-[1.75] text-fg-soft">
                          {domain.desc[locale]}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                        {domain.keywords[locale].map((kw) => (
                          <span
                            key={kw}
                            className="rounded-full border border-white/12 bg-black/25 px-2.5 py-1 text-[11.5px] font-medium text-white/80"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 차별화된 강점 */}
        <section
          id="aff-highlights"
          className={`border-t border-line py-24 sm:py-32 ${slug === "ip" ? "bg-surface" : "bg-bg"}`}
        >
          <div className="v5-wrap">
            <h2 className="v5-section-title text-white">{labels.highlightsTitle}</h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {aff.highlights[locale].map((h, idx) => (
                <div
                  key={h.title}
                  className="rounded-3xl border border-line bg-bg/75 p-8 transition-colors duration-300 hover:border-white/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="block h-[2px] w-10" style={{ backgroundColor: aff.theme.glow }} aria-hidden="true" />
                    <span className="text-[13px] font-bold text-white/30">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-bold tracking-[-0.02em] text-white">{h.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.78] text-fg-soft">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 법인별 최신 인사이트 · 소식 (지속 업데이트 구조) */}
        <section
          id="aff-insights"
          className={`border-t border-line py-24 sm:py-28 ${slug === "ip" ? "bg-bg" : "bg-surface"}`}
        >
          <div className="v5-wrap">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-[13.5px] font-semibold" style={{ color: aff.theme.text }}>
                  {labels.insightsKicker}
                </p>
                <h2 className="v5-section-title mt-3 text-white">{labels.insightsTitle}</h2>
              </div>
              <p className="text-[15.5px] leading-[1.78] text-fg-soft lg:col-span-5">
                {labels.insightsLead}
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {relatedInsights.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border bg-bg/70 p-7 sm:p-8"
                  style={{ borderColor: aff.theme.border }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold" style={{ color: aff.theme.text }}>
                        {item.category[locale]}
                      </span>
                      <span className="rounded-full border border-white/12 px-3 py-0.5 text-[11.5px] text-fg-mute">
                        {item.tag[locale]}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[20px] font-bold leading-[1.45] tracking-[-0.022em] text-white">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.75] text-fg-soft">
                      {item.summary[locale]}
                    </p>
                  </div>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5 text-[13.5px] leading-[1.65] text-fg-mute">
                    {item.takeaways[locale].slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: aff.theme.glow }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 전용 SNS · 상담 연결 */}
        <section id="aff-channels" className="border-t border-line bg-surface py-24 sm:py-28">
          <div className="v5-wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="v5-section-title text-white">{labels.channelsTitle}</h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-fg-soft">{labels.channelsLead}</p>

              <div className="mt-7 space-y-1.5 text-[14.5px] text-fg-soft">
                <p>{contact.phone}</p>
                <p>{contact.email}</p>
              </div>

              <a
                href={`${groupHref}#connect`}
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:opacity-95"
                style={{ backgroundColor: aff.theme.deep, border: `1px solid ${aff.theme.glow}` }}
              >
                {labels.groupConsultBtn} →
              </a>
            </div>

            <div className="divide-y divide-line border-y border-line lg:col-span-7">
              {aff.snsChannels.map((ch) => (
                <div key={ch.name} className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[17px] font-bold text-white">{ch.name}</p>
                    <p className="mt-1 text-[14px] text-fg-mute">{ch.desc[locale]}</p>
                  </div>
                  <span className="text-[13.5px] font-semibold" style={{ color: aff.theme.text }}>
                    {ch.status[locale]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 다른 계열사 실사 썸네일 횡단 이동 */}
        <section className="border-t border-line bg-bg py-20">
          <div className="v5-wrap">
            <p className="text-[14px] font-semibold text-fg-mute">{labels.otherTitle}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {others.map((other) => (
                <a
                  key={other.slug}
                  href={asset(`${basePrefix}/${other.slug}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[190px] items-end justify-between gap-4 overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1"
                  style={{ borderColor: other.theme.border }}
                >
                  <Image
                    src={asset(other.theme.image)}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(120deg, ${other.theme.surface}ee 0%, ${other.theme.deep}88 55%, rgba(7,9,15,0.45) 100%)`,
                    }}
                  />
                  <div className="relative z-10">
                    <p className="text-[13px] font-semibold" style={{ color: other.theme.text }}>
                      {other.role[locale]}
                    </p>
                    <p className="mt-1.5 text-[21px] font-bold text-white">{other.name[locale]}</p>
                    <p className="mt-1.5 text-[13.5px] text-white/75">{other.oneLiner[locale]}</p>
                  </div>
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-all group-hover:bg-white group-hover:text-bg">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-[#05070c] pb-32 pt-10 text-fg-mute">
        <div className="v5-wrap flex flex-col gap-3 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {aff.name[locale]} · {site.copyright}
          </p>
          <a href={groupHref} className="font-semibold text-accent-soft hover:text-accent">
            ← {labels.groupHome}
          </a>
        </div>
      </footer>
    </div>
  );
}
