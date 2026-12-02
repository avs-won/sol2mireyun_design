"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v6/content/businesses";
import { navContent } from "@/drafts/v6/content/group";
import CompaniesDrawer from "./CompaniesDrawer";

type Props = {
  locale: Locale;
};

/**
 * 아키텍처 에디토리얼 풀와이드 스티키 헤더 (LVMH · Kering · 한화 결):
 * - 0px 샤프 엣지, 1px 정밀 하단 헤어라인
 * - Hero 최상단에서는 투명 다크 오버레이, 스크롤 직후 순백(#FFFFFF) + 잉크 텍스트로 명확하게 전환
 */
export default function Header({ locale }: Props) {
  const t = navContent[locale];
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const koHref = asset("/v6");
  const enHref = asset("/v6/en");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const mid = window.innerHeight * 0.35;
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

  return (
    <>
      <a href="#main" className="v6-skip-link">
        {t.skipToMain}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[120] h-[var(--header-h)] transition-all duration-300 ${
          scrolled
            ? "border-b border-hairline bg-paper/96 text-ink backdrop-blur-md"
            : "border-b border-white/15 bg-gradient-to-b from-[#091122]/75 via-[#091122]/32 to-transparent text-white"
        }`}
      >
        <div className="v6-wrap flex h-full items-center justify-between gap-6">
          {/* 좌측: 브랜드 로고 + 워드마크 */}
          <a href="#top" className="flex shrink-0 items-center gap-3.5 focus-visible:outline-offset-4">
            <Image
              src={asset("/brand/logo.png")}
              alt={t.logoAlt}
              width={109}
              height={54}
              priority
              className={`h-7 w-auto transition-all duration-300 ${scrolled ? "brightness-0" : "brightness-0 invert"}`}
            />
            <span
              className={`hidden border-l pl-3.5 text-[13px] font-semibold tracking-[0.02em] sm:block ${
                scrolled ? "border-hairline-strong text-ink" : "border-white/28 text-white"
              }`}
            >
              {t.brandSub}
            </span>
          </a>

          {/* 중앙: 5개 에디토리얼 내비게이션 (언더라인 인디케이터) */}
          <nav
            aria-label={locale === "ko" ? "주요 메뉴" : "Primary navigation"}
            className="hidden h-full items-center gap-8 lg:flex"
          >
            {t.links.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative flex h-full items-center text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                    scrolled
                      ? isActive
                        ? "text-ink"
                        : "text-ink-soft hover:text-ink"
                      : isActive
                        ? "text-white"
                        : "text-white/78 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] transition-transform duration-300 ${
                      scrolled ? "bg-bronze" : "bg-bronze-light"
                    } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* 우측: KR / EN 샤프 분할 + 계열사 드로어 버튼 */}
          <div className="flex shrink-0 items-center gap-3">
            <div
              role="group"
              aria-label={locale === "ko" ? "언어 선택" : "Language"}
              className={`inline-flex items-center border text-[11.5px] font-semibold tracking-[0.08em] ${
                scrolled ? "border-hairline-strong" : "border-white/25"
              }`}
            >
              <a
                href={koHref}
                aria-current={locale === "ko" ? "page" : undefined}
                className={`px-2.5 py-1.5 transition-colors ${
                  locale === "ko"
                    ? scrolled
                      ? "bg-navy text-white"
                      : "bg-white text-navy"
                    : scrolled
                      ? "text-ink-mute hover:text-ink"
                      : "text-white/65 hover:text-white"
                }`}
              >
                KR
              </a>
              <a
                href={enHref}
                aria-current={locale === "en" ? "page" : undefined}
                className={`px-2.5 py-1.5 transition-colors ${
                  locale === "en"
                    ? scrolled
                      ? "bg-navy text-white"
                      : "bg-white text-navy"
                    : scrolled
                      ? "text-ink-mute hover:text-ink"
                      : "text-white/65 hover:text-white"
                }`}
              >
                EN
              </a>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.drawerTitle}
              className={`inline-flex h-9 items-center gap-2 border px-3.5 text-[12.5px] font-semibold tracking-[0.02em] transition-colors ${
                scrolled
                  ? "border-ink bg-ink text-white hover:border-bronze hover:bg-bronze"
                  : "border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-navy"
              }`}
            >
              <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true" className="shrink-0">
                <rect x="1.5" y="1.5" width="3.5" height="3.5" fill="currentColor" />
                <rect x="6.25" y="1.5" width="3.5" height="3.5" fill="currentColor" />
                <rect x="11" y="1.5" width="3.5" height="3.5" fill="currentColor" />
                <rect x="1.5" y="6.25" width="3.5" height="3.5" fill="currentColor" />
                <rect x="6.25" y="6.25" width="3.5" height="3.5" fill="currentColor" />
                <rect x="11" y="6.25" width="3.5" height="3.5" fill="currentColor" />
                <rect x="1.5" y="11" width="3.5" height="3.5" fill="currentColor" />
                <rect x="6.25" y="11" width="3.5" height="3.5" fill="currentColor" />
                <rect x="11" y="11" width="3.5" height="3.5" fill="currentColor" />
              </svg>
              <span className="hidden sm:inline">{t.companiesBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={locale === "ko" ? "메뉴" : "Menu"}
              className={`flex size-9 items-center justify-center border lg:hidden ${
                scrolled ? "border-hairline-strong text-ink" : "border-white/30 text-white"
              }`}
            >
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 모바일 메뉴 */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border-b border-hairline bg-paper px-6 py-6 text-ink shadow-xl lg:hidden"
            >
              <nav className="flex flex-col divide-y divide-hairline">
                {t.links.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 text-[16px] font-semibold text-ink hover:text-bronze"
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
                className="mt-5 flex w-full items-center justify-center gap-2 bg-navy py-3.5 text-[14px] font-bold text-white"
              >
                {t.drawerTitle} ↗
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CompaniesDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} locale={locale} />
    </>
  );
}
