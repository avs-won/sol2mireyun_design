"use client";

import { type Locale } from "../i18n";
import { pageHeads } from "../content/home";
import { dreamContact, locationCopy, nav } from "../content/org";
import { donationReportYears } from "../content/news";
import { contactCopy, donate, participate, partner, transparency } from "../content/support";
import DreamShell from "../components/DreamShell";
import PageHero from "../components/PageHero";
import { addressFor } from "../components/Footer";
import { SectionHead } from "../components/ui";

/** 후원·참여 — 후원 안내 · 프로그램 참여 · 기업·기관 협력 · 기부금 공시 · 문의 */
export default function SupportPage({ locale }: { locale: Locale }) {
  const tabs = nav[locale].find((n) => n.page === "support")!.sub!;
  const { phone, phoneHref, email, emailHref, fax, masked } = dreamContact;

  return (
    <DreamShell locale={locale} page="support">
      <PageHero
        locale={locale}
        title={pageHeads.support.title[locale]}
        lead={pageHeads.support.lead[locale]}
        tabs={tabs}
        image="/v7/dream/archive/seniors-volunteer.jpg"
        imageAlt={locale === "ko" ? "천막 아래에서 열린 어르신 힐링콘서트" : "A healing concert for seniors under a tent"}
      />

      {/* ───────── 후원 안내 ───────── */}
      <section id="donate" className="py-24 sm:py-28">
        <div className="dr-container">
          <SectionHead title={donate.title[locale]} lead={donate.lead[locale]} />
          <dl data-dr-reveal className="border-t-2 border-wine">
            {donate.rows.map((r) => (
              <div key={r.label.ko} className="grid gap-1.5 border-b border-line py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                <dt className="text-[16.5px] font-bold text-ink">{r.label[locale]}</dt>
                <dd className="text-[16.5px] leading-[1.75] text-ink-soft">{r.text[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── 프로그램 참여 ───────── */}
      <section id="participate" className="rounded-t-[40px] bg-paper py-24 sm:rounded-t-[64px] sm:py-28">
        <div className="dr-container">
          <SectionHead title={participate.title[locale]} lead={participate.lead[locale]} />
          <div data-dr-reveal className="overflow-hidden rounded-[28px] border border-line">
            <table className="w-full border-collapse text-left max-sm:block">
              <thead className="bg-blush text-[14.5px] text-ink max-sm:sr-only">
                <tr>
                  {participate.head[locale].map((h) => (
                    <th key={h} scope="col" className="px-7 py-4 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {participate.rows.map((r) => (
                  <tr
                    key={r.who.ko}
                    className="border-t border-line max-sm:grid max-sm:gap-1.5 max-sm:px-6 max-sm:py-5 max-sm:first:border-t-0"
                  >
                    <td className="px-7 py-5 text-[16.5px] font-bold text-ink max-sm:p-0 sm:w-[24%]">{r.who[locale]}</td>
                    <td className="px-7 py-5 text-[16px] leading-[1.7] text-ink max-sm:p-0">{r.what[locale]}</td>
                    <td className="px-7 py-5 text-[16px] leading-[1.7] text-ink-soft max-sm:p-0">{r.how[locale]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────── 기업·기관 협력 ───────── */}
      <section id="partner" className="bg-paper pb-24 sm:pb-28">
        <div className="dr-container">
          <div className="border-t border-line pt-24 sm:pt-28">
            <SectionHead title={partner.title[locale]} lead={partner.lead[locale]} />
          </div>
          <ul className="grid gap-5 md:grid-cols-2">
            {partner.services.map((s) => (
              <li key={s.title.ko} data-dr-reveal className="rounded-[28px] bg-cream p-8 sm:p-9">
                <h3 className="text-[21px] font-extrabold tracking-[-0.04em] text-ink">{s.title[locale]}</h3>
                <p className="mt-3 text-[16px] leading-[1.75] text-ink-soft">{s.body[locale]}</p>
              </li>
            ))}
          </ul>
          <div data-dr-reveal className="mt-12 grid gap-5 lg:grid-cols-12">
            <h3 className="text-[18px] font-extrabold tracking-[-0.035em] text-ink lg:col-span-3">
              {partner.listTitle[locale]}
            </h3>
            <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:col-span-9">
              {partner.list.map((o) => (
                <li key={o.ko} className="border-b border-line py-4 text-[16px] text-ink-soft">
                  {o[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── 기부금 공시 ───────── */}
      <section id="transparency" className="rounded-t-[40px] bg-plum py-24 text-white sm:rounded-t-[64px] sm:py-28">
        <div className="dr-container">
          <SectionHead tone="dark" title={transparency.title[locale]} lead={transparency.lead[locale]} />
          <ul data-dr-reveal className="grid gap-x-12 border-t border-white/16 lg:grid-cols-2">
            {donationReportYears.map((y) => (
              <li
                key={y}
                className="grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b border-white/16 py-5 text-[15.5px]"
              >
                <span className="font-bold tabular-nums text-rose">{y}</span>
                <span className="leading-[1.5] text-white/88">{transparency.rowLabel[locale]}</span>
                <span className="text-[14px] text-white/55">{transparency.published[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── 문의 ───────── */}
      <section id="contact" className="bg-blush py-20 sm:py-24">
        <div className="dr-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(26px,2.6vw,38px)] font-extrabold tracking-[-0.045em] text-ink">
              {contactCopy.title[locale]}
            </h2>
            <p className="mt-4 max-w-[40ch] text-[16.5px] leading-[1.75] text-ink-soft">{contactCopy.body[locale]}</p>
          </div>
          <dl data-dr-reveal className="divide-y divide-line rounded-[28px] bg-paper px-7 py-3 sm:px-9 lg:col-span-7">
            {[
              { k: locationCopy.labels.phone[locale], v: phone, href: masked ? undefined : phoneHref },
              { k: contactCopy.email[locale], v: email, href: masked ? undefined : emailHref },
              { k: locationCopy.labels.fax[locale], v: fax },
              { k: locationCopy.labels.address[locale], v: addressFor(locale) },
            ].map((r) => (
              <div key={r.k} className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 py-4 sm:grid-cols-[96px_minmax(0,1fr)]">
                <dt className="text-[15px] font-bold text-wine">{r.k}</dt>
                <dd className="text-[16.5px] [overflow-wrap:anywhere] font-semibold text-ink">
                  {r.href ? (
                    <a href={r.href} className="hover:text-wine">
                      {r.v}
                    </a>
                  ) : (
                    r.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </DreamShell>
  );
}
