"use client";

import Image from "next/image";
import { asset } from "@/lib/env";
import { dreamHref, ui, type Locale } from "../i18n";
import { pageHeads, programsUi, sectionHeads } from "../content/home";
import { nav } from "../content/org";
import { community, signatures, targets } from "../content/programs";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import { Arrow, SectionHead } from "../components/ui";

export default function ProgramsPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "programs")!.sub!;

  return (
    <DreamShell locale={locale} page="programs">
      <PageHero
        kicker={pageHeads.programs.kicker[locale]}
        title={pageHeads.programs.title[locale]}
        lead={pageHeads.programs.lead[locale]}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
      />

      {/* ───────── 1. 대상별 사업: 정갈한 2×2 에디토리얼 그리드 ───────── */}
      <section id="targets" className="bg-surface py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={sectionHeads.targets.kicker[locale]}
            title={sectionHeads.targets.title[locale]}
            lead={sectionHeads.targets.lead[locale]}
          />

          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {targets.map((t) => (
              <li key={t.id} data-dr-reveal className="bg-surface">
                <article className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-paper sm:p-10">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-burgundy transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="dr-serif text-[26px] font-medium text-ink">{t.label[locale]}</h3>
                    <span className="border border-line bg-paper px-2.5 py-1 text-[12px] font-semibold text-burgundy">
                      {t.tag[locale]}
                    </span>
                  </div>
                  <p className="mt-3 text-[15.5px] leading-[1.78] text-ink-soft">{t.summary[locale]}</p>

                  <ul className="mt-7 flex-1 divide-y divide-line border-t border-line">
                    {t.programs.map((p) => (
                      <li key={p.name.ko} className="grid gap-1 py-4 sm:grid-cols-[176px_1fr] sm:gap-5">
                        <p className="text-[15px] font-bold text-ink">{p.name[locale]}</p>
                        <p className="text-[14.5px] leading-[1.68] text-ink-soft">{p.desc[locale]}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 2. 대표 무대 · 교육: 실사 기반 매거진 쇼케이스 (빈 아치 완전 제거) ───────── */}
      <section id="signature" className="bg-stage py-20 text-white sm:py-28">
        <div className="dr-container">
          <SectionHead
            tone="dark"
            kicker={sectionHeads.signature.kicker[locale]}
            title={sectionHeads.signature.title[locale]}
            lead={sectionHeads.signature.lead[locale]}
          />

          <ol className="divide-y divide-white/12 border-t border-white/12">
            {signatures.map((s, i) => (
              <li
                key={s.id}
                className="grid items-center gap-8 py-14 first:pt-10 lg:grid-cols-12 lg:gap-14 lg:py-20"
              >
                <div
                  data-dr-curtain
                  className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="dr-photo-frame aspect-[4/3] w-full bg-stage-soft">
                    <Image
                      src={asset(s.image)}
                      alt={s.imageAlt[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p data-dr-reveal className="text-[13px] font-semibold text-rose">
                    {s.kicker[locale]}
                  </p>
                  <h3
                    data-dr-reveal
                    className="dr-serif mt-2.5 text-[clamp(26px,2.8vw,38px)] font-medium leading-[1.28] text-white"
                  >
                    {s.title[locale]}
                  </h3>
                  <p data-dr-reveal className="mt-2 text-[15px] font-medium text-white/62">
                    {s.subtitle[locale]}
                  </p>
                  <p data-dr-reveal className="mt-5 max-w-[54ch] text-[16px] leading-[1.85] text-white/80">
                    {s.body[locale]}
                  </p>

                  {s.points && (
                    <ul data-dr-reveal className="mt-6 space-y-2.5 border-t border-white/14 pt-6">
                      {s.points[locale].map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-white/86">
                          <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-rose" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-4 border-t border-white/12 pt-6 text-[13px] text-white/48">
            {programsUi.signatureNote[locale]}
          </p>
        </div>
      </section>

      {/* ───────── 3. 지역 문화예술교육 ───────── */}
      <section id="community" className="bg-paper py-20 sm:py-28">
        <div className="dr-container">
          <SectionHead
            kicker={programsUi.communityKicker[locale]}
            title={programsUi.communityTitle[locale]}
            lead={programsUi.communityLead[locale]}
          />

          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {community.map((c) => (
              <li key={c.title.ko} data-dr-reveal className="bg-surface">
                <article className="flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-semibold text-burgundy">{c.meta[locale]}</span>
                    <span className="text-[12px] font-medium text-sprout">{c.partner[locale]}</span>
                  </div>
                  <h3 className="mt-4 text-[19px] font-bold tracking-[-0.025em] text-ink">{c.title[locale]}</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.78] text-ink-soft">{c.body[locale]}</p>
                </article>
              </li>
            ))}
          </ul>

          {/* 학교 · 기관 · 기업 협력 문의 배너 */}
          <div
            data-dr-reveal
            className="mt-12 grid gap-6 border border-line border-l-2 border-l-burgundy bg-surface p-8 sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-8">
              <h3 className="dr-serif text-[clamp(22px,2.2vw,28px)] font-medium text-ink">
                {programsUi.ctaBannerTitle[locale]}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.75] text-ink-soft">{programsUi.ctaBannerLead[locale]}</p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a href={dreamHref(locale, "home", "join")} className="dr-btn dr-btn-primary">
                {programsUi.targetsCta[locale]} <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </DreamShell>
  );
}
