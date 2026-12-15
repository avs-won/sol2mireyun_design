import { groupHref, ipHref, ui, type Locale } from "../i18n";
import { nav } from "../content/firm";
import { pageHeads } from "../content/home";
import { disputes, practiceBlocks } from "../content/practice";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import MapLens from "../components/MapLens";
import GradeBoard from "../components/GradeBoard";
import { Arrow, Picto, SectionHead, type PictoName } from "../components/ui";

const researchIcons: PictoName[] = ["globe", "search", "graph"];
const trendIcons: PictoName[] = ["scale", "clock", "atom"];
const uniIcons: PictoName[] = ["clock", "school", "doc", "examiner", "layers", "badge"];

export default function PracticePage({ locale }: { locale: Locale }) {
  const head = pageHeads.practice[locale];
  const b = practiceBlocks(locale);
  const tabs = nav[locale].find((n) => n.page === "practice")!.sub!;

  return (
    <IpShell locale={locale} page="practice">
      <PageHero
        kicker={head.kicker}
        title={head.title}
        lead={head.lead}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
      />

      {/* 선행기술조사 · 특허맵 */}
      <section id="research" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-28">
        <div className="ip-container">
          <SectionHead kicker={b.research.nav} title={b.research.title} lead={b.research.lead} />
          <ol className="grid gap-3 md:grid-cols-3">
            {b.research.items.map((it, i) => (
              <li key={it.title} data-ip-reveal className="rounded-[22px] border border-line bg-paper p-7 sm:p-8">
                <span className="text-forest">
                  <Picto name={researchIcons[i]} size={36} draw />
                </span>
                <p className="mt-8 text-[19px] font-extrabold leading-snug tracking-[-0.035em] text-ink">{it.title}</p>
                <p className="mt-3 text-[15px] leading-[1.8] text-ink-soft">{it.body}</p>
              </li>
            ))}
          </ol>
          <div data-ip-reveal className="mt-10">
            <MapLens locale={locale} />
          </div>
        </div>
      </section>

      {/* 출원 · 명세서 */}
      <section id="filing" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-24 sm:py-28 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container">
          <SectionHead kicker={b.filing.nav} title={b.filing.title} lead={b.filing.lead} />
          <div className="grid gap-3 md:grid-cols-2">
            {b.filing.items.map((it) => (
              <div key={it.title} data-ip-reveal className="rounded-[24px] border border-line bg-paper p-7 sm:p-8">
                <p className="text-[19px] font-extrabold tracking-[-0.035em] text-ink">
                  {it.title}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {it.points?.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] leading-[1.7] text-ink-soft">
                      <span className="mt-[5px] text-forest">
                        <Picto name="check" size={16} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {b.filing.chips && (
            <div data-ip-reveal className="mt-10 border-t border-line-strong pt-7">
              <p className="text-[14px] font-bold text-ink">{b.filing.chips.label}</p>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {b.filing.chips.items.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 rounded-full border border-line bg-paper px-4 py-3.5 text-[14px] font-bold text-ink-soft">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 등급별 관리 */}
      <section id="grades" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-28">
        <div className="ip-container">
          <SectionHead kicker={b.grades.nav} title={b.grades.title} lead={b.grades.lead} />
          <div data-ip-reveal>
            <GradeBoard block={b.grades} />
          </div>
          {b.grades.note && (
            <p data-ip-reveal className="mt-6 flex gap-3 text-[14.5px] leading-[1.7] text-ink-mute">
              <span className="text-forest">※</span>
              {b.grades.note}
            </p>
          )}
        </div>
      </section>

      {/* 심사 트렌드 · 분쟁 */}
      <section id="trends" className="scroll-mt-[calc(var(--header-h)+64px)] bg-night py-24 text-white sm:mx-4 sm:rounded-[36px] sm:py-28">
        <div className="ip-container">
          <SectionHead kicker={b.trends.nav} title={b.trends.title} lead={b.trends.lead} tone="dark" />
          <ol className="grid gap-3 md:grid-cols-3">
            {b.trends.items.map((it, i) => (
              <li key={it.title} data-ip-reveal className="rounded-[22px] bg-white/[0.05] p-7 sm:p-8">
                <span className="text-mint">
                  <Picto name={trendIcons[i]} size={34} draw />
                </span>
                <p className="mt-8 text-[19px] font-extrabold leading-snug tracking-[-0.035em]">{it.title}</p>
                <p className="mt-3 text-[15px] leading-[1.8] text-white/65">{it.body}</p>
              </li>
            ))}
          </ol>
          <p data-ip-reveal className="mt-16 text-[13px] font-bold text-mint">
            {locale === "ko" ? "출원 · 분쟁 대응" : "Filing & disputes"}
          </p>
          <ul className="mt-5 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {disputes[locale].map((d) => (
              <li key={d.title} data-ip-reveal className="border-t border-white/20 pt-5">
                <span className="text-mint">
                  <Picto name={d.icon} size={26} />
                </span>
                <p className="mt-4 text-[17px] font-extrabold tracking-[-0.03em]">{d.title}</p>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-white/62">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 대학 · 연구기관 */}
      <section id="university" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-28">
        <div className="ip-container">
          <SectionHead kicker={b.university.nav} title={b.university.title} lead={b.university.lead} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {b.university.items.map((it, i) => (
              <li key={it.title} data-ip-reveal className="rounded-[24px] border border-line p-7 transition-colors hover:border-forest">
                <span className="inline-flex h-12 w-12 items-center justify-center bg-mint-soft text-forest">
                  <Picto name={uniIcons[i]} size={24} />
                </span>
                <p className="mt-6 text-[18px] font-extrabold tracking-[-0.035em] text-ink">{it.title}</p>
                <p className="mt-2.5 text-[14.5px] leading-[1.75] text-ink-soft">{it.body}</p>
              </li>
            ))}
          </ul>

          <div data-ip-reveal className="mt-14 grid gap-6 rounded-[28px] border border-forest/40 bg-mist p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-[20px] font-extrabold tracking-[-0.04em] text-ink">
                {locale === "ko" ? "기술이전 · IP 금융 · 연구소기업 설립은 그룹이 이어서 맡습니다" : "Licensing, IP finance and spin-offs continue within our group"}
              </p>
              <p className="mt-2 text-[15px] leading-[1.75] text-ink-soft">
                {locale === "ko"
                  ? "등록된 권리가 실제 자금과 사업으로 이어지도록 ㈜솔투미래연이 기술이전 자금 로드맵, IP 금융, 연구소기업 설립을 지원합니다."
                  : "SOL2 MIREYUN supports technology transfer funding roadmaps, IP finance and research-institute companies so rights turn into capital and business."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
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
