import type { Locale } from "@/drafts/v5/content/affiliates";
import { leadershipContent } from "@/drafts/v5/content/group";

type Props = {
  locale: Locale;
};

/** 미니멀 다크 에디토리얼 리더십 섹션 */
export default function Leadership({ locale }: Props) {
  const t = leadershipContent[locale];

  return (
    <section id="leadership" className="relative border-t border-line bg-surface py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <blockquote className="mt-6 text-[clamp(24px,2.8vw,38px)] font-bold leading-[1.38] tracking-[-0.03em] text-fg">
              “{t.quote}”
            </blockquote>
            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[19px] font-bold text-fg">{t.name}</span>
              <span className="text-[14.5px] font-medium text-accent-soft">{t.role}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:border-l lg:border-line lg:pl-12">
            <ul className="space-y-3.5 text-[15.5px] text-fg-soft">
              {t.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-line pt-8">
              <h3 className="text-[18px] font-bold text-fg">{t.teamTitle}</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.75] text-fg-mute">{t.teamDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
