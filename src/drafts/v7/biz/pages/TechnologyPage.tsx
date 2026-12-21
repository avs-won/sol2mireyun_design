import { bizHref, type Locale } from "../i18n";
import { marketing, matchCopy, programs, routes, smk } from "../content/technology";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import MatchField from "../components/MatchField";
import SmkSheet from "../components/SmkSheet";
import { SectionHead } from "../components/ui";

const how = {
  title: { ko: "수요 기업을 찾는 방법", en: "How we find buyers" },
  cta: { ko: "우리 기술로 상담하기", en: "Talk about your technology" },
};

export default function TechnologyPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="technology">
      <PageHero locale={locale} page="technology" />

      <section id="marketing" className="bz-container py-20 sm:py-28 lg:py-32">
        <SectionHead title={matchCopy.homeTitle[locale]} lead={matchCopy.homeLead[locale]} />
        <MatchField locale={locale} />
        <h3 className="mt-20 text-[clamp(22px,2.2vw,30px)] font-bold tracking-[-0.04em] sm:mt-28">{how.title[locale]}</h3>
        <ul data-bz-reveal className="mt-6 border-t border-ink">
          {marketing.map((m) => (
            <li key={m.head.ko} className="grid gap-x-10 gap-y-1.5 border-b border-line-strong py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <h4 className="bz-h3">{m.head[locale]}</h4>
              <p className="max-w-[46em] text-[17px] leading-[1.75] text-ink-soft">{m.body[locale]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="smk" className="bg-fog py-20 sm:py-28">
        <div className="bz-container">
          <SectionHead title={smk.title[locale]} lead={smk.lead[locale]} />
          <SmkSheet locale={locale} />
        </div>
      </section>

      <section id="routes" className="bz-container py-20 sm:py-28 lg:py-32">
        <SectionHead title={routes.title[locale]} />
        <ul data-bz-reveal className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {routes.items.map((r) => (
            <li key={r.name.ko} className="border-t-[3px] border-ink pt-5">
              <h3 className="text-[25px] font-bold tracking-[-0.045em]">{r.name[locale]}</h3>
              <p className="mt-2 text-[17px] leading-[1.65] text-ink-soft lg:min-h-[3.3em]">{r.fit[locale]}</p>
              <dl className="mt-5 text-[16px] leading-[1.6]">
                {[
                  [routes.who[locale], r.who[locale]],
                  [routes.gain[locale], r.gain[locale]],
                ].map(([k, v]) => (
                  <div key={k} className="border-t border-line py-3">
                    <dt className="text-[14.5px] text-ink-mute">{k}</dt>
                    <dd className="font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section id="programs" className="bg-ink py-20 text-white sm:py-28">
        <div className="bz-container grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <SectionHead title={programs.title[locale]} lead={programs.lead[locale]} dark className="pb-8" />
            <a href={bizHref(locale, "contact", "form")} className="bz-btn bz-btn-teal">
              {how.cta[locale]}
            </a>
          </div>
          <ul data-bz-reveal className="border-t border-white/30">
            {programs.items.map((p) => (
              <li key={p.name.ko} className="border-b border-white/20 py-6">
                <h3 className="bz-h3">{p.name[locale]}</h3>
                <p className="mt-1.5 text-[17px] leading-[1.75] text-white/75">{p.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </BizShell>
  );
}
