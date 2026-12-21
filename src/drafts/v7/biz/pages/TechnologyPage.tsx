import { bizHref, type Locale } from "../i18n";
import { brokerage, marketing, marketingTitle, matchCopy, programs, routes, smk, strategy } from "../content/technology";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import MatchField from "../components/MatchField";
import SmkSheet from "../components/SmkSheet";
import ServiceBlock, { ServiceHead } from "../components/ServiceBlock";

const cta = { ko: "기술거래 상담 신청", en: "Contact us" };

export default function TechnologyPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="technology">
      <PageHero locale={locale} page="technology" />

      <ServiceBlock locale={locale} service={brokerage} />

      <section id="marketing" className="bg-fog py-16 sm:py-20 lg:py-24">
        <div className="bz-container">
          <ServiceHead title={matchCopy.title[locale]} lead={matchCopy.lead[locale]} />
          <h3 className="mt-12 text-[16px] font-bold text-teal-deep">{marketingTitle[locale]}</h3>
          <ul data-bz-reveal className="mt-3 border-t-2 border-ink">
            {marketing.map((m) => (
              <li key={m.head.ko} className="grid gap-x-10 gap-y-1 border-b border-line-strong py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <h4 className="text-[19px] font-bold leading-[1.5] tracking-[-0.035em]">{m.head[locale]}</h4>
                <p className="max-w-[46em] text-[17px] leading-[1.75] text-ink-soft">{m.body[locale]}</p>
              </li>
            ))}
          </ul>
          <h3 className="mb-5 mt-16 text-[16px] font-bold text-teal-deep">{matchCopy.exampleTitle[locale]}</h3>
          <MatchField locale={locale} />
        </div>
      </section>

      <section id="smk" className="py-16 sm:py-20 lg:py-24">
        <div className="bz-container">
          <ServiceHead title={smk.title[locale]} lead={smk.lead[locale]} className="pb-10" />
          <SmkSheet locale={locale} />
        </div>
      </section>

      <ServiceBlock locale={locale} service={strategy} tint>
        <h3 className="mt-16 text-[21px] font-bold tracking-[-0.035em]">{routes.title[locale]}</h3>
        <div data-bz-reveal className="bz-hscroll mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-t-2 border-ink text-left text-[16.5px] leading-[1.6]">
            <thead>
              <tr className="border-b border-line-strong text-[15px] text-ink-mute">
                <th scope="col" className="w-[150px] py-3.5 pr-4 font-normal">
                  <span className="sr-only">{routes.title[locale]}</span>
                </th>
                {[routes.fit, routes.who, routes.gain].map((h) => (
                  <th key={h.ko} scope="col" className="py-3.5 pr-4 font-normal">
                    {h[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {routes.items.map((r) => (
                <tr key={r.name.ko} className="border-b border-line-strong/70 align-top">
                  <th scope="row" className="py-4 pr-4 text-[18px] font-bold tracking-[-0.03em]">
                    {r.name[locale]}
                  </th>
                  <td className="py-4 pr-4">{r.fit[locale]}</td>
                  <td className="py-4 pr-4 text-ink-soft">{r.who[locale]}</td>
                  <td className="py-4 pr-4 text-ink-soft">{r.gain[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ServiceBlock>

      <section id="university" className="bg-ink py-16 text-white sm:py-24">
        <div className="bz-container grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <ServiceHead title={programs.title[locale]} lead={programs.lead[locale]} dark className="pb-8" />
            <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-teal">
              {cta[locale]}
            </a>
          </div>
          <ul data-bz-reveal className="border-t border-white/30">
            {programs.items.map((p) => (
              <li key={p.name.ko} className="border-b border-white/20 py-5">
                <h3 className="text-[20px] font-bold leading-[1.5] tracking-[-0.035em]">{p.name[locale]}</h3>
                <p className="mt-1 text-[16.5px] leading-[1.75] text-white/75">{p.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </BizShell>
  );
}
