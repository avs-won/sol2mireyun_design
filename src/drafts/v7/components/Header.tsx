"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v7/content/businesses";
import { navContent } from "@/drafts/v7/content/group";
import CompaniesDrawer from "./CompaniesDrawer";

type Props = {
  locale: Locale;
};

/**
 * 어댑티브 그룹사 스티키 헤더 (v7 — 한화 × LG × 두산 패턴)
 * - 풀블리드 다크 Hero(#top) 영역에 있을 때는 투명 화이트 + 상부 소프트 스크림(가독성 보장)
 * - Hero를 벗어나면 IntersectionObserver로 정확히 감지해 즉시 불투명 순백(#FFFFFF) + 블랙 잉크로 전환
 * - 모바일 메뉴는 헤더 외부 독립 fixed(z-140) 레이어로 본문 겹침 원천 차단
 */
export default function Header({ locale }: Props) {
  const t = navContent[locale];
  const [overHero, setOverHero] = useState(true);
  const [activeId, setActiveId] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  const koHref = asset("/v7");
  const enHref = asset("/v7/en");
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";

  useEffect(() => {
    const heroEl = document.getElementById("top");

    const onScroll = () => {
      const y = window.scrollY;
      if (heroEl) {
        const heroBottom = heroEl.getBoundingClientRect().bottom;
        setOverHero(heroBottom > 88);
      } else {
        setOverHero(y < 40);
      }

      const atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 48;
      if (atBottom && t.links.length > 0) {
        setActiveId(t.links[t.links.length - 1].id);
        return;
      }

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
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [t.links]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isLightMode = !overHero || mobileOpen;

  return (
    <>
      <a href="#main" className="v7-skip-link">
        {t.skipToMain}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[130] h-[var(--header-h)] transition-all duration-300 ${
          isLightMode
            ? "border-b border-line bg-paper/96 text-ink backdrop-blur-md"
            : "border-b border-white/12 bg-gradient-to-b from-black/60 via-black/28 to-transparent text-white"
        }`}
      >
        <div className="v7-container flex h-full items-center justify-between gap-4">
          {/* 좌측: 브랜드 로고 + 워드마크 */}
          <a href="#top" className="flex shrink-0 items-center gap-3 focus-visible:outline-offset-4">
            <Image
              src={asset("/brand/logo.png")}
              alt={t.logoAlt}
              width={109}
              height={54}
              priority
              className={`h-7 w-auto transition-all duration-300 ${isLightMode ? "brightness-0" : "brightness-0 invert"}`}
            />
            <span
              className={`border-l pl-3 text-[14px] font-bold tracking-[-0.02em] transition-colors ${
                isLightMode ? "border-line-strong text-ink" : "border-white/30 text-white"
              }`}
            >
              {t.brandSub}
            </span>
          </a>

          {/* 중앙: 데스크톱 내비게이션 */}
          <nav
            aria-label={locale === "ko" ? "주요 메뉴" : "Primary navigation"}
            className="hidden items-center gap-9 lg:flex"
          >
            {t.links.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-[14px] tracking-[-0.015em] transition-colors ${
                    isLightMode
                      ? isActive
                        ? "font-semibold text-ink"
                        : "font-medium text-ink-mute hover:text-ink"
                      : isActive
                        ? "font-semibold text-white"
                        : "font-medium text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] transition-transform duration-300 ${
                      isLightMode ? "bg-ink" : "bg-white"
                    } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* 우측: KR/EN + LG식 계열사 퀵링크 버튼 / 모바일 메뉴 */}
          <div className="flex shrink-0 items-center gap-5">
            <div
              role="group"
              aria-label={locale === "ko" ? "언어 선택" : "Language"}
              className="inline-flex items-center gap-1.5 text-[13px]"
            >
              <a
                href={koHref}
                aria-current={locale === "ko" ? "page" : undefined}
                className={`transition-colors ${
                  locale === "ko"
                    ? isLightMode
                      ? "font-bold text-ink"
                      : "font-bold text-white"
                    : isLightMode
                      ? "font-medium text-ink-mute hover:text-ink"
                      : "font-medium text-white/65 hover:text-white"
                }`}
              >
                KR
              </a>
              <span aria-hidden="true" className={isLightMode ? "text-line-strong" : "text-white/35"}>
                /
              </span>
              <a
                href={enHref}
                aria-current={locale === "en" ? "page" : undefined}
                className={`transition-colors ${
                  locale === "en"
                    ? isLightMode
                      ? "font-bold text-ink"
                      : "font-bold text-white"
                    : isLightMode
                      ? "font-medium text-ink-mute hover:text-ink"
                      : "font-medium text-white/65 hover:text-white"
                }`}
              >
                EN
              </a>
            </div>

            {/* 데스크톱 계열사 드로어 버튼 — Richemont · Exor 식 0px 직각 1px 아웃라인 버튼 */}
            <button
              ref={drawerTriggerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              className={`group hidden h-9 items-center gap-2 border px-4 text-[13px] font-semibold transition-colors lg:inline-flex ${
                isLightMode
                  ? "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper"
                  : "border-white/35 bg-white/8 text-white backdrop-blur-xs hover:border-white hover:bg-white hover:text-ink"
              }`}
            >
              <span className="v7-roll">
                <span className="v7-roll-track">
                  <span className="v7-roll-copy">{t.companiesBtn}</span>
                  <span aria-hidden="true" className="v7-roll-clone">
                    {t.companiesBtn}
                  </span>
                </span>
              </span>
              <span aria-hidden="true" className="text-[11px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </button>

            {/* 모바일 메뉴 토글 */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="v7-mobile-menu"
              aria-label={locale === "ko" ? (mobileOpen ? "메뉴 닫기" : "메뉴 열기") : mobileOpen ? "Close menu" : "Open menu"}
              className={`inline-flex items-center gap-1.5 py-1.5 text-[13.5px] font-semibold lg:hidden ${
                isLightMode ? "text-ink" : "text-white"
              }`}
            >
              <span>{mobileOpen ? (locale === "ko" ? "닫기" : "Close") : locale === "ko" ? "메뉴" : "Menu"}</span>
              <svg viewBox="0 0 18 18" width="15" height="15" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <path d="M2.5 6h13M2.5 12h13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 메뉴 독립 레이어 */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[var(--header-h)] z-[140] lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/35 backdrop-blur-xs"
          />

          <div
            id="v7-mobile-menu"
            className="relative z-10 max-h-full overflow-y-auto border-b border-line bg-paper px-5 py-6 text-ink shadow-xl"
          >
            <nav aria-label={locale === "ko" ? "모바일 메뉴" : "Mobile navigation"} className="flex flex-col divide-y divide-line">
              {t.links.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-[16px] font-semibold text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[12px] font-semibold text-ink-mute">{t.drawerTitle}</p>
              <div className="mt-2.5 flex flex-col divide-y divide-line">
                {businesses.map((biz) => (
                  <a
                    key={biz.slug}
                    href={asset(`${basePrefix}/${biz.slug}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between gap-3 py-3 text-[14.5px] font-semibold text-ink"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="h-3.5 w-[3px] shrink-0 rounded-full" style={{ backgroundColor: biz.theme.accent }} aria-hidden="true" />
                      <span>{biz.name[locale]}</span>
                    </span>
                    <span aria-hidden="true" style={{ color: biz.theme.accent }}>
                      ↗
                    </span>
                    <span className="sr-only">({t.newTabHint})</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <CompaniesDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        locale={locale}
        returnFocusRef={drawerTriggerRef}
      />
    </>
  );
}
