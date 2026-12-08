"use client";

import { useEffect } from "react";
import Image from "next/image";
import { asset, IS_DRAFT } from "@/lib/env";
import { businesses, getBusiness, type BusinessSlug, type Locale } from "@/drafts/v7/content/businesses";

type Props = {
  slug: BusinessSlug;
  locale: Locale;
};

const photoFocus: Record<BusinessSlug, string> = {
  ip: "object-[50%_46%]",
  biz: "object-[46%_45%]",
  dream: "object-[50%_42%]",
};

/**
 * 산하 3개 사업 독립 홈페이지 연결 스텁 (v7 — 화이트 좌우 2분할 + 고유 브랜드 컬러 포인트)
 */
export default function BusinessPortalStub({ slug, locale }: Props) {
  const biz = getBusiness(slug);
  const others = businesses.filter((b) => b.slug !== slug);
  const groupHref = asset(locale === "en" ? "/v7/en" : "/v7");
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const koHref = asset(`/v7/${slug}`);
  const enHref = asset(`/v7/en/${slug}`);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const labels =
    locale === "ko"
      ? {
          backGroup: "미래연 그룹 홈",
          badge: "독립 홈페이지 구축 예정",
          scopeTitle: "주요 영역",
          channelsTitle: "예정 채널",
          v5RefBtn: "기존 V5 참고 시안 보기",
          backBtn: "그룹 홈으로 돌아가기",
          otherTitle: "미래연 그룹의 다른 사업",
        }
      : {
          backGroup: "Mireyun Group",
          badge: "Dedicated Website — Upcoming",
          scopeTitle: "Practice Areas",
          channelsTitle: "Planned Channels",
          v5RefBtn: "View V5 Reference",
          backBtn: "Back to Group Home",
          otherTitle: "Other Group Businesses",
        };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-paper text-ink">
      {/* 최상단 3px 고유 브랜드 컬러 바 */}
      <div className="h-[3px] w-full" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />

      <header className="border-b border-line bg-paper">
        <div className="v7-container flex h-[72px] items-center justify-between gap-4">
          <a href={groupHref} className="v7-link-line text-[14px] font-semibold text-ink">
            <span aria-hidden="true">←</span>
            <span>{labels.backGroup}</span>
          </a>

          <div className="flex items-center gap-5 text-[13px]">
            <span className="hidden font-semibold sm:inline" style={{ color: biz.theme.accent }}>
              {biz.subdomain}
            </span>
            <div className="inline-flex items-center gap-1.5">
              <a href={koHref} className={locale === "ko" ? "font-bold text-ink" : "font-medium text-ink-mute hover:text-ink"}>
                KR
              </a>
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
              <a href={enHref} className={locale === "en" ? "font-bold text-ink" : "font-medium text-ink-mute hover:text-ink"}>
                EN
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className={`v7-container flex flex-1 flex-col justify-center pt-10 sm:pt-14 ${IS_DRAFT ? "pb-28" : "pb-16"}`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* 좌측 6컬럼: 0px 직각 맑은 실사 프레임 */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone lg:aspect-[5/6]">
              <Image
                src={asset(biz.theme.image)}
                alt={biz.theme.imageAlt[locale]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover ${photoFocus[slug]}`}
              />
            </div>
          </div>

          {/* 우측 6컬럼: 지주사 산하 독립 법인 에디토리얼 안내 */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
              <span className="font-bold" style={{ color: biz.theme.accent }}>
                {biz.entityType[locale]} · {biz.roleTag[locale]}
              </span>
              <span className="text-line-strong" aria-hidden="true">
                |
              </span>
              <span className="font-medium text-ink-mute">
                {labels.badge} · https://{biz.subdomain}
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(30px,3.8vw,50px)] font-bold leading-[1.16] tracking-[-0.038em] text-ink">
              {biz.name[locale]}
            </h1>

            <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.72] text-ink-soft">{biz.shortDesc[locale]}</p>

            <p
              className="mt-5 border-l-2 px-4 py-3 text-[14px] leading-[1.68] text-ink-soft"
              style={{ borderColor: biz.theme.accent, backgroundColor: biz.theme.soft }}
            >
              {biz.referenceNote[locale]}
            </p>

            <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[12.5px] font-bold" style={{ color: biz.theme.accent }}>
                  {labels.scopeTitle}
                </p>
                <p className="mt-2 text-[14.5px] font-semibold leading-[1.7] text-ink">
                  {biz.keywords[locale].join(" · ")}
                </p>
              </div>
              <div>
                <p className="text-[12.5px] font-semibold text-ink-mute">{labels.channelsTitle}</p>
                <p className="mt-2 text-[14px] leading-[1.7] text-ink-soft">
                  {biz.sns.map((ch) => ch.label[locale]).join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={groupHref}
                className="inline-flex h-11 items-center gap-2 px-6 text-[14px] font-bold text-paper transition-opacity hover:opacity-90"
                style={{ backgroundColor: biz.theme.accent }}
              >
                <span>{labels.backBtn}</span>
              </a>
              <a href={asset(biz.v5PreviewPath[locale])} className="v7-link-line text-[14px] font-bold text-ink">
                <span>{labels.v5RefBtn}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="mt-12 border-t border-line pt-6">
              <p className="text-[12.5px] font-semibold text-ink-mute">{labels.otherTitle}</p>
              <div className="mt-3 flex flex-col divide-y divide-line">
                {others.map((o) => (
                  <a
                    key={o.slug}
                    href={asset(`${basePrefix}/${o.slug}`)}
                    className="group flex items-center justify-between gap-4 py-3 text-[15px] font-semibold text-ink"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="h-3.5 w-[3px] rounded-full" style={{ backgroundColor: o.theme.accent }} aria-hidden="true" />
                      <span>{o.name[locale]}</span>
                    </span>
                    <span aria-hidden="true" style={{ color: o.theme.accent }}>
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
