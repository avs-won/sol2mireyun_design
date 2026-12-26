import { bizHref, groupHref, type Locale } from "../i18n";
import { financeServices, patentGuide, transfer, type FundRef, type PatentCase } from "../content/funding";
import { Icon, MoreLink, SectionHead } from "./ui";

/** 권리가 확정될수록 머리 색이 진해진다: 없음(하늘) → 출원 중(파랑) → 등록(남색) */
const HEAD: Record<PatentCase["id"], { bg: string; sub: string }> = {
  granted: { bg: "bg-ink text-white", sub: "text-white/85" },
  pending: { bg: "bg-step-3 text-white", sub: "text-white/90" },
  none: { bg: "bg-teal-soft text-ink", sub: "text-ink-soft" },
};

const fundName = (ref: FundRef, locale: Locale) => (ref === "transfer" ? transfer.title : financeServices.find((s) => s.id === ref)!.name)[locale];

/** 특허 보유 현황별 자금 안내 — 등록 · 출원 중 · 없음 세 칸. 넓은 화면에서는 칸끼리 줄 높이를 맞춰 옆으로 비교한다 */
export default function PatentGuide({ locale }: { locale: Locale }) {
  return (
    <section id="patent-status" className="bg-fog py-20 sm:py-28">
      <div className="bz-container">
        <SectionHead title={patentGuide.title[locale]} lead={patentGuide.lead[locale]} />
        <ul className="grid gap-4 lg:grid-cols-3 lg:grid-rows-[repeat(3,auto)] lg:gap-y-0">
          {patentGuide.cases.map((c) => (
            <li key={c.id} data-bz-reveal className="overflow-hidden rounded-md bg-paper lg:row-span-3 lg:grid lg:grid-rows-subgrid">
              <div className={`px-6 py-6 sm:px-7 lg:px-5 xl:px-7 sm:py-7 ${HEAD[c.id].bg}`}>
                <h3 className="text-[24px] font-bold leading-[1.35] tracking-[-0.045em]">{c.name[locale]}</h3>
                <p className={`mt-2 text-[16.5px] leading-[1.7] ${HEAD[c.id].sub}`}>{c.body[locale]}</p>
              </div>
              <div className="px-6 pt-7 sm:px-7 lg:px-5 xl:px-7">
                <h4 className="text-[16px] font-bold text-teal-deep">{patentGuide.fundsLabel[locale]}</h4>
                <ul className="mt-2">
                  {c.funds.map((f) => (
                    <li key={f.ref} className="border-b border-line py-4">
                      <a href={`#${f.ref}`} className="bz-link text-[18px] leading-[1.45] lg:text-[17px] xl:text-[18px] tracking-[-0.03em]">
                        {fundName(f.ref, locale)}
                        <Icon name="arrow" size={16} className="bz-arrow-x text-teal-deep" />
                      </a>
                      <p className="mt-0.5 text-[16px] leading-[1.65] text-ink-soft">{f.note[locale]}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 pb-8 pt-7 sm:px-7 lg:px-5 xl:px-7">
                <h4 className="text-[16px] font-bold text-teal-deep">{c.stepsLabel[locale]}</h4>
                <ul className="mt-3 space-y-2.5 text-[16.5px] leading-[1.6]">
                  {c.steps.map((s) => (
                    <li key={s.text.ko} className="flex items-start gap-2.5">
                      <Icon name="check" size={18} className="mt-1 text-teal-deep" />
                      <StepText locale={locale} step={s} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div data-bz-reveal className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
          <p className="max-w-[46em] text-[16px] leading-[1.7] text-ink-soft">{patentGuide.note[locale]}</p>
          <MoreLink href={bizHref(locale, "contact", "diagnosis")}>{patentGuide.check[locale]}</MoreLink>
        </div>
      </div>
    </section>
  );
}

/** 권리 확보 방법은 실제로 맡는 곳으로 잇는다: 양수 · 실시권 → 기술이전 중개, 신규 출원 → 특허법률사무소(새 탭) */
function StepText({ locale, step }: { locale: Locale; step: PatentCase["steps"][number] }) {
  const text = step.text[locale];
  if (step.to === "brokerage")
    return (
      <a href={bizHref(locale, "technology", "brokerage")} className="bz-link">
        {text}
        <Icon name="arrow" size={16} className="bz-arrow-x text-teal-deep" />
      </a>
    );
  if (step.to === "ip")
    return (
      <span>
        <a href={groupHref(locale, "ip")} target="_blank" rel="noopener noreferrer" className="bz-link">
          {text}
          <Icon name="out" size={16} className="bz-arrow text-teal-deep" />
          <span className="sr-only">{locale === "ko" ? "(새 탭)" : "(opens in a new tab)"}</span>
        </a>
        <span className="block text-[15.5px] text-ink-soft">{locale === "ko" ? "국제특허법률사무소 미래연 진행" : "Handled by Mireyun Patent & Law"}</span>
      </span>
    );
  return <span>{text}</span>;
}
