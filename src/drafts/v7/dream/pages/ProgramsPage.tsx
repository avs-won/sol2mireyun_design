"use client";

import { useEffect } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";
import { dreamHref, type Locale } from "../i18n";
import { pageHeads, sectionHeads } from "../content/home";
import { nav } from "../content/org";
import { gallery } from "../content/gallery";
import { formatNewsDate } from "../content/news";
import { community, signatures, stagePhoto, stageRecords, targets } from "../content/programs";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import PhotoGallery from "../components/PhotoGallery";
import { Arrow, SectionHead } from "../components/ui";

const communityPhotos = community.photos.map((id) => gallery.find((g) => g.id === id)!);

export default function ProgramsPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "programs")!.sub!;

  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      // 공연 사진 아치: 화면에 들어오면 아래에서 열리는 커튼
      gsap.fromTo(
        "[data-dr-stage-arch]",
        { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)",
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: "#signature", start: "top 65%", once: true },
        },
      );
    });
    return () => ctx.revert();
  }, [locale]);

  return (
    <DreamShell locale={locale} page="programs">
      <PageHero
        locale={locale}
        title={pageHeads.programs.title[locale]}
        lead={pageHeads.programs.lead[locale]}
        tabs={tabs}
        image="/v7/dream/archive/rhythm-class-2015.jpg"
        imageAlt={locale === "ko" ? "‘리듬으로 만나기’ 모임에서 젬베를 연주하는 참여자들" : "Participants playing djembe together"}
      />

      {/* ───────── 대상별 사업 ───────── */}
      <section id="targets" className="py-24 sm:py-28">
        <div className="dr-container">
          <SectionHead title={sectionHeads.targets.title[locale]} lead={sectionHeads.targets.lead[locale]} />
          <ul className="grid gap-5 md:grid-cols-2">
            {targets.map((t) => (
              <li key={t.id} data-dr-reveal>
                <article className="flex h-full flex-col rounded-[32px] border border-line bg-paper p-7 sm:p-9">
                  <div className="flex items-start gap-5 sm:gap-7">
                    <div className="dr-arch relative h-[112px] w-[88px] shrink-0 overflow-hidden bg-blush sm:h-[132px] sm:w-[104px]">
                      <Image src={asset(t.image)} alt={t.imageAlt[locale]} fill sizes="104px" className="object-cover" />
                    </div>
                    <div className="pt-2">
                      <h3 className="text-[25px] font-extrabold tracking-[-0.045em] text-ink sm:text-[28px]">
                        {t.label[locale]}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.7] text-ink-soft">{t.summary[locale]}</p>
                    </div>
                  </div>
                  <dl className="mt-7 divide-y divide-line border-t border-line">
                    {t.programs.map((p) => (
                      <div key={p.name.ko} className="grid gap-0.5 py-3.5 sm:grid-cols-[180px_1fr] sm:gap-5">
                        <dt className="text-[15.5px] font-bold text-ink">{p.name[locale]}</dt>
                        <dd className="text-[15.5px] leading-[1.6] text-ink-soft">{p.desc[locale]}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 공연·연극 사업 ───────── */}
      <section id="signature" className="rounded-t-[40px] bg-plum py-24 text-white sm:rounded-t-[64px] sm:py-28">
        <div className="dr-container">
          <SectionHead
            tone="dark"
            title={sectionHeads.signature.title[locale]}
            lead={sectionHeads.signature.lead[locale]}
          />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-4">
              <div
                data-dr-stage-arch
                className="dr-arch relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden bg-wine lg:max-w-none"
              >
                <Image
                  src={asset(stagePhoto.image)}
                  alt={stagePhoto.alt[locale]}
                  fill
                  sizes="(max-width: 1024px) 360px, 30vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center text-[14px] text-white/60 lg:text-left">
                {stagePhoto.caption[locale]}
              </figcaption>
            </figure>
            <ul className="border-t border-white/16 lg:col-span-8">
              {signatures.map((s) => (
                <li
                  key={s.id}
                  data-dr-reveal
                  className="grid gap-2 border-b border-white/16 py-6 sm:grid-cols-[150px_1fr] sm:gap-8"
                >
                  <p className="text-[14.5px] font-bold text-rose sm:pt-1.5">{s.kind[locale]}</p>
                  <div>
                    <h3 className="text-[21px] font-extrabold tracking-[-0.04em] sm:text-[23px]">{s.title[locale]}</h3>
                    <p className="mt-2 max-w-[56ch] text-[16px] leading-[1.75] text-white/75">{s.body[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 공연·행사 이력 */}
          <h3 data-dr-reveal className="mt-20 text-[24px] font-extrabold tracking-[-0.045em]">
            {stageRecords.title[locale]}
          </h3>
          <div data-dr-reveal className="mt-6 overflow-hidden rounded-[24px] border border-white/16">
            <table className="w-full border-collapse text-left text-[15.5px] max-sm:block">
              <thead className="bg-white/[0.06] text-[14px] text-white/65 max-sm:sr-only">
                <tr>
                  {stageRecords.head[locale].map((h) => (
                    <th key={h} scope="col" className="px-6 py-4 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {stageRecords.rows.map((r) => (
                  <tr
                    key={r.date}
                    className="border-t border-white/12 max-sm:grid max-sm:gap-1 max-sm:px-5 max-sm:py-4 max-sm:first:border-t-0"
                  >
                    <td className="whitespace-nowrap px-6 py-4 tabular-nums text-white/65 max-sm:p-0">
                      {formatNewsDate(r.date, locale)}
                    </td>
                    <td className="px-6 py-4 font-bold max-sm:p-0">{r.title[locale]}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-white/75 max-sm:p-0">{r.role[locale]}</td>
                    <td className="px-6 py-4 text-white/75 max-sm:p-0">{r.place[locale]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────── 문화예술교육 ───────── */}
      <section id="community" className="bg-paper py-24 sm:py-28">
        <div className="dr-container">
          <SectionHead title={sectionHeads.community.title[locale]} lead={sectionHeads.community.lead[locale]} />
          <PhotoGallery locale={locale} items={communityPhotos} />
          <div data-dr-reveal className="mt-10 border-t-2 border-wine">
            <table className="w-full border-collapse text-left max-md:block">
              <thead className="text-[14px] text-ink-mute max-md:sr-only">
                <tr className="border-b border-line">
                  {community.head[locale].map((h) => (
                    <th key={h} scope="col" className="py-4 pr-6 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-md:block">
                {community.items.map((c) => (
                  <tr key={c.id} className="border-b border-line align-top max-md:grid max-md:gap-1.5 max-md:py-5">
                    <td className="whitespace-nowrap py-5 pr-6 text-[15px] tabular-nums text-ink-mute max-md:p-0">
                      {c.period}
                    </td>
                    <td className="py-5 pr-6 max-md:p-0 md:w-[24%]">
                      <span className="block text-[17px] font-bold tracking-[-0.03em] text-ink">{c.title[locale]}</span>
                      <span className="mt-1 block text-[14px] text-wine">{c.field[locale]}</span>
                    </td>
                    <td className="py-5 pr-6 text-[15.5px] leading-[1.7] text-ink-soft max-md:p-0">{c.body[locale]}</td>
                    <td className="py-5 text-[15px] leading-[1.7] text-ink-soft max-md:p-0 md:w-[22%]">
                      {c.partner[locale]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            data-dr-reveal
            className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-blush p-8 sm:flex-row sm:items-center sm:p-10"
          >
            <p className="text-[clamp(19px,1.7vw,23px)] font-bold leading-[1.5] tracking-[-0.035em] text-ink">
              {locale === "ko"
                ? "학교, 기관, 기업 단위의 참여 방법은 후원·참여에서 안내합니다."
                : "See Get involved for how schools, organisations and companies can take part."}
            </p>
            <a href={dreamHref(locale, "support", "participate")} className="dr-btn dr-btn-wine shrink-0">
              {locale === "ko" ? "프로그램 참여" : "Take part"} <Arrow />
            </a>
          </div>
        </div>
      </section>
    </DreamShell>
  );
}
