import type { Locale } from "@/drafts/v5/content/affiliates";
import { getAffiliate } from "@/drafts/v5/content/affiliates";
import { oneStopContent } from "@/drafts/v5/content/group";

type Props = { locale: Locale };

export default function OneStop({ locale }: Props) {
  const t = oneStopContent[locale];
  return (
    <section id="onestop" className="relative border-t border-line bg-surface py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 whitespace-pre-line text-fg">{t.title}</h2>
          </div>
          <p className="max-w-[48ch] text-[16px] leading-[1.8] text-fg-soft lg:col-span-5">{t.lead}</p>
        </div>
        <div aria-hidden="true" className="mt-14 h-px bg-gradient-to-r from-[#2a8b66] via-[#3b82d6] to-transparent" />
        <div className="mt-3 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, index) => {
            const affiliate = getAffiliate(step.owner);
            return (
              <article key={step.title} className="border-b border-line py-8 lg:border-b-0 lg:pb-0">
                <span className="text-[14px] font-semibold tracking-[0.08em] text-fg-mute">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[21px] font-bold tracking-[-0.025em] text-fg">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-fg-soft">{step.desc}</p>
                <p className="mt-6 text-[13px] font-semibold" style={{ color: affiliate.theme.text }}>{step.ownerLabel}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
