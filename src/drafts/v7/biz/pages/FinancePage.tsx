import type { Locale } from "../i18n";
import { checklist, financeServices, fundingCopy, funds, transfer } from "../content/funding";
import { notices } from "../content/company";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import Checklist from "../components/Checklist";
import PatentGuide from "../components/PatentGuide";
import ServiceBlock, { ServiceHead } from "../components/ServiceBlock";
import { SectionHead } from "../components/ui";

const TOP = ["border-step-1", "border-step-2", "border-step-3", "border-step-4", "border-step-5"];
const STEP = [
  { bg: "bg-step-1 text-night", sub: "text-night/85", rule: "border-night/25", mt: "lg:mt-[132px]" },
  { bg: "bg-step-2 text-white", sub: "text-white/88", rule: "border-white/30", mt: "lg:mt-[88px]" },
  { bg: "bg-step-3 text-white", sub: "text-white/85", rule: "border-white/30", mt: "lg:mt-[44px]" },
  { bg: "bg-step-5 text-white", sub: "text-white/85", rule: "border-white/30", mt: "lg:mt-0" },
];

export default function FinancePage({ locale }: { locale: Locale }) {
  const rows = [
    { label: fundingCopy.nature[locale], get: (i: number) => <b className="font-bold">{funds[i].nature[locale]}</b> },
    { label: fundingCopy.summary[locale], get: (i: number) => funds[i].summary[locale] },
    { label: fundingCopy.from[locale], get: (i: number) => funds[i].from[locale].join(", ") },
    { label: fundingCopy.fit[locale], get: (i: number) => funds[i].fit[locale] },
    { label: fundingCopy.prepare[locale], get: (i: number) => funds[i].prepare[locale] },
  ];

  return (
    <BizShell locale={locale} page="finance">
      <PageHero locale={locale} page="finance" />

      {financeServices.map((sv, i) => (
        <ServiceBlock key={sv.id} locale={locale} service={sv} tint={i % 2 === 1} />
      ))}

      <section id="transfer" className="overflow-hidden pt-16 sm:pt-20 lg:pt-24">
        <div className="bz-container">
          <ServiceHead title={transfer.title[locale]} lead={transfer.lead[locale]} className="pb-10" />
          <ol data-bz-reveal className="grid gap-1.5 md:grid-cols-2 lg:grid-cols-4">
            {transfer.steps.map((s, i) => (
              <li key={s.name.ko} className={`flex flex-col rounded-md p-6 sm:p-7 lg:rounded-b-none lg:pb-10 ${STEP[i].bg} ${STEP[i].mt}`}>
                <h3 className="text-[24px] font-bold leading-[1.35] tracking-[-0.045em]">{s.name[locale]}</h3>
                <p className={`mt-2 text-[16.5px] leading-[1.7] ${STEP[i].sub}`}>{s.body[locale]}</p>
                <ul className="mt-6 text-[16px] font-medium">
                  {s.items[locale].map((it) => (
                    <li key={it} className={`border-t py-2.5 leading-[1.5] ${STEP[i].rule}`}>
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="border-t-[6px] border-ink">
          <p className="bz-container pt-7 text-[16px] text-ink-soft">{transfer.note[locale]}</p>
        </div>
      </section>

      <PatentGuide locale={locale} />

      <section id="compare" className="bz-container py-20 sm:py-28">
        <SectionHead title={fundingCopy.tableTitle[locale]} />
        {/* 넓은 화면: 한 표로 비교 */}
        <table data-bz-reveal className="hidden w-full table-fixed text-left align-top xl:table">
          <thead>
            <tr>
              <th className="w-[92px]" />
              {funds.map((f, i) => (
                <th key={f.id} scope="col" className="pr-5">
                  <span className={`block border-t-[5px] pt-4 text-[21px] font-bold tracking-[-0.04em] ${TOP[i]}`}>{f.name[locale]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="align-top">
                <th scope="row" className="border-b border-line py-5 text-[15px] font-normal text-ink-mute">
                  {r.label}
                </th>
                {funds.map((f, i) => (
                  <td key={f.id} className="border-b border-line py-5 pr-5 text-[16px] leading-[1.7]">
                    {r.get(i)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {/* 좁은 화면: 자금마다 한 묶음 */}
        <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 xl:hidden">
          {funds.map((f, fi) => (
            <li key={f.id} data-bz-reveal className={`border-t-[5px] pt-4 ${TOP[fi]}`}>
              <h3 className="text-[22px] font-bold tracking-[-0.04em]">{f.name[locale]}</h3>
              <dl className="mt-3">
                {rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[88px_1fr] gap-3 border-b border-line py-3 text-[16px] leading-[1.7]">
                    <dt className="text-[15px] text-ink-mute">{r.label}</dt>
                    <dd>{r.get(fi)}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px] text-ink-mute">{notices[locale][0]}</p>
      </section>

      <section id="prepare" className="bg-sky py-20 sm:py-28">
        <div className="bz-container">
          <SectionHead title={checklist.title[locale]} lead={checklist.lead[locale]} />
          <Checklist locale={locale} />
        </div>
      </section>
    </BizShell>
  );
}
