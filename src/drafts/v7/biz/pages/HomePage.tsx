import { contact } from "@/content/site";
import { bizHref, type Locale } from "../i18n";
import { company, credentials, location, network } from "../content/company";
import { contactBand, faq, hero, recordCopy, trust } from "../content/home";
import { featured, fieldName } from "../content/records";
import BizShell from "../components/BizShell";
import StrokeField from "../components/StrokeField";
import BusinessAreas from "../components/BusinessAreas";
import FundingStairs from "../components/FundingStairs";
import Road from "../components/Road";
import Faq from "../components/Faq";
import { Lines, MoreLink, SectionHead } from "../components/ui";

/** 획 위 정거장 — 글자가 붓결과 겹치지 않는 빈 쪽에 둔다 (넓은 화면 / 좁은 화면) */
const STATION = [
  "left-[var(--gutter)] top-[6%] md:left-[52%] md:top-[38.5%]",
  "left-[37%] top-[31%] md:left-[64%] md:top-[56%]",
  "right-[5%] top-[50%] md:left-[81%] md:right-auto md:top-[24%]",
];

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="home">
      {/* 첫 화면 — 슬로건과 성장의 획 */}
      <section className="relative overflow-hidden md:min-h-[min(100svh,980px)]">
        <div className="bz-container relative z-10 pt-[calc(var(--header-h)+44px)] md:flex md:min-h-[min(100svh,980px)] md:flex-col md:justify-center md:pb-24 md:pt-[var(--header-h)]">
          <h1 className={`bz-display ${locale === "ko" ? "" : "bz-display-en"}`}>
            <Lines text={company.slogan[locale]} hero />
          </h1>
          <p className="bz-lead bz-rise mt-7 max-w-[30em] text-ink-soft md:max-w-[27em]" style={{ ["--d" as string]: "900ms" }}>
            {hero.lead[locale]}
          </p>
          <div className="bz-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "1050ms" }}>
            <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-ink">
              {hero.cta[locale]}
            </a>
            <a href="#business" className="bz-btn bz-btn-line bg-paper/70">
              {hero.cta2[locale]}
            </a>
          </div>
        </div>
        <div className="relative mt-3 h-[340px] md:absolute md:mt-0 md:inset-0 md:h-auto">
          <StrokeField preset="hero" />
          <ol>
            {hero.stations.map((s, i) => (
              <li key={s.name.ko} className={`bz-rise pointer-events-none absolute ${STATION[i]}`} style={{ ["--d" as string]: `${900 + i * 650}ms` }}>
                <p className="text-[clamp(19px,1.9vw,28px)] font-bold leading-[1.3] tracking-[-0.04em]">{s.name[locale]}</p>
                <p className={`text-[14.5px] leading-[1.5] text-ink-soft sm:text-[15.5px] ${locale === "ko" ? "" : "max-md:hidden"}`}>{s.note[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BusinessAreas locale={locale} />
      <FundingStairs locale={locale} />

      {/* 주요 수행실적 */}
      <section className="bz-container py-20 sm:py-28 lg:py-32">
        <SectionHead title={recordCopy.title[locale]} aside={<MoreLink href={bizHref(locale, "results")}>{recordCopy.more[locale]}</MoreLink>} />
        <ul data-bz-reveal className="border-t-2 border-ink">
          {featured.map((r) => (
            <li key={r.ko} className="grid gap-x-8 gap-y-1 border-b border-line-strong/70 py-5 transition-colors hover:bg-fog sm:grid-cols-[210px_1fr] sm:px-5 sm:py-6">
              <p className="text-[15.5px] leading-[1.7] text-teal-deep">{fieldName(r)[locale]}</p>
              <p className="text-[18px] font-bold leading-[1.55] tracking-[-0.03em] sm:text-[19px]">{r[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <Road locale={locale} />

      {/* 지정 · 협력기관 */}
      <section className="bz-container py-20 sm:py-28 lg:py-32">
        <SectionHead title={trust.title[locale]} aside={<MoreLink href={bizHref(locale, "about", "partners")}>{faq.all[locale]}</MoreLink>} />
        <ul data-bz-reveal className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <li key={c.text.ko} className="border-t-[3px] border-ink pt-5">
              <p className="text-[15px] font-bold text-teal-deep">{c.kind[locale]}</p>
              <p className="mt-1.5 text-[19px] font-bold leading-[1.5] tracking-[-0.035em] lg:whitespace-pre-line">{c.text[locale]}</p>
            </li>
          ))}
        </ul>
        <dl data-bz-reveal className="mt-14 border-t border-line-strong">
          {network.map((n) => (
            <div key={n.name.ko} className="grid gap-x-8 gap-y-1 border-b border-line py-4 text-[16.5px] leading-[1.7] lg:grid-cols-[300px_1fr]">
              <dt className="font-bold">{n.name[locale]}</dt>
              <dd className="text-ink-soft">{n.items[locale].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="bg-fog py-20 sm:py-28">
        <div className="bz-container grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 className="bz-h2">
              <Lines text={faq.title[locale]} />
            </h2>
            <div className="mt-6">
              <MoreLink href={bizHref(locale, "contact", "faq")}>{faq.all[locale]}</MoreLink>
            </div>
          </div>
          <Faq locale={locale} limit={4} />
        </div>
      </section>

      {/* 상담 안내 */}
      <section className="bg-sky">
        <div className="bz-container flex flex-wrap items-center justify-between gap-x-12 gap-y-8 py-14 sm:py-16">
          <div>
            <h2 className="text-[clamp(26px,2.7vw,40px)] font-bold leading-[1.35] tracking-[-0.045em]">{contactBand.title[locale]}</h2>
            <p className="mt-2 max-w-[40em] text-[17px] leading-[1.75] text-ink-soft">{contactBand.body[locale]}</p>
            <p className="mt-4 text-[17px] font-bold tabular-nums">
              {location.phone[locale]} {contact.masked ? contact.phone : <a href={contact.phoneHref} className="hover:text-teal-deep">{contact.phone}</a>}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-ink">
              {contactBand.form[locale]}
            </a>
            <a href={bizHref(locale, "contact", "diagnosis")} className="bz-btn bz-btn-line bg-paper">
              {contactBand.check[locale]}
            </a>
          </div>
        </div>
      </section>
    </BizShell>
  );
}
