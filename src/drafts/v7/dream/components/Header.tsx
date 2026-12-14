"use client";

import { useEffect, useRef, useState } from "react";
import { dreamHref, groupHref, locales, ui, type DreamPage, type Locale } from "../i18n";
import { nav, org } from "../content/org";
import { SproutMark } from "./ui";

type Props = { locale: Locale; page: DreamPage; transparentOverHero?: boolean };

/** 언어 선택 — KR/EN 라이브 운영 + 중국어·몽골어 확장 구조 표시 */
function LangSwitch({ locale, page, onDark = false }: { locale: Locale; page: DreamPage; onDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const current = locales.find((l) => l.code === locale)!;
  const t = ui[locale];

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t.language}: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-9 items-center gap-1.5 rounded-[2px] border px-3 text-[12.5px] font-semibold tracking-[0.02em] transition-colors ${
          onDark
            ? "border-white/28 text-white hover:border-white/60 hover:bg-white/10"
            : "border-line-strong text-ink hover:border-burgundy hover:text-burgundy"
        }`}
      >
        <span>{current.short}</span>
        <span aria-hidden="true" className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      <ul
        className={`absolute right-0 top-[calc(100%+8px)] z-50 w-[184px] origin-top-right rounded-[3px] border border-line bg-surface p-1 text-ink shadow-[0_14px_32px_-16px_rgba(23,18,20,0.28)] transition-all duration-200 ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        {locales.map((l) => {
          const live = l.status === "live";
          const active = l.code === locale;
          return (
            <li key={l.code}>
              {live ? (
                <a
                  href={dreamHref(l.code, page)}
                  lang={l.htmlLang}
                  aria-current={active ? "true" : undefined}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between rounded-[2px] px-3 py-2 text-[13.5px] transition-colors ${
                    active ? "bg-burgundy-tint font-semibold text-burgundy" : "font-medium hover:bg-paper"
                  }`}
                >
                  <span>{l.label}</span>
                  {active && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                  )}
                </a>
              ) : (
                <span
                  lang={l.htmlLang}
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-center justify-between rounded-[2px] px-3 py-2 text-[13.5px] text-ink-mute"
                >
                  <span>{l.label}</span>
                  <span className="text-[11px] font-medium" lang={locale}>
                    {t.planned}
                  </span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Header({ locale, page, transparentOverHero = false }: Props) {
  const t = ui[locale];
  const items = nav[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const overDark = menuOpen || (transparentOverHero && !scrolled);

  return (
    <>
      <header
        className={`dr-header fixed inset-x-0 top-0 z-[120] border-b ${
          menuOpen
            ? "border-transparent bg-transparent text-white"
            : overDark
              ? "border-white/12 bg-stage/25 text-white backdrop-blur-sm"
              : "border-line bg-paper/95 text-ink backdrop-blur-md"
        }`}
      >
        <div className="dr-container flex h-[var(--header-h)] items-center justify-between gap-6">
          <a
            href={dreamHref(locale, "home")}
            className="flex shrink-0 items-center gap-2.5"
            aria-label={org.name[locale]}
          >
            <SproutMark size={26} onDark={overDark} />
            <span className="flex flex-col leading-none">
              <span
                className={`text-[10.5px] font-medium tracking-[0.04em] ${
                  overDark ? "text-white/70" : "text-ink-mute"
                }`}
              >
                {org.brandSub}
              </span>
              <span className="mt-1 text-[16px] font-bold tracking-[-0.03em]">{org.shortName[locale]}</span>
            </span>
          </a>

          <nav aria-label={locale === "ko" ? "주 메뉴" : "Main navigation"} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => {
                const active = item.page === page && !item.hash;
                return (
                  <li key={item.label} className="group/nav relative">
                    <a
                      href={dreamHref(locale, item.page, item.hash)}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex h-[var(--header-h)] items-center px-4 text-[14.5px] font-semibold transition-colors ${
                        active
                          ? overDark
                            ? "text-white"
                            : "text-burgundy"
                          : overDark
                            ? "text-white/84 hover:text-white"
                            : "text-ink hover:text-burgundy"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-4 bottom-0 h-[2px] origin-left transition-transform duration-300 ${
                          overDark ? "bg-rose" : "bg-burgundy"
                        } ${active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}`}
                      />
                    </a>
                    {item.sub && (
                      <div className="invisible absolute left-0 top-full pt-1.5 opacity-0 transition-all duration-200 group-focus-within/nav:visible group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:opacity-100">
                        <ul className="w-max min-w-[186px] rounded-[3px] border border-line bg-surface py-1.5 text-ink shadow-[0_14px_32px_-16px_rgba(23,18,20,0.24)]">
                          {item.sub.map((s) => (
                            <li key={s.hash}>
                              <a
                                href={dreamHref(locale, item.page, s.hash)}
                                className="block px-4 py-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:bg-paper hover:text-burgundy"
                              >
                                {s.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={groupHref(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden h-9 items-center gap-1 px-2.5 text-[13px] font-medium transition-colors xl:inline-flex ${
                overDark ? "text-white/75 hover:text-white" : "text-ink-soft hover:text-ink"
              }`}
            >
              <span>{t.groupLink}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <LangSwitch locale={locale} page={page} onDark={overDark} />
            <button
              type="button"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-[2px] border lg:hidden ${
                overDark
                  ? "border-white/30 text-white"
                  : "border-line-strong bg-surface text-ink"
              }`}
              aria-expanded={menuOpen}
              aria-controls="dr-mobile-menu"
              aria-label={menuOpen ? t.close : t.menu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "top-[5px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 전체 화면 드로어 */}
      <div
        id="dr-mobile-menu"
        className={`fixed inset-0 z-[110] bg-stage text-white transition-opacity duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="dr-container flex h-full flex-col pb-10 pt-[calc(var(--header-h)+28px)]">
          <ul className="flex-1 divide-y divide-white/12 overflow-y-auto">
            {items.map((item) => (
              <li key={item.label} className="py-5">
                <a
                  href={dreamHref(locale, item.page, item.hash)}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="dr-serif block text-[26px] font-medium tracking-[-0.02em] text-white"
                >
                  {item.label}
                </a>
                {item.sub && (
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {item.sub.map((s) => (
                      <li key={s.hash}>
                        <a
                          href={dreamHref(locale, item.page, s.hash)}
                          tabIndex={menuOpen ? 0 : -1}
                          onClick={() => setMenuOpen(false)}
                          className="text-[14px] text-white/68 hover:text-rose"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a
            href={groupHref(locale)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            className="mt-6 inline-flex items-center gap-2 border-t border-white/12 pt-5 text-[14px] font-medium text-white/75"
          >
            {t.groupLink} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </>
  );
}
