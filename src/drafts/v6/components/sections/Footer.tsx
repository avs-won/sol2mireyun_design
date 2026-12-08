import Image from "next/image";
import { asset } from "@/lib/env";
import { site } from "@/content/site";
import { businesses, type Locale } from "@/drafts/v6/content/businesses";
import { footerContent, navContent } from "@/drafts/v6/content/group";
import GroupContact from "./GroupContact";

type Props = {
  locale: Locale;
};

/**
 * 와이드 인셋 미드나잇 네이비 푸터 (단일 Pretendard)
 * - 그룹 일반 문의를 흡수 (#contact) — 별도 Channels 섹션 제거 (2026-12-08 심플화)
 * - 사업별 홈페이지는 한 줄 패밀리 사이트 링크로만 표기, 슬로건 반복·사이트맵 제거
 */
export default function Footer({ locale }: Props) {
  const t = footerContent[locale];
  const nav = navContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";

  return (
    <footer id="contact" className="bg-paper pb-32 pt-4">
      <div className="v6-wrap">
        <div className="bg-navy px-7 py-12 text-white sm:px-12 sm:py-14">
          <Image
            src={asset("/brand/logo.png")}
            alt={nav.logoAlt}
            width={109}
            height={54}
            className="mb-9 h-8 w-auto brightness-0 invert"
          />

          <GroupContact locale={locale} />

          {/* 한 줄 패밀리 사이트 */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-7 lg:flex-row lg:items-center lg:justify-between">
            <span className="text-[12.5px] font-bold text-white/45">{t.familyTitle}</span>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px]">
              {businesses.map((biz) => (
                <li key={biz.slug}>
                  <a
                    href={asset(`${basePrefix}/${biz.slug}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    <span className="size-2" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />
                    <span>{biz.name[locale]}</span>
                    <span aria-hidden="true" className="text-white/45 group-hover:text-bronze-light">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-white/15 pt-6 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>{site.copyright}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={asset("/")} className="font-semibold text-white/65 hover:text-white">
                {t.hubLink} →
              </a>
              <span>{t.previewNote}</span>
              <a href="#top" className="font-semibold text-white/65 hover:text-white">
                ↑ {t.topLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
