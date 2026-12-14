"use client";

import { useEffect } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import { dreamHref, ui, type Locale } from "../i18n";
import { pageHeads, programsUi, sectionHeads } from "../content/home";
import { nav } from "../content/org";
import { community, signatures, targets, type TargetId } from "../content/programs";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import { Arrow, SectionHead } from "../components/ui";

/** 꿈의 원 4분할 중 해당 대상 조각만 칠한 작은 아이콘 */
const quarter: Record<TargetId, string> = {
  youth: "M24 24 L2 24 A22 22 0 0 1 24 2 Z",
  vulnerable: "M24 24 L24 2 A22 22 0 0 1 46 24 Z",
  parents: "M24 24 L46 24 A22 22 0 0 1 24 46 Z",
  corporate: "M24 24 L24 46 A22 22 0 0 1 2 24 Z",
};

function QuarterIcon({ id, active }: { id: TargetId; active?: boolean }) {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="22"
        fill="none"
        stroke={active ? "rgba(255,255,255,0.4)" : "#ecd3d5"}
        strokeWidth="2"
      />
      <path d={quarter[id]} fill={active ? "#e8a0b2" : "#862642"} />
    </svg>
  );
}

export default function ProgramsPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "programs")!.sub!;

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      // 대표 프로그램 아치: 스크롤로 열리며 사진이 제자리로 내려앉음
      gsap.utils.toArray<HTMLElement>("[data-dr-sig]").forEach((el) => {
        const arch = el.querySelector("[data-dr-sig-arch]");
        const img = el.querySelector("[data-dr-sig-img]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 78%", once: true } });
        tl.fromTo(
          arch,
          { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)", duration: 1.3, ease: "expo.out" },
        );
        tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: "expo.out" }, "<");
      });
    });
    return () => ctx.revert();
  }, [locale]);

  return (
    <DreamShell locale={locale} page="programs">
      <PageHero
        kicker={pageHeads.programs.kicker[locale]}
        title={pageHeads.programs.title[locale]}
        lead={pageHeads.programs.lead[locale]}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
        image={"/v7/dream/prog-drama.jpg"}
        imageAlt={locale === "ko" ? "연습실에서 연극 연습을 하는 청소년들" : "Teenagers rehearsing a scene together"}
      />

      {/* ───────── 대상별 사업 ───────── */}
      <section id="targets" className="py-24 sm:py-32">
        <div className="dr-container">
          <SectionHead kicker={sectionHeads.targets.kicker[locale]} title={sectionHeads.targets.title[locale]} />
          <ul className="grid gap-5 md:grid-cols-2">
            {targets.map((t) => (
              <li key={t.id} data-dr-reveal>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-line bg-paper p-8 transition-colors duration-500 hover:border-wine hover:bg-wine sm:p-10">
                  <div className="flex items-start justify-between">
                    <div className="transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-90">
                      <span className="block group-hover:hidden">
                        <QuarterIcon id={t.id} />
                      </span>
                      <span className="hidden group-hover:block">
                        <QuarterIcon id={t.id} active />
                      </span>
                    </div>
                    <div className="dr-arch relative h-[88px] w-[70px] overflow-hidden bg-blush">
                      <Image src={asset(t.image)} alt="" fill sizes="70px" className="object-cover" />
                    </div>
                  </div>
                  <h3 className="mt-8 text-[28px] font-extrabold tracking-[-0.05em] text-ink transition-colors duration-500 group-hover:text-white">
                    {t.label[locale]}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.7] text-ink-soft transition-colors duration-500 group-hover:text-white/78">
                    {t.summary[locale]}
                  </p>
                  <ul className="mt-8 space-y-3 border-t border-line pt-6 transition-colors duration-500 group-hover:border-white/20">
                    {t.programs.map((p) => (
                      <li key={p.name.ko} className="grid gap-0.5 sm:grid-cols-[minmax(0,180px)_1fr] sm:gap-5">
                        <p className="text-[15.5px] font-bold text-ink transition-colors duration-500 group-hover:text-white">
                          {p.name[locale]}
                        </p>
                        <p className="text-[15px] leading-[1.6] text-ink-soft transition-colors duration-500 group-hover:text-white/75">
                          {p.desc[locale]}
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 대표 프로그램 ───────── */}
      <section id="signature" className="rounded-t-[40px] bg-plum py-24 text-white sm:rounded-t-[64px] sm:py-32">
        <div className="dr-container">
          <SectionHead
            tone="dark"
            kicker={sectionHeads.signature.kicker[locale]}
            title={sectionHeads.signature.title[locale]}
            lead={sectionHeads.signature.lead[locale]}
          />
          <ol className="space-y-20 sm:space-y-28">
            {signatures.map((s, i) => (
              <li key={s.id} data-dr-sig className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div
                    data-dr-sig-arch
                    className="dr-arch relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-wine"
                  >
                    <div data-dr-sig-img className="absolute inset-0">
                      <Image
                        src={asset(s.image)}
                        alt={s.imageAlt[locale]}
                        fill
                        sizes="(max-width: 1024px) 90vw, 34vw"
                        className="object-cover"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-wine-deep/40 to-transparent"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p data-dr-reveal className="text-[13.5px] font-bold text-rose">
                    {s.kicker[locale]}
                  </p>
                  <h3
                    data-dr-reveal
                    className="mt-3 text-[clamp(28px,3vw,44px)] font-extrabold leading-[1.2] tracking-[-0.05em]"
                  >
                    {s.title[locale]}
                  </h3>
                  <p data-dr-reveal className="mt-5 max-w-[54ch] text-[17px] leading-[1.85] text-white/75">
                    {s.body[locale]}
                  </p>
                  {s.points && (
                    <ul data-dr-reveal className="mt-7 grid gap-2.5 sm:grid-cols-1">
                      {s.points[locale].map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-3 rounded-2xl border border-white/14 px-5 py-3.5 text-[15px] font-semibold text-white/88"
                        >
                          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-rose" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-20 text-[13px] text-white/45">{programsUi.signatureNote[locale]}</p>
        </div>
      </section>

      {/* ───────── 문화예술교육 · 지역 활동 ───────── */}
      <section id="community" className="bg-paper py-24 sm:py-32">
        <div className="dr-container">
          <SectionHead
            kicker={locale === "ko" ? "현장으로" : "In the community"}
            title={programsUi.communityTitle[locale]}
            lead={programsUi.communityLead[locale]}
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {community.map((c) => (
              <li key={c.title.ko} data-dr-reveal>
                <article className="group h-full rounded-[28px] border border-line bg-cream p-7 transition-all duration-500 hover:-translate-y-1.5 hover:bg-blush sm:p-8">
                  <span className="inline-block rounded-full bg-paper px-3 py-1 text-[12.5px] font-bold text-wine">
                    {c.meta[locale]}
                  </span>
                  <h3 className="mt-5 text-[21px] font-extrabold tracking-[-0.045em] text-ink">{c.title[locale]}</h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-ink-soft">{c.body[locale]}</p>
                </article>
              </li>
            ))}
          </ul>

          <div
            data-dr-reveal
            className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-wine p-8 text-white sm:flex-row sm:items-center sm:p-10"
          >
            <p className="text-[clamp(22px,2.2vw,30px)] font-extrabold leading-[1.35] tracking-[-0.045em]">
              {locale === "ko"
                ? "우리 학교 · 기관 · 기업에서도 함께할 수 있을까요?"
                : "Could your school, organisation or company take part?"}
            </p>
            <a href={dreamHref(locale, "home", "join")} className="dr-btn dr-btn-light shrink-0">
              {programsUi.targetsCta[locale]} <Arrow />
            </a>
          </div>
        </div>
      </section>
    </DreamShell>
  );
}
