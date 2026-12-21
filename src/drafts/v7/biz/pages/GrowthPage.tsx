import { bizHref, type Locale } from "../i18n";
import { certCopy, certs, institute, lab, tax } from "../content/growth";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import ServiceBlock, { ServiceHead } from "../components/ServiceBlock";
import TaxTimeline from "../components/TaxTimeline";
import { Icon } from "../components/ui";

const cta = { ko: "상담 신청", en: "Contact us" };
const TONE = { 1: "border-step-1", 2: "border-step-2", 3: "border-step-3", 4: "border-step-4", 5: "border-step-5" } as const;
const FILL = ["bg-step-1 text-night", "bg-step-2 text-white", "bg-step-3 text-white", "bg-step-4 text-white", "bg-step-5 text-white"];
const COL = ["w-[220px]", "", "", "w-[190px]"];

export default function GrowthPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="growth">
      <PageHero locale={locale} page="growth" />

      <section id="certification" className="bz-container py-16 sm:py-20 lg:py-24">
        <ServiceHead title={certCopy.title[locale]} lead={certCopy.lead[locale]} className="pb-10" />
        {/* 넓은 화면은 표, 좁은 화면은 인증마다 한 묶음 */}
        <table data-bz-reveal className="hidden w-full table-fixed border-t-2 border-ink text-left lg:table">
          <thead>
            <tr className="border-b border-line-strong bg-fog text-[15px]">
              {[certCopy.cols.name, certCopy.cols.target, certCopy.cols.review, certCopy.cols.term].map((c, i) => (
                <th key={c.ko} scope="col" className={`px-5 py-3.5 font-bold ${COL[i]}`}>
                  {c[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {certs.map((c) => (
              <tr key={c.id} className="border-b border-line-strong/70 align-top text-[16.5px] leading-[1.7] transition-colors hover:bg-fog">
                <th scope="row" className={`border-l-[5px] px-5 py-5 text-[19px] font-bold leading-[1.45] tracking-[-0.035em] ${TONE[c.tone]}`}>
                  {c.name[locale]}
                </th>
                <td className="px-5 py-5">{c.target[locale]}</td>
                <td className="px-5 py-5 text-ink-soft">{c.review[locale]}</td>
                <td className="px-5 py-5 text-ink-soft">{c.term[locale]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="space-y-8 lg:hidden">
          {certs.map((c) => (
            <li key={c.id} data-bz-reveal className={`border-t-[4px] pt-4 ${TONE[c.tone]}`}>
              <h3 className="text-[21px] font-bold tracking-[-0.04em]">{c.name[locale]}</h3>
              <dl className="mt-2">
                {[
                  [certCopy.cols.target[locale], c.target[locale]],
                  [certCopy.cols.review[locale], c.review[locale]],
                  [certCopy.cols.term[locale], c.term[locale]],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[88px_1fr] gap-3 border-b border-line py-3 text-[16px] leading-[1.65]">
                    <dt className="text-[15px] text-ink-mute">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] text-ink-mute">{certCopy.note[locale]}</p>

        <h3 className="mt-16 text-[21px] font-bold tracking-[-0.035em]">{certCopy.stepsTitle[locale]}</h3>
        <ol data-bz-reveal className="mt-5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
          {certCopy.steps.map((st, i) => (
            <li key={st.ko} className={`rounded-md px-5 py-5 text-[17px] font-bold leading-[1.5] tracking-[-0.03em] ${FILL[i]}`}>
              {st[locale]}
            </li>
          ))}
        </ol>
      </section>

      <ServiceBlock locale={locale} service={lab} tint />

      <section id="research-company" className="bz-container py-16 sm:py-20 lg:py-24">
        <ServiceHead title={institute.title[locale]} lead={institute.lead[locale]} className="pb-10" />
        <div data-bz-reveal className="grid items-stretch gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0">
          <div className="rounded-md bg-sky p-7 sm:p-10">
            <h3 className="text-[17px] font-bold text-teal-deep">{institute.needLabel[locale]}</h3>
            <ul className="mt-3">
              {institute.needs.map((n) => (
                <li key={n.head.ko} className="border-b border-line-strong/70 py-5 last:border-0 last:pb-0">
                  <p className="text-[20px] font-bold tracking-[-0.04em]">{n.head[locale]}</p>
                  <p className="mt-1 text-[16.5px] leading-[1.7] text-ink-soft">{n.body[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
          <span aria-hidden="true" className="grid place-items-center text-teal lg:w-20">
            <Icon name="arrow" size={44} className="max-lg:rotate-90" />
          </span>
          <div className="rounded-md bg-ink p-7 text-white sm:p-10">
            <h3 className="text-[17px] font-bold text-teal">{institute.gainLabel[locale]}</h3>
            <ul className="mt-3">
              {institute.gains.map((n) => (
                <li key={n.head.ko} className="border-b border-white/20 py-5 last:border-0 last:pb-0">
                  <p className="text-[20px] font-bold tracking-[-0.04em]">{n.head[locale]}</p>
                  <p className="mt-1 text-[16.5px] leading-[1.7] text-white/75">{n.body[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="tax" className="bg-fog py-16 sm:py-20 lg:py-24">
        <div className="bz-container">
          <ServiceHead title={tax.title[locale]} className="pb-10" />
          <TaxTimeline locale={locale} />
          <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-ink mt-9">
            {cta[locale]}
          </a>
        </div>
      </section>
    </BizShell>
  );
}
