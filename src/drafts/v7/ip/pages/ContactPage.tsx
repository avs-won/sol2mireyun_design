import { contact } from "@/content/site";
import { ui, type Locale } from "../i18n";
import { location, nav, notices } from "../content/firm";
import { diagnosis, formCopy, homeCopy, pageHeads } from "../content/home";
import { filingFlow } from "../content/practice";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import Diagnosis from "../components/Diagnosis";
import ContactForm from "../components/ContactForm";
import { addressFor } from "../components/Footer";
import { Picto, SectionHead } from "../components/ui";

const steps: Record<Locale, Array<{ t: string; d: string }>> = {
  ko: [
    { t: "상담 신청", d: "분야와 일정만 간단히 남겨 주세요." },
    { t: "변리사 검토", d: "담당 변리사가 내용을 보고 연락드립니다." },
    { t: "상담 · 견적", d: "필요한 조사 범위와 비용, 일정을 안내합니다." },
    { t: "착수", d: "기술 자료를 받아 선행조사 · 명세서 작업을 시작합니다." },
  ],
  en: [
    { t: "Send a request", d: "Just your field and timeline." },
    { t: "Attorney review", d: "Your attorney reviews it and contacts you." },
    { t: "Consultation & quote", d: "We outline scope, cost and schedule." },
    { t: "Kick-off", d: "We receive materials and begin search and drafting." },
  ],
};

export default function ContactPage({ locale }: { locale: Locale }) {
  const head = pageHeads.contact[locale];
  const tabs = nav[locale].find((n) => n.page === "contact")!.sub!;
  const L = location.labels;
  const flow = filingFlow[locale];

  return (
    <IpShell locale={locale} page="contact">
      <PageHero
        kicker={head.kicker}
        title={head.title}
        lead={head.lead}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
      />

      <section id="diagnosis" className="scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24">
        <div className="ip-container grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHead kicker={homeCopy[locale].diagKicker} title={homeCopy[locale].diagTitle} />
            <p data-ip-reveal className="-mt-4 max-w-[42ch] text-[16px] leading-[1.8] text-ink-soft">
              {homeCopy[locale].diagLead}
            </p>
            <ul data-ip-reveal className="mt-8 space-y-3 border-t border-line pt-6">
              {diagnosis[locale].questions.map((q, i) => (
                <li key={q.id} className="flex gap-3 text-[14px] text-ink-mute">
                  <span className="tabular-nums text-[11.5px] text-forest">Q{i + 1}</span>
                  {q.q}
                </li>
              ))}
            </ul>
          </div>
          <div data-ip-reveal className="lg:col-span-7">
            <Diagnosis locale={locale} />
          </div>
        </div>
      </section>

      <section id="form" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-20 sm:py-24 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p data-ip-reveal className="ip-kicker">
              {formCopy[locale].title}
            </p>
            <p data-ip-reveal className="mt-5 text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.35] tracking-[-0.045em] text-ink">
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
            <p data-ip-reveal className="mt-8 text-[12.5px] leading-[1.6] text-ink-mute">
              {locale === "ko"
                ? "카카오톡 채널 · WhatsApp · LINE 상담은 개설 후 연결됩니다."
                : "KakaoTalk, WhatsApp and LINE channels will be linked once opened."}
            </p>
          </div>
          <div data-ip-reveal className="lg:col-span-8">
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-[calc(var(--header-h)+64px)] py-20 sm:py-24">
        <div className="ip-container">
          <SectionHead
            kicker={locale === "ko" ? "상담 절차" : "How it works"}
            title={locale === "ko" ? "신청부터 착수까지" : "From request to kick-off"}
            lead={
              locale === "ko"
                ? `착수한 뒤에는 ${flow.map((f) => f.title).join(" → ")} 순서로 진행합니다.`
                : `Once started, work follows: ${flow.map((f) => f.title).join(" → ")}.`
            }
          />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps[locale].map((s, i) => (
              <li key={s.t} data-ip-reveal className="relative rounded-[22px] border border-line bg-paper p-7">
                <span className="tabular-nums text-[12px] font-medium text-forest">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 text-[19px] font-extrabold tracking-[-0.035em] text-ink">{s.t}</p>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-ink-soft">{s.d}</p>
                {i < 3 && (
                  <span aria-hidden="true" className="absolute right-5 top-7 hidden text-[18px] text-line-strong lg:block">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <ul data-ip-reveal className="mt-10 space-y-2.5">
            {notices[locale].map((n) => (
              <li key={n} className="flex gap-3 text-[14px] leading-[1.7] text-ink-mute">
                <span className="text-forest">※</span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </IpShell>
  );
}
