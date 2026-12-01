"use client";

import { useEffect } from "react";
import { asset } from "@/lib/env";
import { affiliates, futureExpansion, type Locale } from "@/drafts/v5/content/affiliates";
import { navConfig } from "@/drafts/v5/content/group";

type Props = {
  open: boolean;
  onClose: () => void;
  locale: Locale;
};

/** 한화그룹 스타일 우측 슬라이드 그룹사 바로가기 드로어 (다크 톤 + 3개 법인 딥 컬러) */
export default function AffiliateDrawer({ open, onClose, locale }: Props) {
  const t = navConfig[locale];
  const basePrefix = locale === "en" ? "/v5/en" : "/v5";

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
      aria-label={t.affiliatesDrawerTitle}
    >
      <button
        type="button"
        aria-label={locale === "ko" ? "닫기" : "Close"}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />

      <div
        data-lenis-prevent
        className="relative z-10 flex h-full w-full max-w-[480px] flex-col overflow-y-auto border-l border-line bg-[#0b0f18] text-fg shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-line px-7 py-7">
          <div>
            <h2 className="text-[22px] font-bold tracking-[-0.03em] text-fg">{t.affiliatesDrawerTitle}</h2>
            <p className="mt-1.5 text-[14px] text-fg-mute">{t.affiliatesDrawerSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "ko" ? "닫기" : "Close"}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:bg-fg hover:text-bg"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-7">
          {affiliates.map((aff) => (
            <a
              key={aff.slug}
              href={asset(`${basePrefix}/${aff.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="group relative overflow-hidden rounded-2xl border p-6 transition-all duration-400 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${aff.theme.deep}e6 0%, ${aff.theme.surface} 100%)`,
                borderColor: aff.theme.border,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-semibold" style={{ color: aff.theme.text }}>
                  {aff.role[locale]}
                </span>
                <span className="text-[13px] font-semibold text-white/85 transition-transform duration-300 group-hover:translate-x-0.5">
                  {t.openNewTab} ↗
                </span>
              </div>
              <h3 className="mt-2.5 text-[20px] font-bold tracking-[-0.025em] text-white">{aff.name[locale]}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-white/72">{aff.tagline[locale]}</p>
            </a>
          ))}

          <div className="mt-3 border-t border-line pt-6">
            <p className="text-[14px] font-semibold text-fg-soft">{futureExpansion.title[locale]}</p>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-fg-mute">{futureExpansion.desc[locale]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
