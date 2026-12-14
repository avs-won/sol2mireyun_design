"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { contact } from "@/content/site";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import { ui, type Locale } from "../i18n";
import { pageHeads } from "../content/home";
import { dreamContact, greeting, history, locationCopy, nav, organization, org } from "../content/org";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import { addressFor } from "../components/Footer";
import { Arrow, Lines, SectionHead } from "../components/ui";

export default function AboutPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "about")!.sub!;
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const timelineRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    if (prefersReduced() || !lineRef.current || !timelineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 72%",
            end: "bottom 72%",
            scrub: 0.4,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-dr-year-dot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.5, backgroundColor: "#ccc2b6" },
          {
            scale: 1,
            backgroundColor: "#862642",
            duration: 0.35,
            scrollTrigger: {
              trigger: dot,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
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
      />

      {/* ───────── 1. 대표 인사말 ───────── */}
      <section id="greeting" className="bg-surface py-20 sm:py-28">
        <div className="dr-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p data-dr-reveal className="dr-eyebrow text-burgundy">
              {greeting.kicker[locale]}
            </p>
            <h2 className="dr-section-title mt-4 text-ink">
              <Lines text={greeting.title[locale]} />
            </h2>

            <blockquote
              data-dr-reveal
              className="dr-serif mt-8 border-l-2 border-burgundy pl-5 text-[19px] font-medium leading-[1.7] text-ink sm:text-[21px]"
            >
              “{greeting.quote[locale]}”
            </blockquote>

            <div className="mt-8 space-y-5">
              {greeting.body[locale].map((p, i) => (
                <p key={i} data-dr-reveal className="text-[16px] leading-[1.9] text-ink-soft">
                  {p}
                </p>
              ))}
            </div>

            <div data-dr-reveal className="mt-10 flex items-baseline gap-3 border-t border-line pt-6">
              <span className="text-[14px] text-ink-mute">{greeting.signRole[locale]}</span>
              <span className="dr-serif text-[22px] font-semibold text-ink">{greeting.signName[locale]}</span>
            </div>
          </div>

          <aside data-dr-reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+72px)]">
              <div className="dr-photo-frame aspect-[4/3] w-full">
                <Image
                  src={asset("/v7/dream/hero-stage.jpg")}
                  alt={
                    locale === "ko"
                      ? "조명이 비추는 소극장 연습 무대와 버건디 커튼"
                      : "Intimate rehearsal stage with warm light and burgundy velvet curtain"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 border border-line border-t-2 border-t-burgundy bg-paper p-7">
                <p className="text-[12.5px] font-semibold text-burgundy">{greeting.profileTitle[locale]}</p>
                <p className="mt-2 text-[20px] font-bold tracking-[-0.025em] text-ink">
                  {greeting.signName[locale]}
                  {locale === "ko" && (
                    <span className="ml-2 text-[14px] font-normal text-ink-mute">Kyung-Hwa Cho</span>
                  )}
                </p>
                <p className="mt-0.5 text-[13.5px] text-ink-mute">{greeting.signRole[locale]}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {greeting.profile[locale].map((item) => (
                    <li key={item} className="flex gap-2.5 text-[14px] leading-[1.65] text-ink-soft">
                      <span aria-hidden="true" className="mt-[0.72em] h-px w-2.5 shrink-0 bg-burgundy" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ───────── 2. 걸어온 길 (연혁) ───────── */}
      <section id="history" className="border-t border-line bg-paper py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={locale === "ko" ? "걸어온 길" : "History"}
            title={
              locale === "ko"
                ? "2011년부터 멈추지 않은 작은 실천"
                : "Continuous field work since 2011"
            }
            lead={
              locale === "ko"
                ? "사단법인 쏘스미래연으로 출발해 2014년 사단법인 꿈을 키우는 세상으로 이름을 바꾸고 지정기부금단체로 지정되었습니다."
                : "Founded as SOS Mireyun in 2011, renamed Growing Dreams Association and designated donation-eligible in 2014."
            }
          />

          <ol ref={timelineRef} className="relative border-t border-line pt-10">
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-[5px] top-10 w-px bg-line lg:left-[calc(22%+5px)]"
            />
            <span
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-4 left-[5px] top-10 w-[1.5px] origin-top bg-burgundy lg:left-[calc(22%+5px)]"
            />

            {history.map((y) => (
              <li
                key={y.year}
                className="relative grid gap-3 pb-12 pl-8 last:pb-0 lg:grid-cols-[22%_1fr] lg:gap-0 lg:pl-0"
              >
                <div className="lg:pr-10 lg:text-right">
                  <p className="text-[28px] font-bold leading-none tabular-nums tracking-[-0.03em] text-burgundy sm:text-[34px] lg:sticky lg:top-[calc(var(--header-h)+76px)]">
                    {y.year}
                  </p>
                </div>

                <span
                  data-dr-year-dot
                  aria-hidden="true"
                  className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-paper bg-burgundy lg:left-[22%] lg:top-2.5"
                />

                <div className="lg:pl-12">
                  <p className="text-[16.5px] font-bold text-ink">{y.headline[locale]}</p>
                  <ul className="mt-4 divide-y divide-line border-y border-line bg-surface">
                    {y.items[locale].map((it) => (
                      <li key={it} data-dr-reveal className="px-5 py-3.5 text-[15px] leading-[1.68] text-ink-soft">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 3. 조직 구성 (정확한 격자 연결선) ───────── */}
      <section id="organization" className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={locale === "ko" ? "조직 구성" : "Organization"}
            title={
              locale === "ko"
                ? "세 개의 부문이 현장을 함께 돌봅니다"
                : "Three divisions working together on the ground"
            }
          />

          {/* 최상위 법인 노드 */}
          <div className="flex flex-col items-center">
            <div
              data-dr-reveal
              className="border border-burgundy bg-burgundy px-7 py-3.5 text-[16px] font-bold tracking-[-0.02em] text-white"
            >
              {organization.root[locale]}
            </div>
            <span aria-hidden="true" className="h-8 w-px bg-line-strong" />
          </div>

          {/* 3개 부문 트리: 각 열 내부에서 좌·우 가로선을 절반씩 그려 gap과 무관하게 정확히 정렬 */}
          <ul className="grid gap-y-6 lg:grid-cols-3">
            {organization.units.map((u, idx) => (
              <li key={u.title.ko} data-dr-reveal className="relative flex flex-col lg:px-2.5 lg:first:pl-0 lg:last:pr-0">
                {/* 데스크톱 상단 수평 브릿지 + 수직 연결선 */}
                <div className="relative hidden h-7 lg:block" aria-hidden="true">
                  {idx > 0 && <span className="absolute left-0 right-1/2 top-0 h-px bg-line-strong" />}
                  {idx < organization.units.length - 1 && (
                    <span className="absolute left-1/2 right-0 top-0 h-px bg-line-strong" />
                  )}
                  <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line-strong" />
                </div>

                <div className="flex flex-1 flex-col border border-line border-t-2 border-t-burgundy bg-paper p-6 sm:p-7">
                  <p className="text-[18px] font-bold tracking-[-0.025em] text-ink">{u.title[locale]}</p>
                  <p className="mt-1 text-[13.5px] text-ink-mute">{u.subtitle[locale]}</p>

                  <div className="mt-6 flex-1 space-y-4">
                    {u.groups.map((g) => (
                      <div key={g.title.ko} className="border border-line bg-surface p-5">
                        <p className="text-[14.5px] font-bold text-burgundy">{g.title[locale]}</p>
                        <ul className="mt-2.5 space-y-1.5">
                          {g.items[locale].map((it) => (
                            <li key={it} className="flex gap-2.5 text-[14px] leading-[1.65] text-ink-soft">
                              <span aria-hidden="true" className="mt-[0.72em] h-px w-2.5 shrink-0 bg-sprout" />
                              <span>{it}</span>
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

          {/* 임원진 · 자문위원단 */}
          <div data-dr-reveal className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
            {[organization.board, organization.advisors].map((item) => (
              <div key={item.title.ko} className="bg-linen/70 px-7 py-6">
                <p className="text-[15.5px] font-bold text-ink">{item.title[locale]}</p>
                <p className="mt-1 text-[14px] text-ink-soft">{item.desc[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 4. 오시는 길 ───────── */}
      <section id="location" className="border-t border-line bg-paper py-20 sm:py-28">
        <div className="dr-container grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p data-dr-reveal className="dr-eyebrow text-burgundy">
              {locationCopy.kicker[locale]}
            </p>
            <h2 className="dr-section-title mt-4 text-ink">
              <Lines text={locationCopy.title[locale]} />
            </h2>
            <p data-dr-reveal className="mt-5 text-[15.5px] leading-[1.8] text-ink-soft">
              {locationCopy.lead[locale]}
            </p>
          </div>

          <div data-dr-reveal className="lg:col-span-7">
            <dl className="divide-y divide-line border border-line bg-surface">
              <div className="grid gap-1 px-7 py-6 sm:grid-cols-[108px_1fr] sm:gap-6">
                <dt className="text-[13.5px] font-semibold text-burgundy">{locationCopy.labels.address[locale]}</dt>
                <dd className="text-[16px] font-semibold leading-[1.6] text-ink">
                  {addressFor(locale)}
                  <span className="mt-1 block text-[13.5px] font-normal text-ink-mute">{org.name[locale]}</span>
                </dd>
              </div>
              <div className="grid gap-1 px-7 py-6 sm:grid-cols-[108px_1fr] sm:gap-6">
                <dt className="text-[13.5px] font-semibold text-burgundy">{locationCopy.labels.phone[locale]}</dt>
                <dd className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-[16px] font-semibold tabular-nums text-ink">
                  <span>
                    {dreamContact.masked ? (
                      dreamContact.phone
                    ) : (
                      <a href={dreamContact.phoneHref} className="hover:text-burgundy">
                        {dreamContact.phone}
                      </a>
                    )}
                  </span>
                  <span className="text-[14px] font-normal text-ink-mute">
                    {locationCopy.labels.fax[locale]} {dreamContact.fax}
                  </span>
                </dd>
              </div>
              <div className="grid gap-1 px-7 py-6 sm:grid-cols-[108px_1fr] sm:gap-6">
                <dt className="text-[13.5px] font-semibold text-burgundy">{locationCopy.labels.email[locale]}</dt>
                <dd className="text-[15.5px] font-medium text-ink">
                  {dreamContact.masked ? (
                    dreamContact.email
                  ) : (
                    <a href={dreamContact.emailHref} className="hover:text-burgundy">
                      {dreamContact.email}
                    </a>
                  )}
                </dd>
              </div>
              {contact.mapHref && (
                <div className="px-7 py-6">
                  <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="dr-btn dr-btn-primary">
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
