"use client";

import { useEffect, useRef, useState } from "react";
import { groupHref, ipHref, locales, ui, type IpPage, type Locale } from "../i18n";
import { firm, nav } from "../content/firm";
import { IpMark } from "./ui";

type Props = { locale: Locale; page: IpPage };

/** 언어 전환 — KR/EN 운영, 중국어 · 일본어는 '준비 중'으로 확장 구조만 보여 준다 */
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
        className={`tabular-nums inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-medium transition-colors ${
          onDark ? "border-white/25 text-white hover:bg-white/10" : "border-line-strong text-ink hover:bg-mist"
        }`}
      >
        {current.short}
        <span aria-hidden="true" className={`text-[9px] transition-transform ${open ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>
      <ul
        className={`absolute right-0 top-[calc(100%+10px)] z-50 w-[188px] origin-top-right rounded-2xl border border-line bg-paper p-1.5 text-ink shadow-[0_18px_40px_-20px_rgba(7,28,21,0.4)] transition-all duration-300 ${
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
                  href={ipHref(l.code, page)}
                  lang={l.htmlLang}
                  aria-current={active ? "true" : undefined}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] ${
                    active ? "bg-mist font-bold text-forest" : "font-medium hover:bg-mist"
                  }`}
                >
                  {l.label}
                  {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-forest" />}
                </a>
              ) : (
                <span
                  lang={l.htmlLang}
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-[14px] font-medium text-ink-mute"
                >
                  {l.label}
                  <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-bold" lang={locale}>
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

  useEffect(() => {
    document.documentElement.dataset.ipHeader = hidden && !menuOpen ? "hidden" : "shown";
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
        className="ip-header fixed inset-x-0 top-3 z-[120] px-3 sm:top-4 sm:px-4"
        data-hidden={hidden && !menuOpen ? "true" : "false"}
      >
        <div
          className={`mx-auto flex h-[60px] max-w-[1320px] items-center justify-between gap-4 rounded-full border pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-5 ${
            menuOpen
              ? "border-white/15 bg-white/[0.06]"
              : scrolled
                ? "border-line bg-paper/90 shadow-[0_14px_34px_-20px_rgba(7,28,21,0.45)] backdrop-blur-xl"
                : "border-white/70 bg-paper/80 shadow-[0_10px_30px_-22px_rgba(7,28,21,0.5)] backdrop-blur-xl"
          }`}
        >
          <a href={ipHref(locale, "home")} className="flex shrink-0 items-center gap-3" aria-label={firm.name[locale]}>
            <IpMark inverted={menuOpen} size={32} />
            <span className="flex flex-col leading-none">
              <span className={`text-[10.5px] font-semibold tracking-[0.02em] ${menuOpen ? "text-white/60" : "text-ink-mute"}`}>
                {firm.entity[locale]}
              </span>
              <span className={`mt-1 text-[17px] font-extrabold tracking-[-0.04em] ${menuOpen ? "text-white" : "text-ink"}`}>
                {locale === "ko" ? "미래연" : "Mireyun"}
              </span>
            </span>
          </a>

          <nav aria-label={locale === "ko" ? "주 메뉴" : "Main menu"} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => {
                const active = item.page === page;
                return (
                  <li key={item.label} className="group/nav relative">
                    <a
                      href={ipHref(locale, item.page, item.hash)}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex h-10 items-center rounded-full px-4 text-[15px] font-bold transition-colors ${
                        active ? "bg-mint-soft text-forest" : "text-ink hover:bg-mist hover:text-forest"
                      }`}
                    >
                      {item.label}
                    </a>
                    {item.sub && (
                      <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-300 group-focus-within/nav:visible group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:opacity-100">
                        <ul className="w-max min-w-[200px] rounded-2xl border border-line bg-paper p-1.5 shadow-[0_18px_40px_-20px_rgba(7,28,21,0.4)]">
                          {item.sub.map((s) => (
                            <li key={s.hash}>
                              <a
                                href={ipHref(locale, item.page, s.hash)}
                                className="block rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-ink-soft hover:bg-mist hover:text-forest"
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
              className="hidden h-10 items-center gap-1.5 px-3 text-[13px] font-semibold text-ink-soft hover:text-ink 2xl:inline-flex"
            >
              {t.groupLink} <span aria-hidden="true">↗</span>
            </a>
            <LangSwitch locale={locale} page={page} onDark={menuOpen} />
            <a
              href={ipHref(locale, "contact", "form")}
              className="hidden h-11 items-center gap-2 rounded-full bg-forest px-5 text-[14px] font-bold text-white transition-colors hover:bg-night md:inline-flex"
            >
              {t.consult}
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="ip-mobile-menu"
              aria-label={menuOpen ? t.close : t.menu}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 h-[2px] w-4 bg-current transition-all duration-300 ${menuOpen ? "top-[5px] rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-4 bg-current transition-all duration-300 ${menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 전체 화면 메뉴 — 위에서 아래로 펼쳐지며 열림 */}
      <div
        id="ip-mobile-menu"
        className={`fixed inset-0 z-[110] bg-night text-white transition-[clip-path] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] lg:hidden ${
          menuOpen ? "visible" : "invisible"
        }`}
        style={{ clipPath: menuOpen ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
        aria-hidden={!menuOpen}
      >
        <div className="ip-container flex h-full flex-col pb-10 pt-[calc(var(--header-h)+24px)]">
          <ul className="flex-1 overflow-y-auto">
            <li
              className="border-b border-white/12 py-4 transition-all duration-500"
              style={{ transitionDelay: menuOpen ? "100ms" : "0ms", opacity: menuOpen ? 1 : 0 }}
            >
              <a
                href={ipHref(locale, "home")}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between text-[26px] font-extrabold tracking-[-0.04em]"
              >
                {locale === "ko" ? "홈" : "Home"}
                <span aria-hidden="true" className="text-[18px] text-mint">
                  →
                </span>
              </a>
            </li>
            {items.map((item, i) => (
              <li
                key={item.label}
                className="border-b border-white/12 py-4 transition-all duration-500"
                style={{
                  transitionDelay: menuOpen ? `${160 + i * 60}ms` : "0ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "none" : "translateY(16px)",
                }}
              >
                <a
                  href={ipHref(locale, item.page, item.hash)}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between text-[26px] font-extrabold tracking-[-0.04em]"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-[18px] text-mint">
                    →
                  </span>
                </a>
                {item.sub && (
                  <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {item.sub.map((s) => (
                      <li key={s.hash}>
                        <a
                          href={ipHref(locale, item.page, s.hash)}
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
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <a
              href={ipHref(locale, "contact", "form")}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="ip-btn ip-btn-light"
            >
              {t.consult} <span aria-hidden="true">→</span>
            </a>
            <a
              href={groupHref(locale)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-white/70"
            >
              {t.groupLink} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
