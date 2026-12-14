"use client";

import { useEffect, useRef, useState } from "react";
import { dreamHref, groupHref, locales, ui, type DreamPage, type Locale } from "../i18n";
import { nav, org } from "../content/org";
import { DreamMark } from "./ui";

type Props = { locale: Locale; page: DreamPage };

/** 언어 전환 — KR/EN 운영, 중국어 · 몽골어는 '준비 중'으로 노출해 확장 구조를 보여 준다 */
function LangSwitch({ locale, page, onDark = false }: Props & { onDark?: boolean }) {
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
        className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-[13px] font-bold transition-colors ${
          onDark ? "border-white/25 text-white hover:bg-white/10" : "border-line-strong text-ink hover:bg-blush"
        }`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
        {current.short}
        <span aria-hidden="true" className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      <ul
        className={`absolute right-0 top-[calc(100%+8px)] z-50 w-[188px] origin-top-right rounded-2xl border border-line bg-paper p-1.5 text-ink shadow-[0_18px_40px_-18px_rgba(45,15,25,0.35)] transition-all duration-300 ${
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
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] ${
                    active ? "bg-blush font-bold text-wine" : "font-medium hover:bg-cream"
                  }`}
                >
                  {l.label}
                  {active && <span aria-hidden="true">●</span>}
                </a>
              ) : (
                <span
                  lang={l.htmlLang}
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-[14px] font-medium text-ink-mute"
                >
                  {l.label}
                  <span className="rounded-full bg-cream px-2 py-0.5 text-[11px] font-bold" lang={locale}>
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

export default function Header({ locale, page }: Props) {
  const t = ui[locale];
  const items = nav[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 아래로 스크롤하면 숨고, 위로 올리면 다시 나타나는 헤더
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 하위 페이지의 떠 있는 목차 탭이 헤더 아래로 비켜설 수 있도록 상태를 html에 표시
  useEffect(() => {
    document.documentElement.dataset.drHeader = hidden && !menuOpen ? "hidden" : "shown";
  }, [hidden, menuOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`dr-header fixed inset-x-0 top-0 z-[120] ${
          menuOpen
            ? "bg-transparent"
            : scrolled
              ? "bg-cream/88 shadow-[0_1px_0_rgba(45,15,25,0.08)] backdrop-blur-xl"
              : "bg-transparent"
        }`}
        data-hidden={hidden && !menuOpen ? "true" : "false"}
      >
        <div className="dr-container flex h-[var(--header-h)] items-center justify-between gap-6">
          <a
            href={dreamHref(locale, "home")}
            className="flex shrink-0 items-center gap-2.5"
            aria-label={org.name[locale]}
          >
            <DreamMark inverted={menuOpen} />
            <span className="flex flex-col leading-none">
              <span
                className={`text-[10.5px] font-semibold tracking-[0.04em] ${menuOpen ? "text-white/60" : "text-ink-mute"}`}
              >
                {locale === "ko" ? "사단법인" : "Non-profit"}
              </span>
              <span
                className={`mt-1 text-[17px] font-extrabold tracking-[-0.04em] ${menuOpen ? "text-white" : "text-ink"}`}
              >
                {org.shortName[locale]}
              </span>
            </span>
          </a>

          <nav aria-label={locale === "ko" ? "주 메뉴" : "Main menu"} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => {
                const active = item.page === page && !item.hash;
                return (
                  <li key={item.label} className="group/nav relative">
                    <a
                      href={dreamHref(locale, item.page, item.hash)}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex h-10 items-center rounded-full px-4 text-[15px] font-bold transition-colors ${
                        active ? "text-wine" : "text-ink hover:bg-blush"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-wine"
                        />
                      )}
                    </a>
                    {item.sub && (
                      <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all duration-300 group-focus-within/nav:visible group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:opacity-100">
                        <ul className="w-max min-w-[180px] rounded-2xl border border-line bg-paper p-1.5 shadow-[0_18px_40px_-18px_rgba(45,15,25,0.35)]">
                          {item.sub.map((s) => (
                            <li key={s.hash}>
                              <a
                                href={dreamHref(locale, item.page, s.hash)}
                                className="block rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-ink-soft hover:bg-cream hover:text-wine"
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

          <div className="flex items-center gap-2">
            <a
              href={groupHref(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-ink-soft hover:text-ink xl:inline-flex"
            >
              {t.groupLink} <span aria-hidden="true">↗</span>
            </a>
            <LangSwitch locale={locale} page={page} onDark={menuOpen} />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-wine text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="dr-mobile-menu"
              aria-label={menuOpen ? t.close : t.menu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 h-[2px] w-4 rounded bg-current transition-all duration-300 ${menuOpen ? "top-[5px] rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-4 rounded bg-current transition-all duration-300 ${menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 전체 화면 메뉴 — 원형으로 퍼지는 와인 배경 */}
      <div
        id="dr-mobile-menu"
        className={`fixed inset-0 z-[110] bg-plum text-white transition-[clip-path] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] lg:hidden ${
          menuOpen ? "visible" : "invisible"
        }`}
        style={{
          clipPath: menuOpen ? "circle(150% at calc(100% - 40px) 36px)" : "circle(0% at calc(100% - 40px) 36px)",
        }}
        aria-hidden={!menuOpen}
      >
        <div className="dr-container flex h-full flex-col pb-10 pt-[calc(var(--header-h)+24px)]">
          <ul className="flex-1 space-y-1 overflow-y-auto">
            {items.map((item, i) => (
              <li
                key={item.label}
                className="border-b border-white/12 py-4 transition-all duration-500"
                style={{
                  transitionDelay: menuOpen ? `${120 + i * 60}ms` : "0ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "none" : "translateY(16px)",
                }}
              >
                <a
                  href={dreamHref(locale, item.page, item.hash)}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between text-[28px] font-extrabold tracking-[-0.04em]"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-[18px] text-rose">
                    →
                  </span>
                </a>
                {item.sub && (
                  <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {item.sub.map((s) => (
                      <li key={s.hash}>
                        <a
                          href={dreamHref(locale, item.page, s.hash)}
                          tabIndex={menuOpen ? 0 : -1}
                          onClick={() => setMenuOpen(false)}
                          className="text-[14px] font-medium text-white/65"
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
            className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-white/70"
          >
            {t.groupLink} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </>
  );
}
