import { bizHref, type Locale } from "../i18n";
import { certCopy, institute, tax } from "../content/growth";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import StampCard from "../components/StampCard";
import TaxTimeline from "../components/TaxTimeline";
import { Icon, SectionHead } from "../components/ui";

const cta = { ko: "연구소기업 상담하기", en: "Ask about founding one" };

export default function GrowthPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="growth">
      <PageHero locale={locale} page="growth" />

      <section id="certification" className="bg-fog py-20 sm:py-28 lg:py-32">
        <div className="bz-container">
          <SectionHead title={certCopy.homeTitle[locale]} lead={certCopy.homeLead[locale]} />
          <StampCard locale={locale} detailed />
        </div>
      </section>

      <section id="research-company" className="bz-container py-20 sm:py-28 lg:py-32">
        <SectionHead title={institute.title[locale]} lead={institute.lead[locale]} />
        <div data-bz-reveal className="grid items-stretch gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0">
          <div className="rounded-md bg-sky p-7 sm:p-10">
            <h3 className="text-[17px] font-bold text-teal-deep">{institute.needLabel[locale]}</h3>
            <ul className="mt-3">
              {institute.needs.map((n) => (
                <li key={n.head.ko} className="border-b border-line-strong/70 py-5 last:border-0 last:pb-0">
                  <p className="text-[22px] font-bold tracking-[-0.04em]">{n.head[locale]}</p>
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
                  <p className="text-[22px] font-bold tracking-[-0.04em]">{n.head[locale]}</p>
                  <p className="mt-1 text-[16.5px] leading-[1.7] text-white/75">{n.body[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="tax" className="bz-container scroll-mt-16 pb-20 sm:pb-28 lg:pb-32">
        <SectionHead title={tax.title[locale]} />
        <TaxTimeline locale={locale} />
        <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-ink mt-9">
          {cta[locale]}
        </a>
      </section>
    </BizShell>
  );
}
