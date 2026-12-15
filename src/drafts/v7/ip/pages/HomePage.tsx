import { groupHref, ipHref, type Locale } from "../i18n";
import { homeCopy } from "../content/home";
import { attorney, notices } from "../content/firm";
import { practiceBlocks } from "../content/practice";
import { fields } from "../content/results";
import IpShell from "../components/IpShell";
import HeroStage from "../components/HeroStage";
import PracticeRail from "../components/PracticeRail";
import FilingFlow from "../components/FilingFlow";
import Diagnosis from "../components/Diagnosis";
import { Arrow, Emph, Lines, Picto, PhotoSlot, SectionHead, type PictoName } from "../components/ui";

const pillarIcon: Record<string, PictoName> = { examiner: "examiner", data: "data", relay: "relay" };
const tileIcon: PictoName[] = ["search", "pen", "layers", "shield", "school"];

export default function HomePage({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const a = attorney[locale];
  const strategic = practiceBlocks(locale).filing.chips?.items ?? [];
  const fieldNames = Object.values(fields).map((f) => f[locale]);

  return (
    <IpShell locale={locale} page="home">
      {/* ───────── 히어로 (둥근 무대 · 아이디어 빛) ───────── */}
      <HeroStage
        kicker={t.heroKicker}
        title={t.heroTitle}
        lead={t.heroLead}
        cta={t.heroCta}
        ctaHref={ipHref(locale, "contact", "form")}
        cta2={t.heroCta2}
        cta2Href={ipHref(locale, "practice")}
        stages={t.heroStages}
        trackLabel={t.heroVisualLabel}
      />

      {/* ───────── 한 문장 ───────── */}
      <section className="py-24 sm:py-32">
        <div className="ip-container">
          <p data-ip-words className="mx-auto max-w-[30ch] text-center text-[clamp(26px,3.3vw,48px)] font-extrabold leading-[1.38] tracking-[-0.045em] text-ink">
            {t.statement.split(" ").map((w, i) => (
              <span key={i} data-ip-word className="inline-block whitespace-pre">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ───────── 왜 미래연 ───────── */}
      <section className="bg-mist py-24 sm:py-28 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container">
          <SectionHead kicker={t.pillarsKicker} title={t.pillarsTitle} />
          <ol className="grid gap-3 md:grid-cols-3">
            {t.pillars.map((p) => (
              <li key={p.title} data-ip-reveal className="flex flex-col rounded-[22px] border border-line bg-paper p-7 sm:p-9">
                <div>
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-mint-soft text-forest">
                    <Picto name={pillarIcon[p.icon]} size={32} draw />
                  </span>
                </div>
                <p className="mt-10 text-[21px] font-extrabold leading-snug tracking-[-0.04em] text-ink">{p.title}</p>
                <p className="mt-3 text-[15px] leading-[1.8] text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 업무 분야 (가로로 흐르는 카드) ───────── */}
      <PracticeRail
        kicker={t.practiceKicker}
        title={t.practiceTitle}
        lead={t.practiceLead}
        tiles={t.practiceTiles.map((tile, i) => ({ title: tile.title, body: tile.body, href: ipHref(locale, "practice", tile.hash), icon: tileIcon[i] }))}
        extra={{ ...t.bizTile, href: groupHref(locale, "biz") }}
      />

      {/* ───────── 출원 절차 (어두운 면) ───────── */}
      <section className="relative overflow-hidden bg-night py-24 text-white sm:mx-4 sm:rounded-[40px] sm:py-32">
        <div className="ip-container">
          <SectionHead kicker={t.flowKicker} title={t.flowTitle} lead={t.flowLead} tone="dark" />
          <FilingFlow locale={locale} />
        </div>
      </section>

      {/* ───────── 특허 사전진단 ───────── */}
      <section id="diagnosis" className="py-24 sm:py-28">
        <div className="ip-container grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p data-ip-reveal className="ip-kicker">
              {t.diagKicker}
            </p>
            <h2 className="ip-h2 mt-4 text-ink">
              <Lines text={t.diagTitle} />
            </h2>
            <p data-ip-reveal className="mt-6 max-w-[42ch] text-[16.5px] leading-[1.8] text-ink-soft">
              {t.diagLead}
            </p>
            <ul data-ip-reveal className="mt-8 space-y-2.5 border-t border-line pt-6">
              {notices[locale].map((n) => (
                <li key={n} className="flex gap-3 text-[13.5px] leading-[1.7] text-ink-mute">
                  <span className="mt-[9px] h-1 w-1 shrink-0 bg-forest" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div data-ip-reveal className="lg:col-span-7">
            <Diagnosis locale={locale} />
          </div>
        </div>
      </section>

      {/* ───────── 기술 분야 띠 ───────── */}
      <section className="bg-mist py-24 sm:py-28 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container">
          <SectionHead
            kicker={t.fieldsKicker}
            title={t.fieldsTitle}
            lead={t.fieldsLead}
            aside={
              <a href={ipHref(locale, "results")} className="ip-link mt-5 text-[15px] text-forest">
                {t.fieldsLink} <Arrow />
              </a>
            }
          />
        </div>
        <div className="ip-container">
          <div data-ip-reveal className="grid gap-8 border-t border-line-strong pt-8 lg:grid-cols-12 lg:gap-10">
            <p className="text-[15px] font-extrabold text-ink lg:col-span-3">{t.strategicLabel}</p>
            <ul className="flex flex-wrap gap-2 lg:col-span-9">
              {strategic.map((w) => (
                <li key={w} className="rounded-full border border-forest/25 bg-paper px-4 py-2.5 text-[15px] font-bold tracking-[-0.03em] text-forest">
                  {w}
                </li>
              ))}
            </ul>
            <p className="text-[15px] font-extrabold text-ink lg:col-span-3">{t.fieldsLabel}</p>
            <ul className="flex flex-wrap gap-2 lg:col-span-9">
              {fieldNames.map((w) => (
                <li key={w} className="rounded-full border border-line-strong px-4 py-2.5 text-[15px] font-semibold tracking-[-0.03em] text-ink-soft">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── 대표 변리사 ───────── */}
      <section className="py-24 sm:py-28">
        <div className="ip-container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-ip-reveal className="lg:col-span-4">
            <PhotoSlot
              locale={locale}
              ratio="4:5"
              label={locale === "ko" ? "대표 변리사 프로필 사진" : "Managing attorney portrait"}
              desc={locale === "ko" ? "밝은 단색 배경, 상반신, 정장 · 자연스러운 표정" : "Plain light backdrop, half-length, business attire"}
              className="aspect-[4/5] w-full max-w-[420px]"
            />
          </div>
          <div className="lg:col-span-8 lg:pt-4">
            <p data-ip-reveal className="ip-kicker">
              {t.attorneyKicker}
            </p>
            <p data-ip-reveal className="mt-5 text-[clamp(30px,3.4vw,46px)] font-extrabold tracking-[-0.05em] text-ink">
              {a.name} <span className="text-[0.5em] font-bold text-ink-mute">{a.role}</span>
            </p>
            <p data-ip-reveal className="mt-5 max-w-[50ch] text-[18px] leading-[1.8] text-ink-soft">
              <Emph text={a.statement} />
            </p>
            <ul data-ip-reveal className="mt-7 flex flex-wrap gap-1.5">
              {a.licenses.map((l) => (
                <li key={l} className="rounded-full border border-forest/30 px-3 py-1.5 text-[13.5px] font-bold text-forest">
                  {l}
                </li>
              ))}
            </ul>
            <ol className="mt-10 grid gap-3 sm:grid-cols-3">
              {a.timeline.map((s) => (
                <li key={s.period} data-ip-reveal className="rounded-[22px] border border-line bg-paper p-5">
                  <p className="tabular-nums text-[12px] font-medium text-forest">{s.period}</p>
                  <p className="mt-2 text-[15.5px] font-extrabold leading-snug tracking-[-0.03em] text-ink">{s.title}</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-mute">{s.detail}</p>
                </li>
              ))}
            </ol>
            <a data-ip-reveal href={ipHref(locale, "about", "attorney")} className="ip-link mt-8 text-[15px] text-forest">
              {t.attorneyLink} <Arrow />
            </a>
          </div>
        </div>
      </section>

    </IpShell>
  );
}
