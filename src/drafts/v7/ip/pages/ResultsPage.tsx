import { ipHref, ui, type Locale } from "../i18n";
import { pageHeads } from "../content/home";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import ResultsBrowser from "../components/ResultsBrowser";
import { Arrow } from "../components/ui";

export default function ResultsPage({ locale }: { locale: Locale }) {
  const head = pageHeads.results[locale];
  return (
    <IpShell locale={locale} page="results">
      <PageHero locale={locale} title={head.title} lead={head.lead} />
      <section id="list" className="pb-24 pt-14 sm:pb-28 sm:pt-20">
        <div className="ip-container">
          <div data-ip-reveal>
            <ResultsBrowser locale={locale} />
          </div>
          <div data-ip-reveal className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-mist p-7 sm:px-10">
            <p className="max-w-[60ch] text-[16px] leading-[1.7] text-ink-soft">
              {locale === "ko"
                ? "미래연 그룹(국제특허법률사무소 미래연·㈜솔투미래연)이 수행한 실적입니다."
                : "Projects carried out by SOL2 MIREYUN Group (Mireyun Patent & Law and SOL2 MIREYUN)."}
            </p>
            <a href={ipHref(locale, "contact", "form")} className="ip-btn ip-btn-forest">
              {ui[locale].consult} <Arrow />
            </a>
          </div>
        </div>
      </section>
    </IpShell>
  );
}
