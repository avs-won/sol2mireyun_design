import { groupHref, ipHref, ui, type Locale } from "../i18n";
import { nav } from "../content/firm";
import { homeCopy, pageHeads } from "../content/home";
import { disputes, grades, marks, overseas, patents, research, university } from "../content/practice";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import MapLens from "../components/MapLens";
import GradeBoard from "../components/GradeBoard";
import { Arrow, Picto, SectionHead, WorkPanel } from "../components/ui";

const SECTION = "scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24";
const STAGE = `${SECTION} bg-mist sm:mx-4 sm:rounded-[40px]`;

export default function PracticePage({ locale }: { locale: Locale }) {
  const head = pageHeads.practice[locale];
  const p = patents[locale];
  const m = marks[locale];
  const o = overseas[locale];
  const d = disputes[locale];
  const r = research[locale];
  const g = grades[locale];
  const u = university[locale];
  const biz = homeCopy[locale].bizTile;

  return (
    <IpShell locale={locale} page="practice">
      <PageHero locale={locale} title={head.title} lead={head.lead} tabs={nav[locale].find((n) => n.page === "practice")!.sub} />

      <section id="patents" className={SECTION}>
        <div className="ip-container">
          <SectionHead title={p.title} lead={p.lead} />
          <WorkPanel rows={p.work} />
          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            <div data-ip-reveal className="rounded-[28px] bg-forest p-7 text-white sm:p-10">
              <h3 className="text-[19px] font-extrabold tracking-[-0.035em]">{p.checkTitle}</h3>
              <ul className="mt-5 space-y-4">
                {p.checks.map((c) => (
                  <li key={c} className="flex gap-3 text-[16px] leading-[1.7] text-white/85">
                    <span className="mt-1 text-mint">
                      <Picto name="check" size={18} />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div data-ip-reveal className="rounded-[28px] bg-mist p-7 sm:p-10">
              <h3 className="text-[19px] font-extrabold tracking-[-0.035em] text-ink">{p.techTitle}</h3>
              <dl className="mt-5 space-y-4 text-[16px] leading-[1.7]">
                {p.tech.map((t) => (
                  <div key={t.head}>
                    <dt className="font-bold text-ink">{t.head}</dt>
                    <dd className="text-ink-soft">{t.body}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 border-t border-line-strong pt-5 text-[15px] leading-[1.8] text-ink-mute">
                <b className="mr-2 text-ink">{p.chipsTitle}</b>
                {p.chips.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="trademarks" className={STAGE}>
        <div className="ip-container">
          <SectionHead title={m.title} lead={m.lead} />
          <div className="grid gap-3 lg:grid-cols-3">
            {m.groups.map((x) => (
              <div key={x.name} data-ip-reveal className="rounded-[28px] border border-line bg-paper p-7 sm:p-9">
                <h3 className="text-[22px] font-extrabold tracking-[-0.045em] text-forest">{x.name}</h3>
                <ul className="mt-4">
                  {x.items.map((it) => (
                    <li key={it} className="border-t border-line py-3.5 text-[16.5px] leading-[1.6] text-ink">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div data-ip-reveal className="flex flex-col rounded-[28px] bg-night p-7 text-white sm:p-9">
              <h3 className="text-[19px] font-extrabold tracking-[-0.035em]">{m.termTitle}</h3>
              <dl className="mt-4">
                {m.terms.map((t) => (
                  <div key={t.k} className="flex flex-wrap justify-between gap-x-4 border-t border-white/16 py-3.5 text-[16.5px] leading-[1.6]">
                    <dt className="font-bold text-mint">{t.k}</dt>
                    <dd>{t.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-auto pt-4 text-[14.5px] leading-[1.65] text-white/60">{m.termNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="overseas" className={SECTION}>
        <div className="ip-container">
          <SectionHead title={o.title} lead={o.lead} />
          <div data-ip-reveal className="overflow-hidden rounded-[28px] border border-line">
            <table className="w-full text-left text-[16px] leading-[1.7] max-md:block">
              <thead className="bg-mist text-[15px] max-md:sr-only">
                <tr>
                  {o.cols.map((c) => (
                    <th key={c} scope="col" className="px-6 py-4 font-bold text-ink lg:px-10">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-md:block">
                {o.rows.map(([a, b, c]) => (
                  <tr key={a} className="border-t border-line align-top max-md:block max-md:px-6 max-md:py-5 max-md:first:border-t-0">
                    <th scope="row" className="w-[24%] text-[18px] font-extrabold tracking-[-0.035em] text-ink max-md:block max-md:w-auto md:px-6 md:py-6 lg:px-10">
                      {a}
                    </th>
                    <td className="w-[30%] text-ink max-md:mt-1 max-md:block max-md:w-auto md:px-6 md:py-6 lg:px-10">{b}</td>
                    <td className="text-ink-soft max-md:block md:px-6 md:py-6 lg:px-10">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-[15px] text-ink-mute">{o.note}</p>
        </div>
      </section>

      <section id="disputes" className="scroll-mt-[calc(var(--header-h)+64px)] bg-night py-20 text-white sm:mx-4 sm:rounded-[40px] sm:py-24">
        <div className="ip-container">
          <SectionHead title={d.title} lead={d.lead} tone="dark" />
          <WorkPanel rows={d.items} tone="dark" />
        </div>
      </section>

      <section id="research" className={SECTION}>
        <div className="ip-container">
          <SectionHead title={r.title} lead={r.lead} />
          <WorkPanel rows={r.work} />
          <div data-ip-reveal className="mt-14">
            <MapLens locale={locale} />
          </div>
        </div>
      </section>

      <section id="portfolio" className={STAGE}>
        <div className="ip-container">
          <SectionHead title={g.title} lead={g.lead} />
          <div data-ip-reveal>
            <GradeBoard block={g.block} />
          </div>
          {g.block.note && <p className="mt-5 text-[15px] leading-[1.7] text-ink-mute">{g.block.note}</p>}
        </div>
      </section>

      <section id="university" className={SECTION}>
        <div className="ip-container">
          <SectionHead title={u.title} lead={u.lead} />
          <WorkPanel rows={u.items} />
          <div data-ip-reveal className="mt-3 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-mist p-7 sm:px-10">
            <p className="text-[17px] leading-[1.7] text-ink-soft">
              <b className="mr-2 text-ink">{biz.title}</b>
              {biz.body}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={groupHref(locale, "biz")} target="_blank" rel="noopener noreferrer" className="ip-btn ip-btn-ghost">
                {locale === "ko" ? "㈜솔투미래연" : "SOL2 MIREYUN"} <span aria-hidden="true">↗</span>
              </a>
              <a href={ipHref(locale, "contact", "form")} className="ip-btn ip-btn-forest">
                {ui[locale].consult} <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </IpShell>
  );
}
