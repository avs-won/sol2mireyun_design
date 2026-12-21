import type { Locale } from "../i18n";
import { tax, taxLabel } from "../content/growth";

/** 연구소기업 세금 감면 — 10년을 가로축으로 둔 막대. 진한 칸은 전액, 연한 칸은 50% 감면 */
export default function TaxTimeline({ locale }: { locale: Locale }) {
  const t = taxLabel[locale];
  const years = Array.from({ length: 10 }, (_, i) => i + 1);
  return (
    <div data-bz-reveal>
      <div className="grid gap-y-7 sm:grid-cols-[110px_1fr] sm:gap-x-6">
        {tax.rows.map((r) => (
          <div key={r.name.ko} className="contents">
            <p className="self-center text-[19px] font-bold tracking-[-0.03em] max-sm:-mb-4">{r.name[locale]}</p>
            <div className="grid grid-cols-10">
              <p className="flex min-h-[72px] items-center rounded-l-md bg-ink px-3 text-[15px] font-bold leading-[1.4] text-white sm:min-h-[84px] sm:px-6 sm:text-[19px]" style={{ gridColumn: `span ${r.full}` }}>
                {t.full(r.full)}
              </p>
              <p className="flex min-h-[72px] items-center rounded-r-md bg-teal px-3 text-[15px] font-bold leading-[1.4] text-night sm:min-h-[84px] sm:px-6 sm:text-[19px]" style={{ gridColumn: `span ${r.half}` }}>
                {t.half(r.half)}
              </p>
            </div>
          </div>
        ))}
        <span className="hidden sm:block" />
        <ol aria-hidden="true" className="grid grid-cols-10 border-t border-ink pt-2 text-[13px] tabular-nums text-ink-mute sm:text-[15px]">
          {years.map((y) => (
            <li key={y}>{t.year(y)}</li>
          ))}
        </ol>
      </div>
      <p className="mt-9 text-[17px] font-bold">{tax.extra[locale]}</p>
      <p className="mt-2 max-w-[62ch] text-[15.5px] leading-[1.75] text-ink-soft">{tax.note[locale]}</p>
    </div>
  );
}
