import { contact } from "@/content/site";
import { groupHref, ipHref, type Locale } from "../i18n";
import { homeCopy } from "../content/home";
import { attorney, location } from "../content/firm";
import { faq } from "../content/faq";
import { featured, fields } from "../content/results";
import IpShell from "../components/IpShell";
import HeroStage from "../components/HeroStage";
import PracticeRail from "../components/PracticeRail";
import FilingFlow from "../components/FilingFlow";
import Faq from "../components/Faq";
import { Arrow, Picto, PhotoSlot, SectionHead, type PictoName } from "../components/ui";

const tileIcon: PictoName[] = ["pen", "badge", "globe", "scale", "search", "layers", "school"];

export default function HomePage({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const a = attorney[locale];
  const L = location.labels;

  return (
    <IpShell locale={locale} page="home">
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

      {/* 사무소 소개 문장 (스크롤에 따라 어절이 진해진다) */}
      <section className="py-24 sm:py-32">
        <div className="ip-container text-center">
          <p data-ip-words className="mx-auto max-w-[34ch] text-[clamp(23px,2.7vw,40px)] font-extrabold leading-[1.5] tracking-[-0.045em] text-ink">
            {t.statement.split(" ").map((w, i) => (
              <span key={i} data-ip-word className="inline-block whitespace-pre">
                {w}{" "}
              </span>
            ))}
          </p>
          <a data-ip-reveal href={ipHref(locale, "about")} className="ip-btn ip-btn-ghost mt-10">
            {t.statementLink} <Arrow />
          </a>
        </div>
      </section>

      {/* 업무 분야 (가로로 흐르는 카드) */}
      <PracticeRail
        title={t.practiceTitle}
        lead={t.practiceLead}
        tiles={t.practiceTiles.map((tile, i) => ({ title: tile.title, body: tile.body, href: ipHref(locale, "practice", tile.hash), icon: tileIcon[i] }))}
        extra={{ ...t.bizTile, href: groupHref(locale, "biz") }}
      />

      {/* 특허 출원 절차 */}
      <section className="relative mt-6 overflow-hidden bg-night py-24 text-white sm:mx-4 sm:rounded-[40px] sm:py-28">
        <div className="ip-container">
          <SectionHead title={t.flowTitle} lead={t.flowLead} tone="dark" />
          <FilingFlow locale={locale} />
        </div>
      </section>

      {/* 주요 수행 실적 */}
      <section className="py-24 sm:py-28">
        <div className="ip-container">
          <SectionHead
            title={t.resultsTitle}
            aside={
              <a href={ipHref(locale, "results")} className="ip-link text-[15.5px] text-forest">
                {t.resultsLink} <Arrow />
              </a>
            }
          />
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((r) => (
              <li key={r.ko} data-ip-reveal className="flex min-h-[176px] flex-col justify-between gap-6 rounded-[24px] bg-mist p-6 sm:p-7">
                <p className="text-[18px] font-extrabold leading-[1.5] tracking-[-0.035em] text-ink">{r[locale]}</p>
                <p className="text-[14.5px] font-bold text-forest">{fields[r.field][locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 대표 변리사 */}
      <section className="bg-mist py-24 sm:mx-4 sm:rounded-[40px] sm:py-28">
        <div className="ip-container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-ip-reveal className="lg:col-span-4">
            <PhotoSlot
              locale={locale}
              ratio="4:5"
              label={locale === "ko" ? "대표 변리사 프로필 사진" : "Managing attorney portrait"}
              desc={locale === "ko" ? "밝은 단색 배경, 상반신, 정장" : "Plain light backdrop, half-length, business attire"}
              className="aspect-[4/5] w-full max-w-[420px]"
            />
          </div>
          <div className="lg:col-span-8 lg:pt-4">
            <h2 className="text-[17px] font-bold text-forest">{t.attorneyTitle}</h2>
            <p data-ip-reveal className="mt-2 text-[clamp(30px,3.4vw,46px)] font-extrabold tracking-[-0.05em] text-ink">
              {a.name}
            </p>
            <p data-ip-reveal className="mt-4 max-w-[52ch] text-[18px] leading-[1.8] text-ink-soft">
              {a.statement}
            </p>
            <p data-ip-reveal className="mt-4 text-[16px] font-bold text-ink">{a.licenses.join(", ")}</p>
            <dl className="mt-9 border-t border-line-strong">
              {a.timeline.map((s) => (
                <div key={s.period} data-ip-reveal className="grid gap-x-8 gap-y-1 border-b border-line-strong/70 py-5 sm:grid-cols-[130px_1fr]">
                  <dt className="tabular-nums text-[16px] font-bold text-forest">{s.period}</dt>
                  <dd>
                    <span className="block text-[17.5px] font-extrabold leading-snug tracking-[-0.03em] text-ink">{s.title}</span>
                    <span className="mt-1 block text-[15.5px] leading-[1.65] text-ink-mute">{s.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <a data-ip-reveal href={ipHref(locale, "about", "attorney")} className="ip-link mt-8 text-[15.5px] text-forest">
              {t.attorneyLink} <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 · 상담 안내 */}
      <section className="py-24 sm:py-28">
        <div className="ip-container grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <SectionHead
              title={faq[locale].title}
              aside={
                <a href={ipHref(locale, "contact", "faq")} className="ip-link text-[15.5px] text-forest">
                  {faq[locale].all} <Arrow />
                </a>
              }
            />
            <Faq locale={locale} limit={4} />
          </div>
          <div data-ip-reveal className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-[28px] bg-forest p-8 text-white sm:p-10">
              <h2 className="text-[clamp(24px,2.1vw,30px)] font-extrabold tracking-[-0.045em]">{t.contactTitle}</h2>
              <p className="mt-3 text-[16px] leading-[1.8] text-white/75">{t.contactBody}</p>
              <dl className="mb-10 mt-8 space-y-3 border-t border-white/20 pt-6 text-[16px]">
                <div className="flex gap-4">
                  <dt className="w-14 shrink-0 text-white/60">{L.phone[locale]}</dt>
                  <dd className="tabular-nums font-bold">{contact.masked ? contact.phone : <a href={contact.phoneHref}>{contact.phone}</a>}</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-14 shrink-0 text-white/60">{L.email[locale]}</dt>
                  <dd className="break-all font-bold">{contact.masked ? contact.email : <a href={contact.emailHref}>{contact.email}</a>}</dd>
                </div>
              </dl>
              <a href={ipHref(locale, "contact", "form")} className="ip-btn ip-btn-light mt-auto self-start">
                <Picto name="pen" size={18} /> {t.heroCta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </IpShell>
  );
}
