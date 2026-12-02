"use client";

import { useEffect } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, getBusiness, type BusinessSlug, type Locale } from "@/drafts/v6/content/businesses";

type Props = {
  slug: BusinessSlug;
  locale: Locale;
};

/** 산하 3개 사업 독립 홈페이지 하이퍼링크 연결 스텁 (단일 Pretendard · 와이드) */
export default function BusinessPortalStub({ slug, locale }: Props) {
  const biz = getBusiness(slug);
  const others = businesses.filter((b) => b.slug !== slug);
  const groupHref = asset(locale === "en" ? "/v6/en" : "/v6");
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";
  const koHref = asset(`/v6/${slug}`);
  const enHref = asset(`/v6/en/${slug}`);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const labels =
    locale === "ko"
      ? {
          backGroup: "미래연 그룹 홈",
          badge: "독립 서브도메인 구축 예정",
          scopeTitle: "주요 영역",
          v5RefBtn: "기존 V5 법인 참고 시안 보기",
          backBtn: "그룹 대표 홈페이지로 돌아가기",
          otherTitle: "미래연 그룹의 다른 독립 사업",
          openNew: "열기 ↗",
        }
      : {
          backGroup: "Mireyun Group Home",
          badge: "Dedicated Subdomain Site — Upcoming",
          scopeTitle: "Key Areas",
          v5RefBtn: "View V5 Reference Preview",
          backBtn: "Back to Group Gateway",
          otherTitle: "Other Independent Businesses",
          openNew: "Open ↗",
        };

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-navy text-white">
      <div className="pointer-events-none fixed inset-0">
        <Image src={asset(biz.theme.image)} alt="" fill priority sizes="100vw" className="object-cover object-center opacity-40" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${biz.theme.surface}f2 0%, ${biz.theme.deep}c8 55%, #0b1220f5 100%)`,
          }}
        />
      </div>

      <header className="relative z-10 border-b border-white/15 bg-black/25 backdrop-blur-md">
        <div className="v6-wrap flex h-[74px] items-center justify-between gap-4">
          <a href={groupHref} className="inline-flex items-center gap-3 text-[14px] font-semibold text-white/85 hover:text-white">
            <span aria-hidden="true">←</span>
            <span>{labels.backGroup}</span>
          </a>

          <div className="flex items-center gap-3">
            <span className="hidden text-[12.5px] font-medium text-white/65 sm:inline">{biz.subdomain}</span>
            <div className="inline-flex items-center border border-white/25 bg-black/25 text-[11.5px] font-bold tracking-[0.06em]">
              <a
                href={koHref}
                className={`px-2.5 py-1.5 ${locale === "ko" ? "bg-white text-navy" : "text-white/65 hover:text-white"}`}
              >
                KR
              </a>
              <a
                href={enHref}
                className={`px-2.5 py-1.5 ${locale === "en" ? "bg-white text-navy" : "text-white/65 hover:text-white"}`}
              >
                EN
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="v6-wrap relative z-10 flex flex-1 flex-col justify-center pb-28 pt-14">
        <div className="max-w-[840px]">
          <div className="inline-flex flex-wrap items-center gap-2.5 border border-white/22 bg-black/35 px-4 py-1.5 backdrop-blur-md">
            <span className="size-2" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />
            <span className="text-[12px] font-bold" style={{ color: biz.theme.tint }}>
              {labels.badge}
            </span>
            <span className="text-[12.5px] font-medium text-white/75">· https://{biz.subdomain}</span>
          </div>

          <h1 className="mt-6 text-[clamp(34px,4.6vw,62px)] font-bold leading-[1.14] tracking-[-0.036em] text-white">
            {biz.name[locale]}
          </h1>

          <p className="mt-4 text-[18px] leading-[1.72] text-white/86">{biz.shortDesc[locale]}</p>

          <p className="mt-5 border-l-2 border-bronze-light bg-black/35 px-5 py-3.5 text-[14px] leading-[1.65] text-white/80 backdrop-blur-md">
            {biz.referenceNote[locale]}
          </p>

          <div className="mt-8">
            <p className="text-[12.5px] font-bold" style={{ color: biz.theme.tint }}>
              {labels.scopeTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {biz.keywords[locale].map((item) => (
                <span
                  key={item}
                  className="border border-white/20 bg-white/[0.08] px-4 py-2 text-[13.5px] font-semibold text-white backdrop-blur-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href={asset(biz.v5PreviewPath[locale])}
              className="inline-flex h-12 items-center gap-2.5 bg-white px-7 text-[14px] font-bold text-navy transition-colors hover:bg-bronze-light"
            >
              <span>{labels.v5RefBtn}</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={groupHref}
              className="inline-flex h-12 items-center gap-2 border border-white/30 bg-black/25 px-7 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-navy"
            >
              <span>{labels.backBtn}</span>
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-8">
          <p className="text-[12.5px] font-bold text-white/60">{labels.otherTitle}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <a
                key={o.slug}
                href={asset(`${basePrefix}/${o.slug}`)}
                className="flex items-center justify-between gap-4 border border-white/18 bg-black/35 px-5 py-4 backdrop-blur-md transition-colors hover:border-white/50 hover:bg-black/55"
              >
                <div>
                  <span className="block text-[12px] font-medium text-white/60">{o.subdomain}</span>
                  <span className="mt-0.5 block text-[16px] font-bold text-white">{o.name[locale]}</span>
                </div>
                <span className="text-[13px] font-bold text-white/80">{labels.openNew}</span>
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
