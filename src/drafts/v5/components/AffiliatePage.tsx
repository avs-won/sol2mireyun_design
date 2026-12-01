"use client";

import { useEffect } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { contact, site } from "@/content/site";
import { affiliates, getAffiliate, type AffiliateSlug, type Locale } from "@/drafts/v5/content/affiliates";

type Props = {
  slug: AffiliateSlug;
  locale: Locale;
};

/**
 * 3개 산하 법인 독립 홈페이지 (다크 베이스 + 각 법인 딥그린·딥네이비·딥버건디 풀블리드 비주얼).
 */
export default function AffiliatePage({ slug, locale }: Props) {
  const aff = getAffiliate(slug);
  const others = affiliates.filter((a) => a.slug !== slug);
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
          navStrengths: "강점",
          navChannels: "채널 · 문의",
          servicesTitle: "핵심 전문 영역",
          highlightsTitle: "차별화된 강점",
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
          navStrengths: "Strengths",
          navChannels: "Channels",
          servicesTitle: "Core Practice Areas",
          highlightsTitle: "Distinctive Strengths",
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
          <div className="flex items-center gap-3 min-w-0">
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
            <a href="#aff-highlights" className="text-[14.5px] font-medium text-fg-soft hover:text-fg">{labels.navStrengths}</a>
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
        <p className="bg-surface px-5 py-3 text-center text-[13px] leading-relaxed text-fg-soft">
          {locale === "ko" ? "사업별 홈페이지 검토 시안입니다. 콘텐츠와 채널은 확인 후 보완될 예정입니다." : "Business website preview. Content and channels are subject to review."}
        </p>
        {/* 풀블리드 시네마틱 딥 컬러 히어로 */}
        <section
          id="aff-overview"
          className="relative flex min-h-[72svh] items-end overflow-hidden py-20 sm:py-28"
          style={{ backgroundColor: aff.theme.surface }}
        >
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={asset(aff.theme.image)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, ${aff.theme.deep}66 0%, ${aff.theme.surface}bb 58%, ${aff.theme.surface} 100%)`,
              }}
            />
          </div>

          <div className="v5-wrap relative z-10">
            <p className="text-[14.5px] font-semibold" style={{ color: aff.theme.text }}>
              {aff.role[locale]}
            </p>
            <h1 className="v5-hero-title mt-4 max-w-[820px] text-white">{aff.name[locale]}</h1>
            <p className="mt-5 max-w-[660px] text-[clamp(18px,2vw,24px)] font-semibold leading-[1.5] text-white/90">
              {aff.tagline[locale]}
            </p>
            <p className="mt-4 max-w-[60ch] text-[15.5px] leading-[1.8] text-white/70">{aff.mission[locale]}</p>
          </div>
        </section>

        {/* 핵심 업무 영역 */}
        <section id="aff-services" className="border-t border-line py-24 sm:py-28" style={{ backgroundColor: aff.theme.surface }}>
          <div className="v5-wrap">
            <h2 className="v5-section-title text-white">{labels.servicesTitle}</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {aff.services[locale].map((svc) => (
                <article
                  key={svc.title}
                  className="flex flex-col rounded-2xl border bg-bg/65 p-8"
                  style={{ borderColor: aff.theme.border }}
                >
                  <h3 className="text-[21px] font-bold tracking-[-0.025em] text-white">{svc.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.78] text-fg-mute">{svc.desc}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {svc.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[12.5px] font-medium"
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

        {/* 차별화된 강점 */}
        <section id="aff-highlights" className="border-t border-line bg-bg py-24 sm:py-28">
          <div className="v5-wrap">
            <h2 className="v5-section-title text-white">{labels.highlightsTitle}</h2>
            <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-3">
              {aff.highlights[locale].map((h) => (
                <div key={h.title}>
                  <span className="block h-[2px] w-10" style={{ backgroundColor: aff.theme.glow }} aria-hidden="true" />
                  <h3 className="mt-5 text-[20px] font-bold tracking-[-0.02em] text-white">{h.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.78] text-fg-mute">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 전용 SNS · 상담 연결 */}
        <section id="aff-channels" className="border-t border-line bg-surface py-24 sm:py-28">
          <div className="v5-wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="v5-section-title text-white">{labels.channelsTitle}</h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-fg-mute">{labels.channelsLead}</p>

              <div className="mt-7 space-y-1.5 text-[14.5px] text-fg-soft">
                <p>{contact.phone}</p>
                <p>{contact.email}</p>
              </div>

              <a
                href={`${groupHref}#connect`}
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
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

        {/* 다른 계열사 횡단 이동 */}
        <section className="border-t border-line bg-bg py-16">
          <div className="v5-wrap">
            <p className="text-[14px] font-semibold text-fg-mute">{labels.otherTitle}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {others.map((other) => (
                <a
                  key={other.slug}
                  href={asset(`${basePrefix}/${other.slug}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border p-6 transition-all hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(135deg, ${other.theme.deep}cc 0%, ${other.theme.surface} 100%)`,
                    borderColor: other.theme.border,
                  }}
                >
                  <div>
                    <p className="text-[13px] font-semibold" style={{ color: other.theme.text }}>
                      {other.role[locale]}
                    </p>
                    <p className="mt-1 text-[19px] font-bold text-white">{other.name[locale]}</p>
                  </div>
                  <span className="shrink-0 text-[13.5px] font-semibold text-white/90">{labels.openNewTab}</span>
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
