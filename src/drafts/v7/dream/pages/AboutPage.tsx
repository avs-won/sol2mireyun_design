"use client";

import { useEffect, useRef } from "react";
import { contact } from "@/content/site";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import { ui, type Locale } from "../i18n";
import { pageHeads } from "../content/home";
import { dreamContact, greeting, history, locationCopy, nav, organization, org } from "../content/org";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import { addressFor } from "../components/Footer";
import { Arrow, DreamMark, Lines } from "../components/ui";

export default function AboutPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "about")!.sub!;
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const timelineRef = useRef<HTMLOListElement | null>(null);

  // 연혁: 스크롤에 따라 세로선이 차오름
  useEffect(() => {
    if (prefersReduced() || !lineRef.current || !timelineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: timelineRef.current, start: "top 70%", end: "bottom 70%", scrub: 0.5 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-dr-year-dot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.4, backgroundColor: "#ecd3d5" },
          {
            scale: 1,
            backgroundColor: "#862642",
            duration: 0.4,
            scrollTrigger: { trigger: dot, start: "top 70%", toggleActions: "play none none reverse" },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [locale]);

  return (
    <DreamShell locale={locale} page="about">
      <PageHero
        kicker={pageHeads.about.kicker[locale]}
        title={pageHeads.about.title[locale]}
        lead={pageHeads.about.lead[locale]}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
        image={"/v7/dream/prog-garden.jpg"}
        imageAlt={locale === "ko" ? "두 사람이 함께 새싹을 심는 손" : "Two pairs of hands planting a seedling together"}
      />

      {/* ───────── 인사말 ───────── */}
      <section id="greeting" className="py-24 sm:py-32">
        <div className="dr-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p data-dr-reveal className="dr-kicker">
              {greeting.kicker[locale]}
            </p>
            <h2 className="dr-h2 mt-4 text-ink">
              <Lines text={greeting.title[locale]} />
            </h2>
            <div className="mt-10 space-y-6">
              {greeting.body[locale].map((p, i) => (
                <p
                  key={i}
                  data-dr-reveal
                  className={
                    i === 0
                      ? "text-[19px] font-semibold leading-[1.75] text-ink"
                      : "text-[16.5px] leading-[1.9] text-ink-soft"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </div>

          <aside data-dr-reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px] bg-plum p-8 text-white sm:p-10 lg:sticky lg:top-[calc(var(--header-h)+80px)]">
              <div aria-hidden="true" className="dr-arch absolute -right-14 -top-10 h-[220px] w-[180px] bg-wine/55" />
              <DreamMark inverted size={44} />
              <p className="relative mt-8 text-[13px] font-bold text-rose">{greeting.signRole[locale]}</p>
              <p className="relative mt-1 text-[34px] font-extrabold tracking-[-0.05em]">
                {greeting.signName[locale]}
                <span className="dr-accent ml-3 text-[22px] font-normal text-white/60">
                  {locale === "ko" ? "Kyung-Hwa Cho" : ""}
                </span>
              </p>
              <ul className="relative mt-7 space-y-3 border-t border-white/14 pt-7">
                {greeting.profile[locale].map((p) => (
                  <li key={p} className="flex gap-3 text-[14.5px] leading-[1.6] text-white/80">
                    <span aria-hidden="true" className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────── 연혁 ───────── */}
      <section id="history" className="rounded-t-[40px] bg-paper py-24 sm:rounded-t-[64px] sm:py-32">
        <div className="dr-container">
          <div className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p data-dr-reveal className="dr-kicker">
                {locale === "ko" ? "연혁" : "History"}
              </p>
              <h2 className="dr-h2 mt-4 text-ink">
                <Lines
                  text={
                    locale === "ko" ? "2011년부터,\n멈추지 않은 작은 실천." : "Since 2011 —\nsmall acts, never paused."
                  }
                />
              </h2>
            </div>
            <p data-dr-reveal className="max-w-[44ch] text-[16px] leading-[1.8] text-ink-soft lg:col-span-5">
              {locale === "ko"
                ? "(사)쏘스미래연으로 출발해 2014년 (사)꿈을 키우는 세상으로 이름을 바꾸었습니다."
                : "Founded as SOS Mireyun, the association took its present name in 2014."}
            </p>
          </div>

          <ol ref={timelineRef} className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-0 w-px bg-line lg:left-[calc(25%+7px)]"
            />
            <span
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-0 w-[2px] origin-top bg-wine lg:left-[calc(25%+6.5px)]"
            />
            {history.map((y, i) => (
              <li key={y.year} className="relative grid gap-4 pb-14 pl-10 last:pb-0 lg:grid-cols-4 lg:gap-0 lg:pl-0">
                <div className="lg:pr-12 lg:text-right">
                  <p className="dr-accent text-[56px] leading-none text-wine sm:text-[72px] lg:sticky lg:top-[calc(var(--header-h)+90px)]">
                    {y.year}
                    {i === 0 ? "~" : ""}
                  </p>
                </div>
                <span
                  data-dr-year-dot
                  aria-hidden="true"
                  className="absolute left-0 top-3 h-[15px] w-[15px] rounded-full border-[3px] border-paper bg-wine lg:left-[25%] lg:top-6"
                />
                <ul className="space-y-3 lg:col-span-3 lg:pl-14">
                  {y.items[locale].map((it) => (
                    <li
                      key={it}
                      data-dr-reveal
                      className="rounded-2xl border border-line bg-cream px-5 py-4 text-[15.5px] leading-[1.65] text-ink transition-colors duration-300 hover:border-wine/30 hover:bg-blush"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 조직 ───────── */}
      <section id="organization" className="bg-paper pb-24 sm:pb-32">
        <div className="dr-container">
          <div className="border-t border-line pt-24 sm:pt-32">
            <p data-dr-reveal className="dr-kicker">
              {locale === "ko" ? "조직" : "Organization"}
            </p>
            <h2 className="dr-h2 mt-4 text-ink">
              <Lines
                text={locale === "ko" ? "세 개의 팀이\n하나의 꿈을 돌봅니다." : "Three teams\ntending one dream."}
              />
            </h2>
          </div>

          <div className="mt-14 flex flex-col items-center">
            <div
              data-dr-reveal
              className="inline-flex items-center gap-3 rounded-full bg-wine px-7 py-4 text-[17px] font-extrabold text-white"
            >
              <DreamMark inverted size={28} />
              {organization.root[locale]}
            </div>
            <span aria-hidden="true" className="h-10 w-px bg-line-strong" />
            <span aria-hidden="true" className="hidden h-px w-[calc(66.666%+2px)] bg-line-strong lg:block" />
          </div>

          <ul className="grid gap-5 lg:grid-cols-3">
            {organization.units.map((u) => (
              <li key={u.title.ko} data-dr-reveal className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -top-0 left-1/2 hidden h-6 w-px -translate-y-full bg-line-strong lg:block"
                />
                <div className="h-full rounded-[28px] border border-line bg-cream p-7 lg:mt-6">
                  <p className="text-center text-[18px] font-extrabold tracking-[-0.04em] text-wine">
                    {u.title[locale]}
                  </p>
                  <div className="mt-6 space-y-4">
                    {u.groups.map((g) => (
                      <div key={g.title.ko} className="rounded-2xl bg-paper p-5">
                        <p className="text-[14.5px] font-bold text-ink">{g.title[locale]}</p>
                        <ul className="mt-2.5 space-y-1.5">
                          {g.items[locale].map((it) => (
                            <li key={it} className="flex gap-2.5 text-[14px] leading-[1.6] text-ink-soft">
                              <span
                                aria-hidden="true"
                                className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full border-2 border-rose"
                              />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div
            data-dr-reveal
            className="mt-5 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2"
          >
            {[organization.board, organization.advisors].map((x) => (
              <p key={x.ko} className="bg-blush px-7 py-6 text-[15.5px] font-bold text-ink">
                {x[locale]}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 오시는 길 ───────── */}
      <section id="location" className="py-24 sm:py-32">
        <div className="dr-container grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p data-dr-reveal className="dr-kicker">
              {locationCopy.kicker[locale]}
            </p>
            <h2 className="dr-h2 mt-4 text-ink">
              <Lines text={locationCopy.title[locale]} />
            </h2>
          </div>
          <div data-dr-reveal className="lg:col-span-6">
            <dl className="divide-y divide-line overflow-hidden rounded-[32px] border border-line bg-paper">
              <div className="grid gap-1 p-7 sm:grid-cols-[96px_1fr] sm:gap-6">
                <dt className="text-[13.5px] font-bold text-wine">{locationCopy.labels.address[locale]}</dt>
                <dd className="text-[16.5px] font-semibold leading-[1.6] text-ink">
                  {addressFor(locale)}
                  <span className="mt-1 block text-[14px] font-medium text-ink-mute">{org.name[locale]}</span>
                </dd>
              </div>
              <div className="grid gap-1 p-7 sm:grid-cols-[96px_1fr] sm:gap-6">
                <dt className="text-[13.5px] font-bold text-wine">{locationCopy.labels.phone[locale]}</dt>
                <dd className="text-[16.5px] font-semibold text-ink">
                  {dreamContact.masked ? dreamContact.phone : <a href={dreamContact.phoneHref}>{dreamContact.phone}</a>}
                  <span className="ml-4 text-[14px] font-medium text-ink-mute">
                    {locationCopy.labels.fax[locale]} {dreamContact.fax}
                  </span>
                  <span className="mt-1 block text-[14px] font-medium text-ink-mute">{dreamContact.email}</span>
                </dd>
              </div>
              {contact.mapHref && (
                <div className="p-7">
                  <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="dr-btn dr-btn-wine">
                    {locationCopy.labels.map[locale]} <Arrow dir="up-right" />
                  </a>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>
    </DreamShell>
  );
}
