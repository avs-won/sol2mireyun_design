import { contact } from "@/content/site";
import type { Locale } from "../i18n";
import { faq } from "../content/faq";
import { location, nav, notices } from "../content/firm";
import { diagCopy, formCopy, pageHeads } from "../content/home";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import Diagnosis from "../components/Diagnosis";
import ContactForm from "../components/ContactForm";
import Faq from "../components/Faq";
import { addressFor } from "../components/Footer";
import { Picto, SectionHead } from "../components/ui";

const process: Record<Locale, { title: string; steps: Array<{ t: string; d: string }> }> = {
  ko: {
    title: "상담 절차",
    steps: [
      { t: "상담 신청", d: "온라인, 전화, 이메일로 접수합니다." },
      { t: "변리사 연락", d: "담당 변리사가 내용을 확인하고 연락드립니다." },
      { t: "상담·견적", d: "업무 범위와 비용, 일정을 안내합니다." },
      { t: "위임·착수", d: "위임 계약 후 기술 자료를 받아 업무를 시작합니다." },
    ],
  },
  en: {
    title: "Process",
    steps: [
      { t: "Request", d: "Reach us online, by phone or by email." },
      { t: "Attorney contact", d: "The responsible attorney reviews it and contacts you." },
      { t: "Consultation and quote", d: "We explain scope, cost and schedule." },
      { t: "Engagement", d: "After engagement, we receive your materials and begin." },
    ],
  },
};

export default function ContactPage({ locale }: { locale: Locale }) {
  const head = pageHeads.contact[locale];
  const L = location.labels;
  const pr = process[locale];

  return (
    <IpShell locale={locale} page="contact">
      <PageHero locale={locale} title={head.title} lead={head.lead} tabs={nav[locale].find((n) => n.page === "contact")!.sub} />

      <section id="form" className="scroll-mt-[calc(var(--header-h)+64px)] pb-20 pt-12 sm:pb-24 sm:pt-16">
        <div className="ip-container grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="ip-h2 text-ink">{formCopy[locale].title}</h2>
            <p data-ip-reveal className="mt-4 text-[17px] leading-[1.8] text-ink-soft">
              {formCopy[locale].lead}
            </p>
            <dl data-ip-reveal className="mt-9 space-y-4 border-t border-line-strong pt-6">
              {[
                { k: L.phone[locale], v: contact.phone, href: contact.masked ? undefined : contact.phoneHref, icon: "phone" as const },
                { k: L.email[locale], v: contact.email, href: contact.masked ? undefined : contact.emailHref, icon: "mail" as const },
                { k: L.address[locale], v: addressFor(locale), icon: "pin" as const },
              ].map((row) => (
                <div key={row.k} className="flex gap-3.5">
                  <span className="mt-1 text-forest">
                    <Picto name={row.icon} size={19} />
                  </span>
                  <div>
                    <dt className="text-[12.5px] font-bold text-ink-mute">{row.k}</dt>
                    <dd className="text-[15.5px] font-bold text-ink">
                      {row.href ? (
                        <a href={row.href} className="hover:text-forest">
                          {row.v}
                        </a>
                      ) : (
                        row.v
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <div data-ip-reveal className="lg:col-span-8">
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-20 sm:mx-4 sm:rounded-[40px] sm:py-24">
        <div className="ip-container">
          <SectionHead title={pr.title} />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pr.steps.map((st, i) => (
              <li key={st.t} data-ip-reveal className="rounded-[24px] bg-paper p-7 sm:p-8">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-[16px] font-extrabold tabular-nums text-white">{i + 1}</span>
                <p className="mt-6 text-[19px] font-extrabold tracking-[-0.035em] text-ink">{st.t}</p>
                <p className="mt-1.5 text-[16px] leading-[1.7] text-ink-soft">{st.d}</p>
              </li>
            ))}
          </ol>
          <ul data-ip-reveal className="mt-8 space-y-1.5">
            {notices[locale].map((n) => (
              <li key={n} className="flex gap-2.5 text-[15px] leading-[1.7] text-ink-mute">
                <span className="text-forest">※</span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24">
        <div className="ip-container">
          <SectionHead title={faq[locale].title} />
          <Faq locale={locale} />
        </div>
      </section>

      <section id="diagnosis" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-20 sm:mx-4 sm:rounded-[40px] sm:py-24">
        <div className="ip-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="ip-h2 text-ink">{diagCopy[locale].title}</h2>
            <p data-ip-reveal className="mt-4 text-[17px] leading-[1.8] text-ink-soft">
              {diagCopy[locale].lead}
            </p>
          </div>
          <div data-ip-reveal className="lg:col-span-8">
            <Diagnosis locale={locale} />
          </div>
        </div>
      </section>
    </IpShell>
  );
}
