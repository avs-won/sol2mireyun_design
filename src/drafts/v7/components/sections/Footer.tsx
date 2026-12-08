import Image from "next/image";
import { asset, IS_DRAFT } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v7/content/businesses";
import { footerContent, navContent } from "@/drafts/v7/content/group";
import GroupContact from "./GroupContact";

type Props = {
  locale: Locale;
};

/**
 * 스톤(#E6E3DC) 그룹 아키텍처 푸터 (v7)
 * - 일반 문의(#contact) + 사업별 저채도 딥톤 패밀리 사이트 + 공식 채널 슬롯 통합
 * - 최하단 AMD Group 식 은은한 대형 워드마크 서명(SOL2 MIREYUN)으로 그룹 위상 마무리
 */
export default function Footer({ locale }: Props) {
  const t = footerContent[locale];
  const nav = navContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";

  return (
    <footer
      id="contact"
      className="overflow-hidden border-t border-line bg-stone pb-24 pt-16 text-ink sm:pt-20"
    >
      <div className="v7-container">
        <GroupContact locale={locale} />

        {/* 패밀리 사이트 + 공식 채널 */}
        <div className="mt-14 grid gap-8 border-t border-line-strong/60 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[12.5px] font-semibold text-ink-mute">{t.familyTitle}</p>
            <ul className="mt-3.5 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[14.5px]">
              {businesses.map((biz) => (
                <li key={biz.slug}>
                  <a
                    href={asset(`${basePrefix}/${biz.slug}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-semibold text-ink"
                  >
                    <span
                      className="h-3 w-[3px]"
                      style={{ backgroundColor: biz.theme.accent }}
                      aria-hidden="true"
                    />
                    <span className="v7-link-line">
                      <span>{biz.name[locale]}</span>
                      <span aria-hidden="true" style={{ color: biz.theme.accent }}>
                        ↗
                      </span>
                    </span>
                    <span className="sr-only">({nav.newTabHint})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:text-right">
            <p className="text-[12.5px] font-semibold text-ink-mute">
              {t.channelsTitle}
              <span className="ml-2 font-normal text-ink-mute/90">· {t.channelsNote}</span>
            </p>
            <ul className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] lg:justify-end">
              {t.channels.map((ch) => (
                <li key={ch.label} className="inline-flex items-center gap-1.5 text-ink-soft">
                  <span className="font-semibold text-ink">{ch.label}</span>
                  <span className="text-[12px] text-ink-mute">({ch.status})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 유틸리티 바 */}
        <div className="mt-10 flex flex-col gap-4 border-t border-line-strong/60 pt-7 text-[12.5px] text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Image
              src={asset("/brand/logo.png")}
              alt={nav.logoAlt}
              width={109}
              height={54}
              className="h-6 w-auto brightness-0 opacity-85"
            />
            <p>{t.copyright}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {IS_DRAFT && (
              <>
                <a href={asset("/")} className="v7-link-line font-semibold text-ink-soft hover:text-ink">
                  {t.hubLink} →
                </a>
                <span>{t.previewNote}</span>
              </>
            )}
            <a href="#top" className="v7-link-line font-semibold text-ink-soft hover:text-ink">
              ↑ {t.topLabel}
            </a>
          </div>
        </div>

        {/* 에디토리얼 그룹 워드마크 서명 */}
        <p
          aria-hidden="true"
          className="mt-8 select-none text-[clamp(40px,8.8vw,132px)] font-bold leading-[0.88] tracking-[-0.048em] text-[#e6e4de]"
        >
          SOL2 MIREYUN GROUP
        </p>
      </div>
    </footer>
  );
}
