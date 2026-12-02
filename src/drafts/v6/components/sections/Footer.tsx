import Image from "next/image";
import { asset } from "@/lib/env";
import { site } from "@/content/site";
import { businesses, type Locale } from "@/drafts/v6/content/businesses";
import { footerContent, navContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

/** 와이드 인셋 미드나잇 네이비 푸터 (단일 Pretendard) */
export default function Footer({ locale }: Props) {
  const t = footerContent[locale];
  const nav = navContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";

  return (
    <footer className="border-t border-hairline bg-stone pb-32 pt-10">
      <div className="v6-wrap">
        <div className="bg-navy px-7 py-12 text-white sm:px-12 sm:py-14">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <Image
                src={asset("/brand/logo.png")}
                alt={nav.logoAlt}
                width={109}
                height={54}
                className="h-8 w-auto brightness-0 invert"
              />
              <p className="mt-5 text-[clamp(20px,2vw,28px)] font-bold tracking-[-0.03em] text-white">
                {t.tagline}
              </p>
            </div>

            <a
              href="#top"
              aria-label={locale === "ko" ? "맨 위로 이동" : "Back to top"}
              className="inline-flex size-12 shrink-0 flex-col items-center justify-center rounded-full border border-white/25 text-[10.5px] font-bold tracking-[0.12em] text-white/80 transition-colors hover:border-bronze-light hover:text-bronze-light"
            >
              <span aria-hidden="true">↑</span>
              <span>{t.topLabel}</span>
            </a>
          </div>

          <div className="grid gap-10 py-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-bronze-light">
                {t.businessesTitle}
              </p>
              <ul className="mt-4 divide-y divide-white/12 border-y border-white/12">
                {businesses.map((biz) => (
                  <li key={biz.slug}>
                    <a
                      href={asset(`${basePrefix}/${biz.slug}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3 text-[14.5px] text-white/84 transition-colors hover:text-white"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="size-2" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />
                        <span className="font-semibold">{biz.name[locale]}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 text-[12.5px] text-white/55 group-hover:text-bronze-light">
                        <span>{biz.subdomain}</span>
                        <span aria-hidden="true">↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-bronze-light">
                {t.sitemapTitle}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-[14.5px]">
                {nav.links.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} className="font-medium text-white/72 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a href={asset("/")} className="text-[14px] font-bold text-bronze-light hover:text-white">
                  {t.hubLink} →
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/15 pt-6 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>{site.copyright}</p>
            <p>{t.previewNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
