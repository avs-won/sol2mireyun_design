import type { Locale } from "../i18n";
import { faq } from "../content/faq";

/** 자주 묻는 질문 — 둥근 판이 하나씩 열리는 목록 (limit을 주면 앞에서부터 그만큼만) */
export default function Faq({ locale, limit }: { locale: Locale; limit?: number }) {
  return (
    <ul data-ip-reveal className="space-y-2.5">
      {faq[locale].items.slice(0, limit).map((f) => (
        <li key={f.q}>
          <details className="group rounded-[22px] border border-line bg-paper transition-colors open:border-forest/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[17px] font-bold leading-[1.5] tracking-[-0.03em] text-ink hover:text-forest sm:px-8 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="shrink-0 text-[20px] font-medium leading-none text-forest transition-transform duration-300 group-open:rotate-45">
                ＋
              </span>
            </summary>
            <p className="max-w-[76ch] px-6 pb-6 text-[16px] leading-[1.85] text-ink-soft sm:px-8 sm:pb-7">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
