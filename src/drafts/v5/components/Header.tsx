"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { navConfig } from "@/drafts/v5/content/group";
import AffiliateDrawer from "./AffiliateDrawer";

type Props = {
  locale: Locale;
};

/**
 * Aceternity UI Resizable Navbar + Motion.dev layoutId Spring Pill 패턴:
 * - 상단에서는 풀와이드 투명 헤더
 * - 스크롤 시 상단 중앙에 떠 있는 다크 글래스 캡슐로 스프링 수축
 * - 활성 섹션/호버 메뉴 사이를 layoutId 하이라이트가 물 흐르듯 슬라이딩 이동
 */
export default function Header({ locale }: Props) {
  const t = navConfig[locale];
  const [compact, setCompact] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const koHref = asset("/v5");
  const enHref = asset("/v5/en");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 64);

      const mid = window.innerHeight * 0.36;
      let current = "";
      for (const item of t.links) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= mid) current = item.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [t.links]);

  const highlightedId = hoveredId ?? activeId;

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skipToMain}
      </a>

      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-[110] flex justify-center transition-all duration-300 ${
          compact ? "px-4 sm:px-6" : "px-0"
        }`}
      >
        {/* 최상단에서만 뒷 영상과 경계 없이 부드럽게 이어지는 풀와이드 상단 페이드 */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#07090f]/70 via-[#07090f]/28 to-transparent transition-opacity duration-500 ${
            compact ? "opacity-0" : "opacity-100"
          }`}
        />

        <motion.div
          layout
          initial={{ marginTop: 0, borderRadius: 0 }}
          animate={{
            marginTop: compact ? 14 : 0,
            maxWidth: compact ? 1020 : 2560,
            borderRadius: compact ? 9999 : 0,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.8 }}
          className={`pointer-events-auto relative flex w-full items-center justify-between gap-4 transition-colors duration-300 ${
            compact
              ? "h-[60px] border border-white/14 bg-[#0b0f18]/86 px-5 shadow-[0_14px_40px_rgba(0,0,0,0.48)] backdrop-blur-xl sm:px-6"
              : "h-[var(--header-h)] border-b border-white/[0.08] bg-transparent px-[var(--gutter)]"
          }`}
        >
          {/* 스크롤 수축 시 하단 미세 골드 림 라이트 */}
          {compact && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />
          )}

          {/* 브랜드 로고 */}
          <a href="#top" className="flex shrink-0 items-center gap-3 focus-visible:rounded-md">
            <Image
              src={asset("/brand/logo.png")}
              alt="미래연 그룹"
              width={109}
              height={54}
              priority
              className={`w-auto brightness-0 invert transition-all duration-300 ${compact ? "h-7" : "h-8"}`}
            />
            <span
              className={`hidden border-l border-white/20 pl-3 text-[13.5px] font-semibold text-fg transition-all sm:block ${
                compact ? "lg:hidden xl:block" : ""
              }`}
            >
              {t.brandSub}
            </span>
          </a>

          {/* 중앙 동적 내비게이션 (Motion layoutId 스프링 슬라이딩 필) */}
          <nav
            aria-label={locale === "ko" ? "주요 메뉴" : "Primary navigation"}
            onMouseLeave={() => setHoveredId(null)}
            className="hidden items-center gap-1 lg:flex"
          >
            {t.links.map((item) => {
              const isHighlighted = highlightedId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  className={`relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors duration-200 ${
                    isHighlighted ? "text-fg" : "text-fg-soft hover:text-fg"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="v5-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/12 bg-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* 우측 컨트롤: KR/EN + Moving Border 그룹사 버튼 + 모바일 메뉴 */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label={locale === "ko" ? "언어 선택" : "Language"}
              className="inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-white/[0.04] p-1 text-[12px] font-medium"
            >
              <a
                href={koHref}
                aria-current={locale === "ko" ? "page" : undefined}
                className={`rounded-full px-2.5 py-0.5 transition-colors ${
                  locale === "ko" ? "bg-fg font-semibold text-bg" : "text-fg-mute hover:text-fg"
                }`}
              >
                KR
              </a>
              <a
                href={enHref}
                aria-current={locale === "en" ? "page" : undefined}
                className={`rounded-full px-2.5 py-0.5 transition-colors ${
                  locale === "en" ? "bg-fg font-semibold text-bg" : "text-fg-mute hover:text-fg"
                }`}
              >
                EN
              </a>
            </div>

            {/* 절제된 글래스 스타일 그룹사 버튼 (뒷 영상과 자연스럽게 조화) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.affiliatesDrawerTitle}
              className="group inline-flex min-h-9 items-center gap-2 rounded-full border border-white/22 bg-white/[0.07] px-3.5 py-1.5 text-[13px] font-semibold text-fg backdrop-blur-md transition-all duration-200 hover:border-accent/70 hover:bg-white/[0.14] active:scale-95"
            >
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" className="shrink-0 text-accent-soft">
                <circle cx="3" cy="3" r="1.4" fill="currentColor" />
                <circle cx="8" cy="3" r="1.4" fill="currentColor" />
                <circle cx="13" cy="3" r="1.4" fill="currentColor" />
                <circle cx="3" cy="8" r="1.4" fill="currentColor" />
                <circle cx="8" cy="8" r="1.4" fill="currentColor" />
                <circle cx="13" cy="8" r="1.4" fill="currentColor" />
                <circle cx="3" cy="13" r="1.4" fill="currentColor" />
                <circle cx="8" cy="13" r="1.4" fill="currentColor" />
                <circle cx="13" cy="13" r="1.4" fill="currentColor" />
              </svg>
              <span className="hidden sm:inline">{t.affiliatesBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={locale === "ko" ? "메뉴" : "Menu"}
              className="flex size-9 items-center justify-center rounded-full border border-white/20 text-fg lg:hidden"
            >
              <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </motion.div>

        {/* 모바일 메뉴 드롭다운 */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto fixed inset-x-4 top-[78px] z-[115] rounded-2xl border border-white/15 bg-[#0b0f18]/96 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <nav className="flex flex-col gap-1">
                {t.links.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-3 text-[16px] font-semibold text-fg hover:bg-white/[0.06]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setDrawerOpen(true);
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-[14.5px] font-bold text-bg"
              >
                {t.affiliatesDrawerTitle} ↗
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AffiliateDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} locale={locale} />
    </>
  );
}
