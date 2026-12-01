import Image from "next/image";
import { asset } from "@/lib/env";
import { site } from "@/content/site";
import { affiliates, type Locale } from "@/drafts/v5/content/affiliates";
import { footerContent, navConfig } from "@/drafts/v5/content/group";

type Props = {
  locale: Locale;
};

export default function Footer({ locale }: Props) {
  const t = footerContent[locale];
  const nav = navConfig[locale];
  const basePrefix = locale === "en" ? "/v5/en" : "/v5";

  return (
    <footer className="border-t border-line bg-[#05070c] pb-32 pt-16 text-fg">
      <div className="v5-wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src={asset("/brand/logo.png")}
              alt="미래연 그룹"
              width={109}
              height={54}
              className="h-8 w-auto brightness-0 invert"
            />
            <p className="mt-4 text-[16px] font-semibold text-fg-soft">{t.tagline}</p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[13.5px] font-semibold text-fg-mute">{t.companiesTitle}</p>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {affiliates.map((aff) => (
                <li key={aff.slug}>
                  <a
                    href={asset(`${basePrefix}/${aff.slug}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-fg-soft transition-colors hover:text-fg"
                  >
                    <span className="size-2 rounded-full" style={{ backgroundColor: aff.theme.glow }} aria-hidden="true" />
                    <span>{aff.name[locale]}</span>
                    <span className="text-[12px] opacity-60" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ul className="space-y-2.5 text-[14.5px]">
              {nav.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-fg-mute transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href={asset("/")} className="font-semibold text-accent-soft hover:text-accent">
                  {t.hubLink} →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-fg-mute sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p>{t.privacyNote}</p>
        </div>
      </div>
    </footer>
  );
}
