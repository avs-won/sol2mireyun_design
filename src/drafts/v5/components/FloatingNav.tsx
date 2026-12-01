"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { navConfig } from "@/drafts/v5/content/group";
import { scrollToId } from "./SmoothScroll";

type Props = {
  locale: Locale;
};

/** 한화그룹 스타일 좌측 미니멀 섹션 인디케이터 + 스크롤 후 우측 TOP 버튼 */
export default function FloatingNav({ locale }: Props) {
  const t = navConfig[locale];
  const [active, setActive] = useState("top");
  const [showTop, setShowTop] = useState(false);

  const items = [{ id: "top", label: locale === "ko" ? "홈" : "Home" }, ...t.links];

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
      const mid = window.innerHeight * 0.4;
      let current = "top";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= mid) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return (
    <>
      <aside
        aria-label={locale === "ko" ? "페이지 위치" : "Section navigation"}
        className="fixed left-6 top-1/2 z-[90] hidden -translate-y-1/2 flex-col gap-3 2xl:flex"
      >
        {items.map((item) => {
          const isCurrent = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              aria-current={isCurrent ? "location" : undefined}
              className="group flex items-center gap-3 text-left"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent ? "h-6 w-1 bg-accent" : "size-1.5 bg-white/30 group-hover:bg-white/70"
                }`}
              />
              <span
                className={`text-[12px] font-medium transition-opacity duration-300 ${
                  isCurrent ? "text-fg opacity-100" : "text-fg-mute opacity-0 group-hover:opacity-90"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </aside>

      {showTop && (
        <button
          type="button"
          onClick={() => scrollToId("top")}
          aria-label={locale === "ko" ? "맨 위로" : "Back to top"}
          className="fixed bottom-20 right-5 z-[90] flex size-11 items-center justify-center rounded-full border border-white/15 bg-[#0d111a]/90 text-fg shadow-xl backdrop-blur-md transition-colors hover:border-accent hover:bg-accent hover:text-bg sm:bottom-7 sm:right-7"
        >
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </button>
      )}
    </>
  );
}
