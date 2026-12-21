import type { ReactNode } from "react";
import type { Locale } from "../i18n";
import { serviceUi, type Service } from "../content/service";
import { Icon } from "./ui";

/** 하위 페이지의 서비스 제목 — 메뉴 이름과 같은 말을 쓴다 */
export function ServiceHead({ title, lead, dark = false, className = "" }: { title: string; lead?: string; dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[clamp(26px,2.7vw,40px)] font-bold leading-[1.32] tracking-[-0.045em]">
        <span data-bz-line={0} className="block">
          {title}
        </span>
      </h2>
      {lead && (
        <p data-bz-reveal className={`mt-4 max-w-[46em] text-[17px] leading-[1.8] ${dark ? "text-white/78" : "text-ink-soft"}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

/** 서비스 한 항목 — 왼쪽 이름과 설명, 오른쪽 지원 내용과 대상 · 기관 · 준비 자료 */
export default function ServiceBlock({ locale, service, tint = false, children }: { locale: Locale; service: Service; tint?: boolean; children?: ReactNode }) {
  return (
    <section id={service.id} className={tint ? "bg-fog" : ""}>
      <div className="bz-container py-16 sm:py-20 lg:py-24">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <ServiceHead title={service.name[locale]} lead={service.lead[locale]} className="lg:sticky lg:top-40 lg:self-start" />
          <div data-bz-reveal>
            <h3 className="text-[16px] font-bold text-teal-deep">{serviceUi.work[locale]}</h3>
            <ul className="mt-3 border-t-2 border-ink">
              {service.work[locale].map((w) => (
                <li key={w} className="flex items-start gap-3 border-b border-line-strong/70 py-4 text-[18px] font-medium leading-[1.55] tracking-[-0.025em]">
                  <Icon name="check" size={20} className="mt-1 text-teal-deep" />
                  {w}
                </li>
              ))}
            </ul>
            <dl className="mt-8">
              {service.spec.map((s) => (
                <div key={s.label.ko} className="grid gap-x-6 gap-y-0.5 py-2.5 text-[16px] leading-[1.7] sm:grid-cols-[104px_1fr]">
                  <dt className="font-bold">{s.label[locale]}</dt>
                  <dd className="text-ink-soft">{s.value[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
