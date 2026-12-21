import { bizHref, type Locale } from "../i18n";
import { company, credentials } from "../content/company";
import { hero, notes, trust } from "../content/home";
import { diagCopy } from "../content/diagnosis";
import { matchCopy } from "../content/technology";
import { certCopy } from "../content/growth";
import BizShell from "../components/BizShell";
import StrokeField from "../components/StrokeField";
import NeedFinder from "../components/NeedFinder";
import FundingStairs from "../components/FundingStairs";
import MatchField from "../components/MatchField";
import StampCard from "../components/StampCard";
import Road from "../components/Road";
import Notes from "../components/Notes";
import Diagnosis from "../components/Diagnosis";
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
          <p className="bz-lead bz-rise mt-7 max-w-[30em] text-ink-soft md:max-w-[26em]" style={{ ["--d" as string]: "900ms" }}>
            {hero.lead[locale].replace("\n", " ")}
          </p>
          <div className="bz-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "1050ms" }}>
            <a href={bizHref(locale, "contact", "diagnosis")} className="bz-btn bz-btn-ink">
              {hero.cta[locale]}
            </a>
            <a href="#funding-stairs" className="bz-btn bz-btn-line bg-paper/70">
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

      <NeedFinder locale={locale} />
      <FundingStairs locale={locale} />

      <section id="match" className="bz-container py-20 sm:py-28 lg:py-32">
        <SectionHead label={locale === "ko" ? "기술사업화" : "Commercialization"} title={matchCopy.homeTitle[locale]} lead={matchCopy.homeLead[locale]} aside={<MoreLink href={bizHref(locale, "technology")}>{matchCopy.more[locale]}</MoreLink>} />
        <MatchField locale={locale} />
      </section>

      <section id="stamps" className="bg-fog py-20 sm:py-28">
        <div className="bz-container">
          <SectionHead label={locale === "ko" ? "기업성장" : "Corporate growth"} title={certCopy.homeTitle[locale]} lead={certCopy.homeLead[locale]} aside={<MoreLink href={bizHref(locale, "growth")}>{certCopy.more[locale]}</MoreLink>} />
          <StampCard locale={locale} />
        </div>
      </section>

      <Road locale={locale} />

      <section className="bz-container py-20 sm:py-28 lg:py-32">
        <h2 className="bz-h2">
          <Lines text={trust.title[locale]} />
        </h2>
        <ul data-bz-reveal className="mt-10 grid gap-x-8 gap-y-7 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <li key={c.text.ko} className="border-t-[3px] border-ink pt-5">
              <p className="text-[15px] font-bold text-teal-deep">{c.kind[locale]}</p>
              <p className="mt-1.5 text-[19px] font-bold leading-[1.5] tracking-[-0.035em] lg:whitespace-pre-line">{c.text[locale]}</p>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-x-16 gap-y-10 sm:mt-32 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="bz-h2">
            <Lines text={notes.title[locale]} />
          </h2>
          <Notes locale={locale} />
        </div>
      </section>

      <section id="check" className="bg-sky py-20 sm:py-28">
        <div className="bz-container">
          <SectionHead title={diagCopy.title[locale]} lead={diagCopy.lead[locale]} />
          <Diagnosis locale={locale} />
        </div>
      </section>
    </BizShell>
  );
}
