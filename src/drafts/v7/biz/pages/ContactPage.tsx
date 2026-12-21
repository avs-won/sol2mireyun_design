import { contact } from "@/content/site";
import type { Locale } from "../i18n";
import { location, notices } from "../content/company";
import { formCopy, processSteps } from "../content/diagnosis";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import Diagnosis from "../components/Diagnosis";
import ContactForm from "../components/ContactForm";
import { Icon, Lines, SectionHead } from "../components/ui";

const copy = {
  process: { ko: "신청하시면\n{b}이렇게 진행됩니다{/b}", en: "What happens\n{b}after you write{/b}" },
};

const RISE = ["lg:mt-[120px]", "lg:mt-20", "lg:mt-10", "lg:mt-0"];
const LINE = ["border-step-4", "border-step-3", "border-step-2", "border-step-1"];

export default function ContactPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="contact">
      <PageHero locale={locale} page="contact" />

      <section id="diagnosis" className="bg-sky py-14 sm:py-20">
        <div className="bz-container">
          <Diagnosis locale={locale} />
        </div>
      </section>

      <section id="form" className="bz-container py-20 sm:py-28 lg:py-32">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="bz-h2">
              <Lines text={formCopy.title[locale]} />
            </h2>
            <ul data-bz-reveal className="mt-8 space-y-3 text-[17px]">
              <li className="flex items-center gap-3 tabular-nums">
                <Icon name="phone" className="text-teal-deep" />
                <span className="sr-only">{location.phone[locale]}</span>
                {contact.masked ? contact.phone : <a href={contact.phoneHref} className="hover:text-teal-deep">{contact.phone}</a>}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mail" className="text-teal-deep" />
                <span className="sr-only">{location.email[locale]}</span>
                {contact.masked ? contact.email : <a href={contact.emailHref} className="hover:text-teal-deep">{contact.email}</a>}
              </li>
            </ul>
            <ul data-bz-reveal className="mt-10 max-w-[30em] space-y-3 border-t border-line-strong pt-6 text-[15.5px] leading-[1.75] text-ink-soft">
              {notices[locale].map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>

      <section id="process" className="overflow-hidden bg-fog py-20 sm:py-28">
        <div className="bz-container">
          <SectionHead title={copy.process[locale]} className="pb-10 lg:pb-0" />
          <ol data-bz-reveal className="grid gap-x-1.5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.name.ko} className={`border-t-[10px] pr-6 pt-5 ${LINE[i]} ${RISE[i]}`}>
                <h3 className="text-[23px] font-bold tracking-[-0.045em]">{s.name[locale]}</h3>
                <p className="mt-1.5 text-[16.5px] leading-[1.7] text-ink-soft">{s.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </BizShell>
  );
}
