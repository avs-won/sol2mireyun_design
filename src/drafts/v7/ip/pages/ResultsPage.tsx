import { ipHref, ui, type Locale } from "../i18n";
import { nav } from "../content/firm";
import { pageHeads } from "../content/home";
import { caseSlots } from "../content/results";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import ResultsBrowser from "../components/ResultsBrowser";
import { Arrow, PhotoSlot, SectionHead } from "../components/ui";

export default function ResultsPage({ locale }: { locale: Locale }) {
  const head = pageHeads.results[locale];
  const tabs = nav[locale].find((n) => n.page === "results")!.sub!;

  return (
    <IpShell locale={locale} page="results">
      <PageHero
        kicker={head.kicker}
        title={head.title}
        lead={head.lead}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
      />

      <section id="list" className="scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24">
        <div className="ip-container">
          <SectionHead
            kicker={locale === "ko" ? "분야별 실적" : "By field"}
            title={locale === "ko" ? "분류와 기술 분야로\n찾아보세요" : "Browse by category\nand technology field"}
            lead={
              locale === "ko"
                ? "국가 R&D 과제의 IP 컨설팅부터 중소기업 제품의 기술설계까지, 함께한 기술을 분야별로 정리했습니다. 새로운 실적은 계속 더해집니다."
                : "From IP consulting for national R&D to tech design for SME products, organised by field. New work is added continuously."
            }
          />
          <div data-ip-reveal>
            <ResultsBrowser locale={locale} />
          </div>
        </div>
      </section>

      <section id="cases" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-24 sm:py-28 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container">
          <SectionHead
            kicker={locale === "ko" ? "대표 사례" : "Case studies"}
            title={locale === "ko" ? "과정이 보이는\n사례를 준비하고 있습니다" : "Case studies that show\nthe process are on the way"}
            lead={
              locale === "ko"
                ? "고객 동의를 받은 사례부터 문제 · 과정 · 결과를 한 장으로 소개합니다. 아래는 사례가 들어갈 틀입니다."
                : "With client consent, each case will show the issue, process and outcome on one page. Below is the format they will follow."
            }
          />
          <ul className="grid gap-4 lg:grid-cols-3">
            {caseSlots[locale].map((c, i) => (
              <li key={c.label} data-ip-reveal className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-paper">
                <PhotoSlot
                  locale={locale}
                  ratio="3:2"
                  label={locale === "ko" ? `${c.label} 대표 이미지` : `${c.label} — key image`}
                  desc={locale === "ko" ? "제품 · 도면 · 현장 사진 (고객 동의 필요)" : "Product, drawing or on-site photo (with consent)"}
                  className="aspect-[3/2] w-full"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="tabular-nums text-[11.5px] text-forest">CASE {String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1.5 text-[19px] font-extrabold tracking-[-0.035em] text-ink">{c.label}</p>
                  <ol className="mt-5 flex-1 space-y-2">
                    {c.sections.map((s, j) => (
                      <li key={s} className="flex items-center gap-3 text-[14px] text-ink-soft">
                        <span className="tabular-nums flex h-6 w-6 items-center justify-center rounded-full border border-line-strong text-[11px] text-ink-mute">{j + 1}</span>
                        {s}
                        <span className="ml-auto h-px flex-1 border-t border-dashed border-line-strong" aria-hidden="true" />
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 text-[12.5px] font-semibold text-ink-mute">{locale === "ko" ? "준비 중" : "Coming soon"}</p>
                </div>
              </li>
            ))}
          </ul>
          <div data-ip-reveal className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line-strong pt-8">
            <p className="max-w-[52ch] text-[16px] font-bold leading-[1.7] text-ink">
              {locale === "ko"
                ? "비슷한 기술의 출원 · 분쟁을 준비하고 계신가요? 실적이 있는 분야라면 더 빨리 시작할 수 있습니다."
                : "Preparing a filing or dispute in a similar field? Where we have experience, we can start sooner."}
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
