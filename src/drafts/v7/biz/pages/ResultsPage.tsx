import type { Locale } from "../i18n";
import { recordGroups, recordsOf, recordUi } from "../content/records";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import RecordTable from "../components/RecordTable";
import { ServiceHead } from "../components/ServiceBlock";

/** 수행실적 — 분류별 과제 목록. 데이터는 `content/records.ts` */
export default function ResultsPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="results">
      <PageHero locale={locale} page="results" />
      {recordGroups.map((g) => (
        <section key={g.id} id={g.id} className="bz-container pt-16 sm:pt-20 lg:pt-24">
          <ServiceHead title={g.name[locale]} lead={g.lead[locale]} className="pb-8" />
          <RecordTable rows={recordsOf(g.cat)} locale={locale} caption={g.name[locale]} />
        </section>
      ))}
      <p className="bz-container pb-24 pt-12 text-[15px] text-ink-mute">{recordUi.note[locale]}</p>
    </BizShell>
  );
}
