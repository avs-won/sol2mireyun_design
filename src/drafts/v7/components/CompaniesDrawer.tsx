"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { asset } from "@/lib/env";
import { businesses, type BusinessCategory, type Locale } from "@/drafts/v7/content/businesses";
import { navContent } from "@/drafts/v7/content/group";

type Props = {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
};

type FilterKey = "all" | BusinessCategory;

/**
 * LG × OLYMPIA 결 계열사 드로어 (v7)
 * - 0px 직각 순백 서피스 + 밑줄형 세그먼트 탭(전체 / 사업 법인 / 공익 법인)
 * - 법인격 명시 · 고유 딥톤 좌측 2px 바 · BLT식 원형 화살표 · 포커스 트랩 완비
 */
export default function CompaniesDrawer({ open, onClose, locale, returnFocusRef }: Props) {
  const t = navContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const [filter, setFilter] = useState<FilterKey>("all");

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        returnFocusRef?.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, returnFocusRef]);

  if (!open) return null;

  const visibleList = filter === "all" ? businesses : businesses.filter((b) => b.category === filter);
  const filterTabs: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: t.drawerTabs.all },
    { key: "business", label: t.drawerTabs.business },
    { key: "foundation", label: t.drawerTabs.foundation },
  ];

  return (
    <div
      className="fixed inset-0 z-[180] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="v7-drawer-title"
    >
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/45 backdrop-blur-xs" />

      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative z-10 flex h-full w-full max-w-[490px] flex-col overflow-y-auto border-l border-line bg-paper text-ink"
      >
        <div className="border-b border-line px-8 pb-0 pt-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-ink-mute">SOL2 MIREYUN GROUP</p>
              <h2 id="v7-drawer-title" className="mt-1.5 text-[21px] font-bold tracking-[-0.03em] text-ink">
                {t.drawerTitle}
              </h2>
              <p className="mt-1.5 text-[13.5px] text-ink-mute">{t.drawerSub}</p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={locale === "ko" ? "닫기" : "Close"}
              className="inline-flex size-9 shrink-0 items-center justify-center border border-line text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* 밑줄형 세그먼트 탭 */}
          <div className="mt-6 flex items-center gap-6" role="tablist" aria-label={t.drawerTitle}>
            {filterTabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`relative pb-3.5 text-[13px] font-bold transition-colors ${
                    active ? "text-ink" : "text-ink-mute hover:text-ink"
                  }`}
                >
                  {tab.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-ink transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-line px-8">
          {visibleList.map((biz) => (
            <a
              key={biz.slug}
              href={asset(`${basePrefix}/${biz.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              style={{ "--accent-color": biz.theme.accent } as CSSProperties}
              className="group relative flex items-start justify-between gap-4 py-7 pl-4 transition-colors hover:bg-stone/50"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-7 left-0 top-7 w-[2px] transition-all duration-300 group-hover:w-[3px]"
                style={{ backgroundColor: biz.theme.accent }}
              />

              <div className="min-w-0">
                <span className="text-[12px] font-bold" style={{ color: biz.theme.accent }}>
                  {biz.entityType[locale]} · {biz.roleTag[locale]}
                </span>
                <h3 className="mt-1.5 text-[19px] font-bold tracking-[-0.028em] text-ink">{biz.name[locale]}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.66] text-ink-soft">{biz.shortDesc[locale]}</p>
                <p className="mt-2.5 text-[12px] text-ink-mute">{biz.subdomain}</p>
              </div>

              <span aria-hidden="true" className="v7-circle-arrow mt-1 shrink-0 text-[13px] font-bold">
                ↗
              </span>
              <span className="sr-only">({t.newTabHint})</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
