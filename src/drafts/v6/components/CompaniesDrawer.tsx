"use client";

import { useEffect } from "react";
import { asset } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v6/content/businesses";
import { navContent } from "@/drafts/v6/content/group";

type Props = {
  open: boolean;
  onClose: () => void;
  locale: Locale;
};

/** 0px 샤프 화이트 계열사 독립 홈페이지 드로어 (단일 Pretendard) */
export default function CompaniesDrawer({ open, onClose, locale }: Props) {
  const t = navContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[180] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.drawerTitle}
    >
      <button
        type="button"
        aria-label={locale === "ko" ? "닫기" : "Close"}
        onClick={onClose}
        className="absolute inset-0 bg-navy/60 backdrop-blur-xs"
      />

      <div
        data-lenis-prevent
        className="relative z-10 flex h-full w-full max-w-[520px] flex-col overflow-y-auto border-l border-hairline bg-paper text-ink shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-hairline px-8 py-8">
          <div>
            <p className="v6-eyebrow">SOL2 MIREYUN GROUP</p>
            <h2 className="mt-2 text-[22px] font-bold tracking-[-0.03em] text-ink">{t.drawerTitle}</h2>
            <p className="mt-1.5 text-[14px] text-ink-mute">{t.drawerSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "ko" ? "닫기" : "Close"}
            className="flex size-10 shrink-0 items-center justify-center border border-hairline-strong text-ink transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div className="divide-y divide-hairline">
          {businesses.map((biz) => (
            <a
              key={biz.slug}
              href={asset(`${basePrefix}/${biz.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="group relative block px-8 py-7 transition-colors hover:bg-stone"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[3px] transition-all duration-300 group-hover:w-[5px]"
                style={{ backgroundColor: biz.theme.accent }}
              />

              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-bold tabular-nums" style={{ color: biz.theme.deep }}>
                  {biz.stepNo} · {biz.pillarLabel[locale]}
                </span>
                <span className="text-[12.5px] font-bold text-ink transition-transform duration-300 group-hover:translate-x-0.5">
                  {t.openSite} ↗
                </span>
              </div>

              <h3 className="mt-2.5 text-[20px] font-bold tracking-[-0.025em] text-ink">{biz.name[locale]}</h3>
              <p className="mt-2 text-[14px] leading-[1.68] text-ink-soft">{biz.shortDesc[locale]}</p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {biz.keywords[locale].map((kw) => (
                  <span key={kw} className="bg-stone-deep px-2.5 py-1 text-[11.5px] font-semibold text-ink-soft">
                    {kw}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
