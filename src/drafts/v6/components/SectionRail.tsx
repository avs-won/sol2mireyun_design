"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/drafts/v6/content/businesses";
import { navContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

/**
 * 데스크톱 좌측 미니멀 수직 섹션 레일 (와이드 스크린 전용):
 * - 현재 보고 있는 섹션 위치를 1px 수직선과 작은 사각 인디케이터로 정갈하게 표시합니다.
 */
export default function SectionRail({ locale }: Props) {
  const links = navContent[locale].links;
  const [activeId, setActiveId] = useState<string>("top");
  const [onDark, setOnDark] = useState<boolean>(true);

  useEffect(() => {
    const ids = ["top", ...links.map((l) => l.id)];

    const onScroll = () => {
      const mid = window.innerHeight * 0.42;
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= mid) current = id;
      }
      setActiveId(current);

      const el = document.getElementById(current);
      setOnDark(el?.dataset.railTheme === "dark");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [links]);

  return (
    <aside
      aria-label={locale === "ko" ? "섹션 위치 안내" : "Section indicator"}
      className="pointer-events-none fixed left-6 top-1/2 z-[90] hidden -translate-y-1/2 2xl:flex flex-col gap-3"
    >
      {links.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="pointer-events-auto group flex items-center gap-2.5 py-0.5"
          >
            <span
              aria-hidden="true"
              className={`block transition-all duration-300 ${
                isActive
                  ? onDark
                    ? "h-5 w-[2px] bg-bronze-light"
                    : "h-5 w-[2px] bg-bronze"
                  : onDark
                    ? "h-2 w-[2px] bg-white/30 group-hover:bg-white/70"
                    : "h-2 w-[2px] bg-ink/20 group-hover:bg-ink/60"
              }`}
            />
            <span
              className={`text-[11px] font-semibold tracking-[0.04em] transition-all duration-300 ${
                isActive
                  ? onDark
                    ? "translate-x-0 text-white opacity-100"
                    : "translate-x-0 text-ink opacity-100"
                  : onDark
                    ? "-translate-x-1 text-white/55 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    : "-translate-x-1 text-ink-mute opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {item.label}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
