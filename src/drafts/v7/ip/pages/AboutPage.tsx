import { contact } from "@/content/site";
import { groupHref, ui, type Locale } from "../i18n";
import { attorney, credentials, location, nav, overview, team } from "../content/firm";
import { homeCopy, pageHeads } from "../content/home";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import { addressFor } from "../components/Footer";
import { Lines, Picto, PhotoSlot, SectionHead } from "../components/ui";

export default function AboutPage({ locale }: { locale: Locale }) {
  const head = pageHeads.about[locale];
  const ov = overview[locale];
  const a = attorney[locale];
  const tm = team[locale];
  const L = location.labels;
  const trackColor = { engineering: "bg-mint", examiner: "bg-forest", attorney: "bg-brass" } as const;

  return (
    <IpShell locale={locale} page="about">
      <PageHero locale={locale} title={head.title} lead={head.lead} tabs={nav[locale].find((n) => n.page === "about")!.sub} />

      {/* 사무소 개요 */}
      <section id="overview" className="scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24">
        <div className="ip-container grid gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-[17px] font-bold text-forest">{ov.title}</h2>
            <p className="mt-4 text-[clamp(28px,3.2vw,46px)] font-extrabold leading-[1.3] tracking-[-0.05em] text-ink">
              <Lines text={ov.motto} />
            </p>
          </div>
          <div className="space-y-5 lg:col-span-6 lg:pt-10">
            {ov.body.map((p) => (
              <p key={p} data-ip-reveal className="text-[17px] leading-[1.9] text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="ip-container mt-14">
          <dl data-ip-reveal className="grid gap-x-14 rounded-[28px] border border-line px-6 sm:px-10 lg:grid-cols-2">
            {[...ov.rows, { k: L.address[locale], v: addressFor(locale) }, { k: L.phone[locale], v: contact.phone }].map((r) => (
              <div key={r.k} className="grid gap-x-6 gap-y-0.5 border-t border-line py-5 text-[16.5px] leading-[1.7] first:border-t-0 sm:grid-cols-[96px_1fr] lg:[&:nth-child(2)]:border-t-0">
                <dt className="font-bold text-ink">{r.k}</dt>
                <dd className="text-ink-soft">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 대표 변리사 */}
      <section id="attorney" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-24 sm:py-28 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+90px)]">
              <PhotoSlot
                locale={locale}
                ratio="4:5"
                label={locale === "ko" ? "대표 변리사 프로필 사진" : "Managing attorney portrait"}
                desc={locale === "ko" ? "밝은 단색 배경, 상반신, 정장" : "Plain light backdrop, half-length, business attire"}
                className="aspect-[4/5] w-full"
              />
              <p className="mt-6 text-[30px] font-extrabold tracking-[-0.05em] text-ink">{a.name}</p>
              <p className="text-[15px] font-bold text-forest">{a.role}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {a.licenses.map((l) => (
                  <li key={l} className="rounded-full border border-forest/30 bg-paper px-3 py-1.5 text-[13px] font-bold text-forest">
                    {l}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-1 text-[13.5px] leading-[1.6] text-ink-mute">
                {a.companies.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8">
            <h2 className="ip-h2 text-ink">{homeCopy[locale].attorneyTitle}</h2>
            <p data-ip-reveal className="mt-5 max-w-[46ch] text-[19px] leading-[1.75] text-ink-soft">
              {a.statement}
            </p>

            {/* 경력 축: 연구 → 심사 → 변리 */}
            <ol className="relative mt-12 space-y-0 border-l border-line-strong pl-8">
              {a.timeline.map((s) => (
                <li key={s.period} data-ip-reveal className="relative pb-9 last:pb-0">
                  <span className={`absolute -left-[37px] top-1.5 h-[9px] w-[9px] ${trackColor[s.track]}`} />
                  <p className="tabular-nums text-[12.5px] font-medium text-forest">{s.period}</p>
                  <p className="mt-1.5 text-[19px] font-extrabold tracking-[-0.035em] text-ink">{s.title}</p>
                  <p className="mt-1 text-[14.5px] text-ink-mute">{s.detail}</p>
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              {a.education.map((e) => (
                <div key={e.label} data-ip-reveal>
                  <p className="text-[13px] font-bold text-ink">{locale === "ko" ? `학력(${e.label})` : `Education (${e.label})`}</p>
                  <ul className="mt-3 space-y-2 border-t border-line pt-3">
                    {e.items.map((it) => (
                      <li key={it} className="text-[14.5px] leading-[1.6] text-ink-soft">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <details data-ip-reveal className="group mt-12 border-y border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[16px] font-extrabold text-ink">
                {locale === "ko" ? "주요 경력·자문" : "Career and advisory roles"}
                <span className="text-forest transition-transform group-open:rotate-45">＋</span>
              </summary>
              <ul className="grid gap-x-8 gap-y-2.5 pb-7 md:grid-cols-2">
                {a.career.map((c) => (
                  <li key={c} className="flex gap-2.5 text-[14px] leading-[1.65] text-ink-soft">
                    <span className="mt-[9px] h-1 w-1 shrink-0 bg-forest" />
                    {c}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>

      {/* 전문 인력 */}
      <section id="team" className="scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24">
        <div className="ip-container">
          <SectionHead title={tm.title} lead={tm.lead} />
          <dl data-ip-reveal className="border-t-2 border-forest">
            {tm.rows.map((r) => (
              <div key={r.head} className="grid gap-x-10 gap-y-1 border-b border-line-strong/70 py-6 sm:grid-cols-[220px_1fr]">
                <dt className="text-[18px] font-extrabold tracking-[-0.035em] text-ink">{r.head}</dt>
                <dd className="text-[17px] leading-[1.75] text-ink-soft">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 지정·자문 현황 */}
      <section id="credentials" className="scroll-mt-[calc(var(--header-h)+64px)] bg-night py-20 text-white sm:mx-4 sm:rounded-[40px] sm:py-24">
        <div className="ip-container">
          <SectionHead
            title={locale === "ko" ? "지정·자문 현황" : "Designations"}
            tone="dark"
            aside={
              <a href={groupHref(locale)} target="_blank" rel="noopener noreferrer" className="ip-link text-[15px] text-mint">
                {ui[locale].groupLink} <span aria-hidden="true">↗</span>
              </a>
            }
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {credentials[locale].map((c) => (
              <li key={c.text} data-ip-reveal className="flex min-h-[190px] flex-col justify-between gap-8 rounded-[24px] bg-white/[0.06] p-7">
                <span className="self-start rounded-full bg-mint px-3.5 py-1 text-[14px] font-bold text-night">{c.kind}</span>
                <span className="text-[18px] font-extrabold leading-[1.45] tracking-[-0.03em]">{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 오시는 길 */}
      <section id="location" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-28">
        <div className="ip-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="ip-h2 text-ink">
              <Lines text={location.title[locale]} />
            </h2>
            <dl data-ip-reveal className="mt-8 divide-y divide-line border-y border-line">
              {[
                { k: L.address[locale], v: addressFor(locale), icon: "pin" as const },
                { k: L.phone[locale], v: contact.phone, href: contact.masked ? undefined : contact.phoneHref, icon: "phone" as const },
                { k: L.fax[locale], v: contact.fax, icon: "doc" as const },
                { k: L.email[locale], v: contact.email, href: contact.masked ? undefined : contact.emailHref, icon: "mail" as const },
              ].map((row) => (
                <div key={row.k} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 text-forest">
                    <Picto name={row.icon} size={20} />
                  </span>
                  <dt className="w-16 shrink-0 text-[13.5px] font-bold text-ink-mute">{row.k}</dt>
                  <dd className="text-[15px] font-semibold text-ink">
                    {row.href ? (
                      <a href={row.href} className="hover:text-forest">
                        {row.v}
                      </a>
                    ) : (
                      row.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {contact.mapHref && (
              <a data-ip-reveal href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="ip-btn ip-btn-ghost mt-8">
                {locale === "ko" ? "네이버 지도에서 보기" : "Open in Naver Map"} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <div data-ip-reveal className="lg:col-span-7">
            <PhotoSlot
              locale={locale}
              ratio="16:10"
              label={locale === "ko" ? "사무소 외관·상담실 사진" : "Office exterior / meeting room"}
              desc={
                locale === "ko"
                  ? "건물 입구 또는 상담실 내부"
                  : "Building entrance or meeting room"
              }
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>
    </IpShell>
  );
}
