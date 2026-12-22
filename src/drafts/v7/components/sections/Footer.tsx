import Image from "next/image";
import { asset, IS_DRAFT } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v7/content/businesses";
import { footerContent, navContent } from "@/drafts/v7/content/group";
import { INSTAGRAM_URL } from "@/drafts/v7/content/channels";
import GroupContact from "./GroupContact";

type Props = {
  locale: Locale;
};

/**
 * 푸터 — 그룹 문의(#contact) · 계열사 홈페이지 · 메뉴 · 저작권
 */
export default function Footer({ locale }: Props) {
  const t = footerContent[locale];
  const nav = navContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const channels = [
    { key: "group-instagram", href: INSTAGRAM_URL, label: "Instagram" },
    ...businesses.flatMap((b) =>
      b.sns.flatMap((c) =>
        c.href ? [{ key: `${b.slug}-${c.id}`, href: c.href, label: `${b.shortName[locale]} ${c.label[locale]}` }] : [],
      ),
    ),
  ];

  return (
    <footer
      id="contact"
      className="overflow-hidden border-t border-line bg-stone pb-24 pt-16 text-ink sm:pt-20"
    >
      <div className="v7-container">
        <GroupContact locale={locale} />

        {/* 계열사 홈페이지 + 메뉴 */}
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

          <div className="lg:col-span-6 lg:justify-self-end">
            <p className="text-[12.5px] font-semibold text-ink-mute">{t.menuTitle}</p>
            <ul className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14.5px]">
              {nav.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="v7-link-line font-semibold text-ink-soft hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 공식 채널 — businesses.ts의 sns에 주소(href)를 넣으면 나타난다 */}
          {channels.length > 0 && (
            <div className="lg:col-span-12">
              <p className="text-[12.5px] font-semibold text-ink-mute">{t.channelsTitle}</p>
              <ul className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14.5px]">
                {channels.map((c) => (
                  <li key={c.key}>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="v7-link-line font-semibold text-ink">
                      {c.label}
                      <span className="sr-only">({nav.newTabHint})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
